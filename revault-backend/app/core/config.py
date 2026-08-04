"""
Configuration settings for ReVault Backend
"""

from pydantic_settings import BaseSettings
from typing import Optional
import os

class Settings(BaseSettings):
    # Database
    mongodb_url: str = "mongodb://localhost:27017"
    database_name: str = "revault_db"
    
    # Security
    secret_key: str = "your-super-secret-key-change-this-in-production"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    
    # Encryption
    aes_secret_key: str = "your-32-byte-aes-key-here-change-this"
    rsa_private_key_path: str = "./keys/rsa_private.pem"
    rsa_public_key_path: str = "./keys/rsa_public.pem"
    
    # Blockchain
    ethereum_rpc_url: str = "https://sepolia.infura.io/v3/your-infura-key"
    private_key: Optional[str] = None
    contract_address: Optional[str] = None
    
    # Admin
    admin_username: str = "admin"
    admin_password: str = "secure_admin_password_2024"
    
    # File Storage
    upload_dir: str = "./uploads"
    max_file_size: int = 10485760  # 10MB
    
    # Environment
    environment: str = "development"
    debug: bool = True
    
    class Config:
        env_file = ".env"
        case_sensitive = False

settings = Settings()
