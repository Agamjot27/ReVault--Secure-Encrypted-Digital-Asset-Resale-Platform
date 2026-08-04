#!/usr/bin/env python3
"""
Demo setup script for ReVault Backend
Creates demo users and assets for testing
"""

import asyncio
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.models.user import User, UserRole, UserStatus
from app.models.asset import Asset, AssetCategory, AssetStatus, DeliveryMethod
from app.core.security import get_password_hash, encryption_manager
from app.database.connection import init_database
from app.blockchain.web3_integration import record_asset_on_blockchain
from datetime import datetime

async def create_demo_data():
    """Create demo users and assets"""
    print("🚀 Setting up ReVault demo data...")
    
    # Initialize database
    await init_database()
    
    # Create demo user
    demo_user_data = {
        "username": "demo_user",
        "email": "demo@revault.com",
        "password": "demo123",
        "first_name": "Demo",
        "last_name": "User"
    }
    
    # Check if demo user already exists
    existing_user = await User.find_one(User.username == demo_user_data["username"])
    if not existing_user:
        # Generate RSA keys for demo user
        user_keys = encryption_manager.generate_user_rsa_keys()
        
        demo_user = User(
            username=demo_user_data["username"],
            email=demo_user_data["email"],
            password_hash=get_password_hash(demo_user_data["password"]),
            first_name=demo_user_data["first_name"],
            last_name=demo_user_data["last_name"],
            rsa_public_key=user_keys["public_key"],
            rsa_private_key=user_keys["private_key"],
            role=UserRole.USER,
            status=UserStatus.ACTIVE,
            email_verified=True
        )
        
        await demo_user.insert()
        print(f"✅ Created demo user: {demo_user.username}")
        user_id = str(demo_user.id)
    else:
        print(f"ℹ️ Demo user already exists: {existing_user.username}")
        user_id = str(existing_user.id)
    
    # Create demo assets
    demo_assets = [
        {
            "title": "Netflix Premium Account",
            "description": "Premium Netflix account with 4K streaming access",
            "category": AssetCategory.DIGITAL,
            "price": 15.99,
            "credentials": {
                "username": "netflix_user_2024",
                "password": "SecurePass123!",
                "email": "user@example.com",
                "additional_info": "Valid until Dec 2024. Shared account with 2 profiles available."
            },
            "seller_notes": "Account is active and working. Change password after purchase.",
            "warranty": True
        },
        {
            "title": "Gaming Account - Valorant",
            "description": "High-rank Valorant account with rare skins",
            "category": AssetCategory.GAMING,
            "price": 89.99,
            "credentials": {
                "username": "ValorantPro2024",
                "password": "GamePass456#",
                "email": "gamer@email.com",
                "additional_info": "Immortal rank, Dragon Collection skins, 15,000 VP credits"
            },
            "seller_notes": "Rank: Immortal 2. Multiple rare skins included.",
            "warranty": False
        },
        {
            "title": "Concert Tickets - Taylor Swift",
            "description": "2 VIP tickets for Taylor Swift Eras Tour",
            "category": AssetCategory.TICKETS,
            "price": 450.00,
            "credentials": {
                "username": "ticketmaster_user",
                "password": "Concert2024!",
                "email": "fan@music.com",
                "additional_info": "Section A, Row 5, Seats 12-13. VIP package includes meet & greet."
            },
            "seller_notes": "Genuine tickets with VIP access. Transferable via Ticketmaster.",
            "warranty": True
        }
    ]
    
    for asset_data in demo_assets:
        # Check if asset already exists
        existing_asset = await Asset.find_one(Asset.title == asset_data["title"])
        if not existing_asset:
            # Encrypt asset credentials
            encrypted_asset_data = encryption_manager.encrypt_asset_data(asset_data["credentials"])
            
            # Create asset
            asset = Asset(
                title=asset_data["title"],
                description=asset_data["description"],
                category=asset_data["category"],
                price=asset_data["price"],
                seller_id=user_id,
                
                # Encrypted data
                encrypted_data=encrypted_asset_data["encrypted_data"],
                encrypted_key=encrypted_asset_data["encrypted_key"],
                data_hash=encrypted_asset_data["data_hash"],
                signature=encrypted_asset_data["signature"],
                encryption_timestamp=datetime.fromisoformat(encrypted_asset_data["encryption_timestamp"]),
                
                # Metadata
                seller_notes=asset_data["seller_notes"],
                delivery_method=DeliveryMethod.INSTANT,
                warranty=asset_data["warranty"],
                
                # Status - some pending, some active for demo
                status=AssetStatus.ACTIVE if asset_data["price"] < 100 else AssetStatus.PENDING,
                verified=asset_data["price"] < 100
            )
            
            await asset.insert()
            
            # Record on blockchain
            blockchain_data = record_asset_on_blockchain(str(asset.id), {
                "id": str(asset.id),
                "title": asset.title,
                "seller_id": asset.seller_id,
                "data_hash": asset.data_hash
            })
            
            # Update asset with blockchain info
            asset.blockchain_hash = blockchain_data.get("blockchain_hash")
            asset.smart_contract_address = blockchain_data.get("smart_contract_address")
            await asset.save()
            
            print(f"✅ Created demo asset: {asset.title} (${asset.price})")
        else:
            print(f"ℹ️ Asset already exists: {existing_asset.title}")
    
    print("\n🎉 Demo data setup complete!")
    print("\n📋 Demo Credentials:")
    print("👤 Demo User:")
    print(f"   Username: {demo_user_data['username']}")
    print(f"   Password: {demo_user_data['password']}")
    print("\n🔐 Admin:")
    print("   Email: admin@revault-demo.local")
    print("   Password: AdminDemo123!")
    print("\n🌐 Access Points:")
    print("   API: http://localhost:8000")
    print("   Admin Dashboard: http://localhost:8000/admin-dashboard")
    print("   API Docs: http://localhost:8000/docs")

if __name__ == "__main__":
    asyncio.run(create_demo_data())
