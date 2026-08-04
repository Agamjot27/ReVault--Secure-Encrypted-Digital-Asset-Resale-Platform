"""
Database connection and initialization for MongoDB
"""

from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
import asyncio
from typing import Optional

from ..models.user import User
from ..models.asset import Asset, AssetTransaction
from ..core.config import settings

class Database:
    client: Optional[AsyncIOMotorClient] = None
    database = None

db = Database()

async def get_database():
    return db.database

async def connect_to_mongo():
    """Create database connection"""
    print(f"🔌 Connecting to MongoDB: {settings.mongodb_url}")
    db.client = AsyncIOMotorClient(settings.mongodb_url)
    db.database = db.client[settings.database_name]
    
    # Test connection
    try:
        await db.client.admin.command('ping')
        print("✅ MongoDB connection successful")
    except Exception as e:
        print(f"❌ MongoDB connection failed: {e}")
        raise

async def close_mongo_connection():
    """Close database connection"""
    if db.client:
        db.client.close()
        print("🔌 MongoDB connection closed")

async def init_database():
    """Initialize database with Beanie ODM"""
    await connect_to_mongo()
    
    # Initialize Beanie with document models
    await init_beanie(
        database=db.database,
        document_models=[User, Asset, AssetTransaction]
    )
    
    # Create indexes
    await create_indexes()
    print("✅ Database initialized with Beanie ODM")

async def create_indexes():
    """Create database indexes for performance"""
    try:
        # User indexes
        await User.create_index("username", unique=True)
        await User.create_index("email", unique=True)
        
        # Asset indexes
        await Asset.create_index("seller_id")
        await Asset.create_index("category")
        await Asset.create_index("status")
        await Asset.create_index("created_at")
        
        # Transaction indexes
        await AssetTransaction.create_index("asset_id")
        await AssetTransaction.create_index("buyer_id")
        await AssetTransaction.create_index("seller_id")
        await AssetTransaction.create_index("created_at")
        
        print("✅ Database indexes created")
    except Exception as e:
        print(f"⚠️ Index creation warning: {e}")

# Health check function
async def ping_database():
    """Check if database is responsive"""
    try:
        await db.client.admin.command('ping')
        return True
    except Exception:
        return False
