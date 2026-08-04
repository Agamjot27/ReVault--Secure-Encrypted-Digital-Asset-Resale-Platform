#!/usr/bin/env python3
"""
Simple demo user creation script for ReVault
"""

import asyncio
import sys
import os

# Add the app directory to Python path
sys.path.append(os.path.join(os.path.dirname(__file__), 'app'))

from app.models.user import User, UserRole
from app.database.connection import init_database
from passlib.context import CryptContext

# Simple password context
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

async def create_demo_users():
    """Create demo users for ReVault"""
    
    # Initialize database
    await init_database()
    
    # Demo users data
    demo_users = [
        {
            "username": "seller@demo.com",
            "email": "seller@demo.com", 
            "password": "seller123",
            "first_name": "Demo",
            "last_name": "Seller",
            "role": UserRole.USER
        },
        {
            "username": "buyer@demo.com",
            "email": "buyer@demo.com",
            "password": "buyer123", 
            "first_name": "Demo",
            "last_name": "Buyer",
            "role": UserRole.USER
        },
        {
            "username": "admin@revault-demo.local",
            "email": "admin@revault-demo.local",
            "password": "admin123",
            "first_name": "Admin",
            "last_name": "User", 
            "role": UserRole.ADMIN
        }
    ]
    
    for user_data in demo_users:
        try:
            # Check if user already exists
            existing_user = await User.find_one({"email": user_data["email"]})
            if existing_user:
                print(f"✅ User {user_data['email']} already exists")
                continue
                
            # Create new user
            user = User(
                username=user_data["username"],
                email=user_data["email"],
                first_name=user_data["first_name"],
                last_name=user_data["last_name"],
                role=user_data["role"],
                hashed_password=pwd_context.hash(user_data["password"][:72]),  # Truncate password
                is_active=True,
                email_verified=True
            )
            
            await user.insert()
            print(f"✅ Created user: {user_data['email']}")
            
        except Exception as e:
            print(f"❌ Failed to create user {user_data['email']}: {str(e)}")
    
    print("\n🎉 Demo users created successfully!")
    print("\nDemo Credentials:")
    print("Seller: seller@demo.com / seller123")
    print("Buyer:  buyer@demo.com / buyer123") 
    print("Admin:  admin@revault-demo.local / admin123")

if __name__ == "__main__":
    asyncio.run(create_demo_users())
