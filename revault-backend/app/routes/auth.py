"""
Authentication routes for ReVault
"""

from fastapi import APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from datetime import timedelta
from typing import Optional

from ..models.user import User, UserCreate, UserLogin, UserResponse, UserRole, UserStatus
from ..core.security import (
    get_password_hash, 
    verify_password, 
    create_access_token, 
    verify_token
)
from ..core.config import settings

router = APIRouter()
security = HTTPBearer()

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> User:
    """Get current authenticated user"""
    username = verify_token(credentials.credentials)
    if username is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Special handling for admin token (demo purposes)
    if username == "admin":
        # For demo, return a mock admin user
        return User(
            id="admin_id",
            username="admin",
            email="admin@revault.com",
            password_hash="",
            role=UserRole.ADMIN,
            status=UserStatus.ACTIVE
        )
    
    user = await User.find_one(User.username == username)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    return user

async def get_admin_user(current_user: User = Depends(get_current_user)) -> User:
    """Ensure current user is admin"""
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required"
        )
    return current_user

@router.post("/auth/register", response_model=UserResponse)
async def register(user_data: UserCreate):
    """Register a new user"""
    # Check if username already exists
    existing_user = await User.find_one(User.username == user_data.username)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username already registered"
        )
    
    # Check if email already exists
    existing_email = await User.find_one(User.email == user_data.email)
    if existing_email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Generate RSA keys for user
    from ..core.security import encryption_manager
    user_keys = encryption_manager.generate_user_rsa_keys()
    
    # Create new user
    hashed_password = get_password_hash(user_data.password)
    user = User(
        username=user_data.username,
        email=user_data.email,
        password_hash=hashed_password,
        first_name=user_data.first_name,
        last_name=user_data.last_name,
        rsa_public_key=user_keys["public_key"],
        rsa_private_key=user_keys["private_key"]  # Demo only - never store in production
    )
    
    await user.insert()
    
    return UserResponse(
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

@router.post("/auth/login")
async def login(user_credentials: UserLogin):
    """Authenticate user and return access token"""
    # Find user
    user = await User.find_one(User.username == user_credentials.username)
    if not user or not verify_password(user_credentials.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Create access token
    access_token_expires = timedelta(minutes=settings.access_token_expire_minutes)
    access_token = create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    
    # Update last login
    user.last_login = user.updated_at
    await user.save()
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": UserResponse(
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
    }

@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: User = Depends(get_current_user)):
    """Get current user information"""
    return UserResponse(
        id=str(current_user.id),
        username=current_user.username,
        email=current_user.email,
        role=current_user.role,
        status=current_user.status,
        first_name=current_user.first_name,
        last_name=current_user.last_name,
        profile_image=current_user.profile_image,
        email_verified=current_user.email_verified,
        verification_level=current_user.verification_level,
        total_sales=current_user.total_sales,
        total_purchases=current_user.total_purchases,
        rating=current_user.rating,
        total_ratings=current_user.total_ratings,
        wallet_address=current_user.wallet_address,
        created_at=current_user.created_at
    )

@router.post("/auth/admin-login")
async def admin_login(credentials: UserLogin):
    """Demo admin login with hardcoded credentials"""
    # Demo admin credentials as specified
    if (credentials.username == "admin@revault-demo.local" and 
        credentials.password == "admin123"):
        
        # Create admin access token
        access_token_expires = timedelta(minutes=settings.access_token_expire_minutes)
        access_token = create_access_token(
            data={"sub": "admin", "role": "admin"}, 
            expires_delta=access_token_expires
        )
        
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "username": "admin",
                "email": "admin@revault-demo.local",
                "role": "admin",
                "permissions": ["view_encrypted_data", "manage_assets", "manage_users", "verify_integrity"]
            }
        }
    else:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid admin credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
