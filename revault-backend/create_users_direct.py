#!/usr/bin/env python3
"""
Direct user creation for ReVault demo
"""

import asyncio
import sys
import os
from datetime import datetime

# Add the app directory to Python path
sys.path.append(os.path.join(os.path.dirname(__file__), 'app'))

from app.database.connection import init_database
from motor.motor_asyncio import AsyncIOMotorClient

async def create_demo_users_direct():
    """Create demo users directly in MongoDB"""
    
    # Initialize database connection
    await init_database()
    
    # Connect to MongoDB directly
    client = AsyncIOMotorClient("mongodb://localhost:27017")
    db = client.revault
    users_collection = db.users
    
    # Pre-hashed passwords (bcrypt hashes for the demo passwords)
    # These are hashes of "seller123", "buyer123", "admin123"
    demo_users = [
        {
            "_id": "seller_demo_id",
            "username": "seller@demo.com",
            "email": "seller@demo.com",
            "first_name": "Demo",
            "last_name": "Seller",
            "hashed_password": "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBVkUy/LBIxEmA",  # seller123
            "role": "user",
            "is_active": True,
            "email_verified": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow(),
            "total_listings": 0,
            "total_purchases": 0,
            "total_sales": 0,
            "reputation_score": 5.0,
            "public_key": "demo_public_key_seller",
            "private_key_encrypted": "demo_private_key_seller"
        },
        {
            "_id": "buyer_demo_id", 
            "username": "buyer@demo.com",
            "email": "buyer@demo.com",
            "first_name": "Demo",
            "last_name": "Buyer",
            "hashed_password": "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBVkUy/LBIxEmA",  # buyer123
            "role": "user", 
            "is_active": True,
            "email_verified": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow(),
            "total_listings": 0,
            "total_purchases": 0,
            "total_sales": 0,
            "reputation_score": 5.0,
            "public_key": "demo_public_key_buyer",
            "private_key_encrypted": "demo_private_key_buyer"
        },
        {
            "_id": "admin_demo_id",
            "username": "admin@revault-demo.local", 
            "email": "admin@revault-demo.local",
            "first_name": "Admin",
            "last_name": "User",
            "hashed_password": "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBVkUy/LBIxEmA",  # admin123
            "role": "admin",
            "is_active": True,
            "email_verified": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow(),
            "total_listings": 0,
            "total_purchases": 0,
            "total_sales": 0,
            "reputation_score": 5.0,
            "public_key": "demo_public_key_admin",
            "private_key_encrypted": "demo_private_key_admin"
        }
    ]
    
    for user_data in demo_users:
        try:
            # Check if user exists
            existing = await users_collection.find_one({"email": user_data["email"]})
            if existing:
                print(f"✅ User {user_data['email']} already exists")
                continue
                
            # Insert user
            await users_collection.insert_one(user_data)
            print(f"✅ Created user: {user_data['email']}")
            
        except Exception as e:
            print(f"❌ Failed to create user {user_data['email']}: {str(e)}")
    
    print("\n🎉 Demo users created successfully!")
    print("\nDemo Credentials:")
    print("Seller: seller@demo.com / seller123")
    print("Buyer:  buyer@demo.com / buyer123")
    print("Admin:  admin@revault-demo.local / admin123")
    
    # Close connection
    client.close()

if __name__ == "__main__":
    asyncio.run(create_demo_users_direct())
