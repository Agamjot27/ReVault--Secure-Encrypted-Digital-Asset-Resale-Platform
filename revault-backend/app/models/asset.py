"""
Asset models for ReVault
"""

from beanie import Document
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum

class AssetCategory(str, Enum):
    TICKETS = "tickets"
    GAMING = "gaming"
    DIGITAL = "digital"
    SOFTWARE = "software"
    NFT = "nft"

class AssetStatus(str, Enum):
    PENDING = "pending"  # Awaiting admin approval
    ACTIVE = "active"    # Listed and available
    SOLD = "sold"        # Successfully sold
    SUSPENDED = "suspended"  # Temporarily unavailable
    REJECTED = "rejected"    # Rejected by admin

class DeliveryMethod(str, Enum):
    INSTANT = "instant"
    MANUAL = "manual"

class Asset(Document):
    # Basic Information
    title: str
    description: str
    category: AssetCategory
    price: float
    seller_id: str
    
    # Encrypted sensitive data (credentials, etc.)
    encrypted_data: Dict[str, Any]  # Contains encrypted credentials
    encrypted_key: str              # RSA encrypted AES key
    data_hash: str                  # SHA-256 hash for integrity
    signature: str                  # Digital signature
    encryption_timestamp: datetime
    
    # Public metadata
    seller_notes: Optional[str] = None
    delivery_method: DeliveryMethod = DeliveryMethod.INSTANT
    warranty: bool = False
    
    # Files and media
    screenshots: List[str] = []  # File paths
    qr_code: Optional[str] = None  # File path
    
    # Status and verification
    status: AssetStatus = AssetStatus.PENDING
    admin_notes: Optional[str] = None
    verified: bool = False
    
    # Blockchain
    blockchain_hash: Optional[str] = None
    smart_contract_address: Optional[str] = None
    
    # Statistics
    views: int = 0
    favorites: int = 0
    
    # Timestamps
    created_at: datetime = datetime.utcnow()
    updated_at: datetime = datetime.utcnow()
    approved_at: Optional[datetime] = None
    sold_at: Optional[datetime] = None
    
    class Settings:
        collection = "assets"
        indexes = [
            "seller_id",
            "category",
            "status",
            "price",
            "created_at"
        ]

class AssetTransaction(Document):
    # Transaction details
    asset_id: str
    buyer_id: str
    seller_id: str
    amount: float
    
    # Encryption for buyer access
    buyer_encrypted_key: str  # AES key encrypted with buyer's RSA public key
    
    # Status
    status: str = "pending"  # pending, completed, failed, disputed
    
    # Blockchain
    transaction_hash: Optional[str] = None
    block_number: Optional[int] = None
    
    # Timestamps
    created_at: datetime = datetime.utcnow()
    completed_at: Optional[datetime] = None
    
    class Settings:
        collection = "asset_transactions"
        indexes = [
            "asset_id",
            "buyer_id",
            "seller_id",
            "created_at"
        ]

# Pydantic models for API
class AssetCreate(BaseModel):
    title: str
    description: str
    category: AssetCategory
    price: float
    
    # Sensitive data (will be encrypted)
    username: str
    password: str
    email: Optional[str] = None
    additional_info: Optional[str] = None
    
    # Metadata
    seller_notes: Optional[str] = None
    delivery_method: DeliveryMethod = DeliveryMethod.INSTANT
    warranty: bool = False

class AssetResponse(BaseModel):
    id: str
    title: str
    description: str
    category: AssetCategory
    price: float
    seller_id: str
    seller_notes: Optional[str] = None
    delivery_method: DeliveryMethod
    warranty: bool
    screenshots: List[str] = []
    qr_code: Optional[str] = None
    status: AssetStatus
    verified: bool
    views: int
    favorites: int
    created_at: datetime
    
class AssetUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    seller_notes: Optional[str] = None
    delivery_method: Optional[DeliveryMethod] = None
    warranty: Optional[bool] = None

class AssetAdminView(BaseModel):
    """Admin view with encrypted data visible"""
    id: str
    title: str
    description: str
    category: AssetCategory
    price: float
    seller_id: str
    
    # Encrypted data (for admin viewing)
    encrypted_data: Dict[str, Any]
    data_hash: str
    signature: str
    encryption_timestamp: datetime
    
    # Status
    status: AssetStatus
    admin_notes: Optional[str] = None
    verified: bool
    
    # Statistics
    views: int
    favorites: int
    created_at: datetime

class AssetDecrypted(BaseModel):
    """Decrypted asset data for authorized access"""
    id: str
    title: str
    description: str
    category: AssetCategory
    price: float
    
    # Decrypted sensitive data
    username: str
    password: str
    email: Optional[str] = None
    additional_info: Optional[str] = None
    
    # Metadata
    seller_notes: Optional[str] = None
    delivery_method: DeliveryMethod
    warranty: bool
    
    # Verification
    data_integrity_verified: bool
    signature_verified: bool

class PurchaseRequest(BaseModel):
    """Purchase request model"""
    asset_id: str
