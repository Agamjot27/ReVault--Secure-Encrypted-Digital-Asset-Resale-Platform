"""
Setup script for ReVault Backend
"""

import os
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from app.models.user import User
from app.core.security import get_password_hash
from app.core.config import settings

async def create_demo_user():
    """Create demo user for testing"""
    client = AsyncIOMotorClient(settings.mongodb_url)
    db = client[settings.database_name]
    
    # Check if demo user exists
    existing_user = await db.users.find_one({"username": "demo_user"})
    if existing_user:
        print("✅ Demo user already exists")
        return
    
    # Create demo user
    demo_user = {
        "username": "demo_user",
        "email": "demo@revault.com",
        "password_hash": get_password_hash("demo123"),
        "role": "user",
        "status": "active",
        "first_name": "Demo",
        "last_name": "User",
        "email_verified": True,
        "verification_level": 1,
        "total_sales": 0,
        "total_purchases": 0,
        "rating": 0.0,
        "total_ratings": 0,
        "two_factor_enabled": False,
        "failed_login_attempts": 0,
        "created_at": "2024-01-01T00:00:00",
        "updated_at": "2024-01-01T00:00:00"
    }
    
    await db.users.insert_one(demo_user)
    print("✅ Demo user created: username=demo_user, password=demo123")
    
    client.close()

async def setup_database():
    """Setup database with initial data"""
    print("🔧 Setting up ReVault database...")
    
    # Create demo user
    await create_demo_user()
    
    print("✅ Database setup complete!")
    print(f"📊 Admin credentials: {settings.admin_username} / {settings.admin_password}")
    print("🚀 Ready to start the server!")

if __name__ == "__main__":
    asyncio.run(setup_database())
