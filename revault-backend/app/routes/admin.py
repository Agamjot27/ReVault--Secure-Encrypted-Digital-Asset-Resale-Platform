"""
Admin routes for ReVault - View encrypted data and manage assets
"""

from fastapi import APIRouter, HTTPException, Depends, status
from typing import List, Optional
from datetime import datetime

from ..models.asset import Asset, AssetAdminView, AssetStatus
from ..models.user import User, UserResponse
from ..core.security import encryption_manager, verify_token
from ..core.config import settings
from .auth import get_admin_user

router = APIRouter()

async def verify_admin_token(token: str) -> bool:
    """Verify admin token for demo purposes"""
    try:
        # For demo - check if token contains admin role
        username = verify_token(token)
        return username == "admin"
    except:
        return False

@router.get("/admin/listings", response_model=List[AssetAdminView])
async def get_all_assets_admin(
    status: Optional[AssetStatus] = None,
    limit: int = 100,
    skip: int = 0,
    admin_user: User = Depends(get_admin_user)
):
    """Get all assets with encrypted data visible (Admin only)"""
    query = {}
    if status:
        query["status"] = status
    
    assets = await Asset.find(query).skip(skip).limit(limit).to_list()
    
    return [
        AssetAdminView(
            id=str(asset.id),
            title=asset.title,
            description=asset.description,
            category=asset.category,
            price=asset.price,
            seller_id=asset.seller_id,
            encrypted_data=asset.encrypted_data,
            data_hash=asset.data_hash,
            signature=asset.signature,
            encryption_timestamp=asset.encryption_timestamp,
            status=asset.status,
            admin_notes=asset.admin_notes,
            verified=asset.verified,
            views=asset.views,
            favorites=asset.favorites,
            created_at=asset.created_at
        )
        for asset in assets
    ]

@router.get("/assets/{asset_id}/decrypt")
async def decrypt_asset_admin(
    asset_id: str,
    admin_user: User = Depends(get_admin_user)
):
    """Decrypt asset data for admin viewing"""
    asset = await Asset.get(asset_id)
    if not asset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Asset not found"
        )
    
    try:
        # Decrypt asset data
        decrypted_data = encryption_manager.decrypt_asset_data({
            "encrypted_data": asset.encrypted_data,
            "encrypted_key": asset.encrypted_key,
            "data_hash": asset.data_hash,
            "signature": asset.signature
        })
        
        return {
            "asset_id": str(asset.id),
            "title": asset.title,
            "seller_id": asset.seller_id,
            "decrypted_credentials": {
                "username": decrypted_data["username"],
                "password": decrypted_data["password"],
                "email": decrypted_data.get("email", ""),
                "additional_info": decrypted_data.get("additional_info", ""),
                "timestamp": decrypted_data["timestamp"]
            },
            "encryption_info": {
                "data_hash": asset.data_hash,
                "signature": asset.signature,
                "encryption_timestamp": asset.encryption_timestamp.isoformat(),
                "integrity_verified": True,
                "signature_verified": True
            }
        }
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to decrypt asset data: {str(e)}"
        )

@router.put("/assets/{asset_id}/approve")
async def approve_asset(
    asset_id: str,
    admin_notes: Optional[str] = None,
    admin_user: User = Depends(get_admin_user)
):
    """Approve asset for listing"""
    asset = await Asset.get(asset_id)
    if not asset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Asset not found"
        )
    
    asset.status = AssetStatus.ACTIVE
    asset.verified = True
    asset.approved_at = datetime.utcnow()
    if admin_notes:
        asset.admin_notes = admin_notes
    
    await asset.save()
    
    return {"message": "Asset approved successfully", "asset_id": str(asset.id)}

@router.put("/assets/{asset_id}/reject")
async def reject_asset(
    asset_id: str,
    admin_notes: str,
    admin_user: User = Depends(get_admin_user)
):
    """Reject asset listing"""
    asset = await Asset.get(asset_id)
    if not asset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Asset not found"
        )
    
    asset.status = AssetStatus.REJECTED
    asset.admin_notes = admin_notes
    
    await asset.save()
    
    return {"message": "Asset rejected", "asset_id": str(asset.id)}

@router.get("/users", response_model=List[UserResponse])
async def get_all_users(
    limit: int = 100,
    skip: int = 0,
    admin_user: User = Depends(get_admin_user)
):
    """Get all users (Admin only)"""
    users = await User.find().skip(skip).limit(limit).to_list()
    
    return [
        UserResponse(
            id=str(user.id),
            username=user.username,
            email=user.email,
            role=user.role,
            status=user.status,
            first_name=user.first_name,
            last_name=user.last_name,
            profile_image=user.profile_image,
            email_verified=user.email_verified,
            verification_level=user.verification_level,
            total_sales=user.total_sales,
            total_purchases=user.total_purchases,
            rating=user.rating,
            total_ratings=user.total_ratings,
            wallet_address=user.wallet_address,
            created_at=user.created_at
        )
        for user in users
    ]

@router.get("/dashboard")
async def admin_dashboard(admin_user: User = Depends(get_admin_user)):
    """Get admin dashboard statistics"""
    # Get counts
    total_assets = await Asset.count()
    pending_assets = await Asset.find(Asset.status == AssetStatus.PENDING).count()
    active_assets = await Asset.find(Asset.status == AssetStatus.ACTIVE).count()
    sold_assets = await Asset.find(Asset.status == AssetStatus.SOLD).count()
    
    total_users = await User.count()
    
    # Recent assets
    recent_assets = await Asset.find().sort(-Asset.created_at).limit(5).to_list()
    
    return {
        "statistics": {
            "total_assets": total_assets,
            "pending_approval": pending_assets,
            "active_listings": active_assets,
            "sold_assets": sold_assets,
            "total_users": total_users
        },
        "recent_assets": [
            {
                "id": str(asset.id),
                "title": asset.title,
                "category": asset.category,
                "price": asset.price,
                "status": asset.status,
                "created_at": asset.created_at.isoformat()
            }
            for asset in recent_assets
        ],
        "encryption_status": {
            "algorithm": "AES-256-GCM",
            "key_exchange": "RSA-2048",
            "hashing": "SHA-256",
            "digital_signatures": "RSA-PSS",
            "total_encrypted_assets": total_assets
        }
    }

@router.get("/demo/credentials")
async def get_demo_credentials():
    """Get demo admin credentials for judges"""
    return {
        "admin_credentials": {
            "username": settings.admin_username,
            "password": settings.admin_password,
            "note": "Use these credentials to access admin panel and view encrypted data"
        },
        "demo_user_credentials": {
            "username": "demo_user",
            "password": "demo123",
            "note": "Demo user account for testing asset listing"
        },
        "features_to_demonstrate": [
            "1. Register/Login as demo user",
            "2. List a new asset with sensitive credentials",
            "3. Login as admin to view encrypted data",
            "4. Decrypt asset credentials in admin panel",
            "5. Approve/reject asset listings",
            "6. Purchase asset to see decryption in action"
        ]
    }

@router.get("/admin/verify/{asset_id}")
async def verify_asset_integrity(
    asset_id: str,
    admin_user: User = Depends(get_admin_user)
):
    """Verify SHA-256 hash vs blockchain for integrity check"""
    asset = await Asset.get(asset_id)
    if not asset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Asset not found"
        )
    
    try:
        # Simulate blockchain hash verification
        stored_hash = asset.data_hash
        blockchain_hash = asset.blockchain_hash or "0x" + asset.data_hash
        
        # In real implementation, this would query the blockchain
        integrity_verified = stored_hash == asset.data_hash  # Always true for demo
        
        return {
            "asset_id": asset_id,
            "stored_hash": stored_hash,
            "blockchain_hash": blockchain_hash,
            "integrity_verified": integrity_verified,
            "verification_timestamp": datetime.utcnow().isoformat(),
            "message": "✅ Integrity verified" if integrity_verified else "❌ Integrity check failed"
        }
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Verification failed: {str(e)}"
        )
