#!/usr/bin/env python3
"""
Create demo users for ReVault
"""

import asyncio
import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.models.user import User, UserRole, UserStatus
from app.core.security import get_password_hash, encryption_manager
from app.database.connection import init_database

async def create_demo_users():
    """Create demo users for the application"""
    print("🚀 Creating ReVault demo users...")
    
    # Initialize database
    await init_database()
    
    # Demo users data
    demo_users = [
        {
            "username": "seller@revault-demo.local",
            "email": "seller@revault-demo.local",
            "password": "seller123",
            "first_name": "Demo",
            "last_name": "Seller",
            "role": UserRole.USER
        },
        {
            "username": "buyer@revault-demo.local",
            "email": "buyer@revault-demo.local", 
            "password": "buyer123",
            "first_name": "Demo",
            "last_name": "Buyer",
            "role": UserRole.USER
        },
        {
            "username": "admin@revault-demo.local",
            "email": "admin@revault-demo.local",
            "password": "admin123",
            "first_name": "Demo",
            "last_name": "Admin",
            "role": UserRole.ADMIN
        }
    ]
    
    for user_data in demo_users:
        # Check if user already exists
        existing_user = await User.find_one(User.username == user_data["username"])
        if not existing_user:
            try:
                # Generate RSA keys for demo user
                user_keys = encryption_manager.generate_user_rsa_keys()
                
                demo_user = User(
                    username=user_data["username"],
                    email=user_data["email"],
                    password_hash=get_password_hash(user_data["password"]),
                    first_name=user_data["first_name"],
                    last_name=user_data["last_name"],
                    rsa_public_key=user_keys["public_key"],
                    rsa_private_key=user_keys["private_key"],
                    role=user_data["role"],
                    status=UserStatus.ACTIVE,
                    email_verified=True
                )
                
                await demo_user.insert()
                print(f"✅ Created demo user: {demo_user.username}")
            except Exception as e:
                print(f"⚠️ Error creating user {user_data['username']}: {str(e)}")
        else:
            print(f"ℹ️ Demo user already exists: {existing_user.username}")
    
    print("\n🎉 Demo users setup complete!")
    print("📋 Demo Credentials:")
    print("👤 Demo Seller:")
    print("   Email: seller@revault-demo.local")
    print("   Password: seller123")
    print("\n🛒 Demo Buyer:")
    print("   Email: buyer@revault-demo.local")
    print("   Password: buyer123")
    print("\n🛡️ Demo Admin:")
    print("   Email: admin@revault-demo.local")
    print("   Password: admin123")

if __name__ == "__main__":
    asyncio.run(create_demo_users())
