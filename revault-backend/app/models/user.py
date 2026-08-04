"""
User model for ReVault
"""

from beanie import Document
from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
from enum import Enum

class UserRole(str, Enum):
    USER = "user"
    ADMIN = "admin"
    MODERATOR = "moderator"

class UserStatus(str, Enum):
    ACTIVE = "active"
    SUSPENDED = "suspended"
    PENDING = "pending"

class User(Document):
    username: str
    email: EmailStr
    password_hash: str
    role: UserRole = UserRole.USER
    status: UserStatus = UserStatus.ACTIVE
    
    # Profile information
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    profile_image: Optional[str] = None
    
    # Verification
    email_verified: bool = False
    phone_verified: bool = False
    identity_verified: bool = False
    verification_level: int = 0  # 0-3 verification levels
    
    # Statistics
    total_sales: int = 0
    total_purchases: int = 0
    rating: float = 0.0
    total_ratings: int = 0
    
    # Security
    two_factor_enabled: bool = False
    last_login: Optional[datetime] = None
    failed_login_attempts: int = 0
    locked_until: Optional[datetime] = None
    
    # Blockchain
    wallet_address: Optional[str] = None
    
    # RSA Keys for encryption (stored as PEM strings)
    rsa_public_key: Optional[str] = None
    rsa_private_key: Optional[str] = None  # For demo only - in production, never store private keys
    
    # Timestamps
    created_at: datetime = datetime.utcnow()
    updated_at: datetime = datetime.utcnow()
    
    class Settings:
        collection = "users"
        indexes = [
            "username",
            "email",
            "wallet_address",
            "created_at"
        ]

class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str
    first_name: Optional[str] = None
    last_name: Optional[str] = None

class UserLogin(BaseModel):
    username: str
    password: str

class UserResponse(BaseModel):
    id: str
    username: str
    email: str
    role: UserRole
    status: UserStatus
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    profile_image: Optional[str] = None
    email_verified: bool
    verification_level: int
    total_sales: int
    total_purchases: int
    rating: float
    total_ratings: int
    wallet_address: Optional[str] = None
    created_at: datetime

class UserUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    profile_image: Optional[str] = None
    wallet_address: Optional[str] = None
