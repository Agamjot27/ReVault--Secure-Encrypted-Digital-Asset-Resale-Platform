"""
Asset management routes for ReVault
"""

from fastapi import APIRouter, HTTPException, Depends, status, UploadFile, File
from typing import List, Optional
from datetime import datetime
import os
import uuid

from ..models.asset import (
    Asset, AssetCreate, AssetResponse, AssetUpdate, 
    AssetDecrypted, AssetStatus, AssetCategory, PurchaseRequest
)
from ..models.user import User
from ..core.security import encryption_manager
from ..core.config import settings
from ..blockchain.web3_integration import record_asset_on_blockchain, record_purchase_transaction
from .auth import get_current_user

router = APIRouter()

@router.post("/listings", response_model=AssetResponse)
async def create_asset(
    asset_data: AssetCreate,
    current_user: User = Depends(get_current_user)
):
    """Create a new asset listing with encrypted credentials"""
    try:
        # Encrypt sensitive asset data
        encrypted_asset_data = encryption_manager.encrypt_asset_data({
            "username": asset_data.username,
            "password": asset_data.password,
            "email": asset_data.email or "",
            "additional_info": asset_data.additional_info or ""
        })
        
        # Create asset document
        asset = Asset(
            title=asset_data.title,
            description=asset_data.description,
            category=asset_data.category,
            price=asset_data.price,
            seller_id=str(current_user.id),
            
            # Encrypted data
            encrypted_data=encrypted_asset_data["encrypted_data"],
            encrypted_key=encrypted_asset_data["encrypted_key"],
            data_hash=encrypted_asset_data["data_hash"],
            signature=encrypted_asset_data["signature"],
            encryption_timestamp=datetime.fromisoformat(encrypted_asset_data["encryption_timestamp"]),
            
            # Metadata
            seller_notes=asset_data.seller_notes,
            delivery_method=asset_data.delivery_method,
            warranty=asset_data.warranty,
            
            # Status
            status=AssetStatus.PENDING  # Requires admin approval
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
        
        return AssetResponse(
            id=str(asset.id),
            title=asset.title,
            description=asset.description,
            category=asset.category,
            price=asset.price,
            seller_id=asset.seller_id,
            seller_notes=asset.seller_notes,
            delivery_method=asset.delivery_method,
            warranty=asset.warranty,
            screenshots=asset.screenshots,
            qr_code=asset.qr_code,
            status=asset.status,
            verified=asset.verified,
            views=asset.views,
            favorites=asset.favorites,
            created_at=asset.created_at
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create asset: {str(e)}"
        )

@router.get("/listings", response_model=List[AssetResponse])
async def get_assets(
    category: Optional[AssetCategory] = None,
    status: Optional[AssetStatus] = AssetStatus.ACTIVE,
    limit: int = 50,
    skip: int = 0
):
    """Get list of assets (public endpoint)"""
    query = {}
    
    if category:
        query["category"] = category
    if status:
        query["status"] = status
    
    assets = await Asset.find(query).skip(skip).limit(limit).to_list()
    
    return [
        AssetResponse(
            id=str(asset.id),
            title=asset.title,
            description=asset.description,
            category=asset.category,
            price=asset.price,
            seller_id=asset.seller_id,
            seller_notes=asset.seller_notes,
            delivery_method=asset.delivery_method,
            warranty=asset.warranty,
            screenshots=asset.screenshots,
            qr_code=asset.qr_code,
            status=asset.status,
            verified=asset.verified,
            views=asset.views,
            favorites=asset.favorites,
            created_at=asset.created_at
        )
        for asset in assets
    ]

@router.get("/{asset_id}", response_model=AssetResponse)
async def get_asset(asset_id: str):
    """Get specific asset details"""
    asset = await Asset.get(asset_id)
    if not asset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Asset not found"
        )
    
    # Increment view count
    asset.views += 1
    await asset.save()
    
    return AssetResponse(
        id=str(asset.id),
        title=asset.title,
        description=asset.description,
        category=asset.category,
        price=asset.price,
        seller_id=asset.seller_id,
        seller_notes=asset.seller_notes,
        delivery_method=asset.delivery_method,
        warranty=asset.warranty,
        screenshots=asset.screenshots,
        qr_code=asset.qr_code,
        status=asset.status,
        verified=asset.verified,
        views=asset.views,
        favorites=asset.favorites,
        created_at=asset.created_at
    )

@router.get("/my/listings", response_model=List[AssetResponse])
async def get_my_assets(
    current_user: User = Depends(get_current_user),
    status: Optional[AssetStatus] = None
):
    """Get current user's asset listings"""
    query = {"seller_id": str(current_user.id)}
    if status:
        query["status"] = status
    
    assets = await Asset.find(query).to_list()
    
    return [
        AssetResponse(
            id=str(asset.id),
            title=asset.title,
            description=asset.description,
            category=asset.category,
            price=asset.price,
            seller_id=asset.seller_id,
            seller_notes=asset.seller_notes,
            delivery_method=asset.delivery_method,
            warranty=asset.warranty,
            screenshots=asset.screenshots,
            qr_code=asset.qr_code,
            status=asset.status,
            verified=asset.verified,
            views=asset.views,
            favorites=asset.favorites,
            created_at=asset.created_at
        )
        for asset in assets
    ]

@router.put("/{asset_id}", response_model=AssetResponse)
async def update_asset(
    asset_id: str,
    asset_update: AssetUpdate,
    current_user: User = Depends(get_current_user)
):
    """Update asset (only by owner)"""
    asset = await Asset.get(asset_id)
    if not asset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Asset not found"
        )
    
    if asset.seller_id != str(current_user.id):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this asset"
        )
    
    # Update fields
    update_data = asset_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(asset, field, value)
    
    asset.updated_at = datetime.utcnow()
    await asset.save()
    
    return AssetResponse(
        id=str(asset.id),
        title=asset.title,
        description=asset.description,
        category=asset.category,
        price=asset.price,
        seller_id=asset.seller_id,
        seller_notes=asset.seller_notes,
        delivery_method=asset.delivery_method,
        warranty=asset.warranty,
        screenshots=asset.screenshots,
        qr_code=asset.qr_code,
        status=asset.status,
        verified=asset.verified,
        views=asset.views,
        favorites=asset.favorites,
        created_at=asset.created_at
    )

@router.post("/purchase")
async def purchase_asset(
    purchase_request: PurchaseRequest,
    current_user: User = Depends(get_current_user)
):
    """Purchase an asset (decrypt credentials for buyer)"""
    asset = await Asset.get(purchase_request.asset_id)
    if not asset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Asset not found"
        )
    
    if asset.status != AssetStatus.ACTIVE:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Asset is not available for purchase"
        )
    
    if asset.seller_id == str(current_user.id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot purchase your own asset"
        )
    
    try:
        # Decrypt asset data for buyer
        decrypted_data = encryption_manager.decrypt_asset_data({
            "encrypted_data": asset.encrypted_data,
            "encrypted_key": asset.encrypted_key,
            "data_hash": asset.data_hash,
            "signature": asset.signature
        })
        
        # Update asset status
        asset.status = AssetStatus.SOLD
        asset.sold_at = datetime.utcnow()
        await asset.save()
        
        # Record transaction on blockchain
        tx_hash = record_purchase_transaction({
            "asset_id": purchase_request.asset_id,
            "buyer_id": str(current_user.id),
            "seller_id": asset.seller_id,
            "amount": asset.price
        })
        
        # Update user statistics
        current_user.total_purchases += 1
        await current_user.save()
        
        # Return decrypted asset data
        return AssetDecrypted(
            id=str(asset.id),
            title=asset.title,
            description=asset.description,
            category=asset.category,
            price=asset.price,
            username=decrypted_data["username"],
            password=decrypted_data["password"],
            email=decrypted_data.get("email"),
            additional_info=decrypted_data.get("additional_info"),
            seller_notes=asset.seller_notes,
            delivery_method=asset.delivery_method,
            warranty=asset.warranty,
            data_integrity_verified=True,
            signature_verified=True
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to process purchase: {str(e)}"
        )

@router.post("/{asset_id}/upload-screenshot")
async def upload_screenshot(
    asset_id: str,
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user)
):
    """Upload screenshot for asset"""
    asset = await Asset.get(asset_id)
    if not asset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Asset not found"
        )
    
    if asset.seller_id != str(current_user.id):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to upload files for this asset"
        )
    
    # Create upload directory
    os.makedirs(settings.upload_dir, exist_ok=True)
    
    # Generate unique filename
    file_extension = file.filename.split('.')[-1] if '.' in file.filename else 'jpg'
    filename = f"{uuid.uuid4()}.{file_extension}"
    file_path = os.path.join(settings.upload_dir, filename)
    
    # Save file
    with open(file_path, "wb") as buffer:
        content = await file.read()
        buffer.write(content)
    
    # Add to asset screenshots
    asset.screenshots.append(file_path)
    await asset.save()
    
    return {"message": "Screenshot uploaded successfully", "file_path": file_path}

@router.get("/purchases/{transaction_id}")
async def get_purchase_details(
    transaction_id: str,
    current_user: User = Depends(get_current_user)
):
    """Fetch transaction data for a specific purchase"""
    # In a real implementation, you'd fetch from AssetTransaction collection
    # For demo purposes, return mock data
    return {
        "transaction_id": transaction_id,
        "asset_id": "demo_asset_id",
        "buyer_id": str(current_user.id),
        "seller_id": "demo_seller_id",
        "amount": 99.99,
        "status": "completed",
        "blockchain_tx": f"0x{transaction_id}",
        "timestamp": datetime.utcnow().isoformat(),
        "encrypted_aes_key": "encrypted_key_for_buyer"
    }
