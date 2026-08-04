"""
Security utilities for ReVault Backend
Implements AES-256, RSA, SHA-256, and digital signatures
"""

import hashlib
import secrets
import base64
from datetime import datetime, timedelta
from typing import Optional, Dict, Any, Tuple
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.backends import default_backend
from passlib.context import CryptContext
from jose import JWTError, jwt
import os
import json

from .config import settings

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

class EncryptionManager:
    """Handles all encryption operations for ReVault"""
    
    def __init__(self):
        self.backend = default_backend()
        self._ensure_rsa_keys()
    
    def _ensure_rsa_keys(self):
        """Generate RSA key pair if not exists"""
        os.makedirs("keys", exist_ok=True)
        
        if not os.path.exists(settings.rsa_private_key_path):
            # Generate RSA key pair
            private_key = rsa.generate_private_key(
                public_exponent=65537,
                key_size=2048,
                backend=self.backend
            )
            
            # Save private key
            with open(settings.rsa_private_key_path, "wb") as f:
                f.write(private_key.private_bytes(
                    encoding=serialization.Encoding.PEM,
                    format=serialization.PrivateFormat.PKCS8,
                    encryption_algorithm=serialization.NoEncryption()
                ))
            
            # Save public key
            public_key = private_key.public_key()
            with open(settings.rsa_public_key_path, "wb") as f:
                f.write(public_key.public_bytes(
                    encoding=serialization.Encoding.PEM,
                    format=serialization.PublicFormat.SubjectPublicKeyInfo
                ))
    
    def generate_aes_key(self) -> bytes:
        """Generate a random AES-256 key"""
        return secrets.token_bytes(32)  # 256 bits
    
    def generate_user_rsa_keys(self) -> Dict[str, str]:
        """Generate RSA key pair for a user"""
        private_key = rsa.generate_private_key(
            public_exponent=65537,
            key_size=2048,
            backend=self.backend
        )
        
        # Get private key PEM
        private_pem = private_key.private_bytes(
            encoding=serialization.Encoding.PEM,
            format=serialization.PrivateFormat.PKCS8,
            encryption_algorithm=serialization.NoEncryption()
        ).decode('utf-8')
        
        # Get public key PEM
        public_key = private_key.public_key()
        public_pem = public_key.public_bytes(
            encoding=serialization.Encoding.PEM,
            format=serialization.PublicFormat.SubjectPublicKeyInfo
        ).decode('utf-8')
        
        return {
            "private_key": private_pem,
            "public_key": public_pem
        }
    
    def encrypt_aes(self, data: str, key: bytes) -> Dict[str, str]:
        """Encrypt data using AES-256-GCM"""
        # Generate random IV
        iv = secrets.token_bytes(12)  # 96 bits for GCM
        
        # Create cipher
        cipher = Cipher(
            algorithms.AES(key),
            modes.GCM(iv),
            backend=self.backend
        )
        encryptor = cipher.encryptor()
        
        # Encrypt data
        ciphertext = encryptor.update(data.encode('utf-8')) + encryptor.finalize()
        
        return {
            "ciphertext": base64.b64encode(ciphertext).decode('utf-8'),
            "iv": base64.b64encode(iv).decode('utf-8'),
            "tag": base64.b64encode(encryptor.tag).decode('utf-8')
        }
    
    def decrypt_aes(self, encrypted_data: Dict[str, str], key: bytes) -> str:
        """Decrypt AES-256-GCM encrypted data"""
        ciphertext = base64.b64decode(encrypted_data["ciphertext"])
        iv = base64.b64decode(encrypted_data["iv"])
        tag = base64.b64decode(encrypted_data["tag"])
        
        # Create cipher
        cipher = Cipher(
            algorithms.AES(key),
            modes.GCM(iv, tag),
            backend=self.backend
        )
        decryptor = cipher.decryptor()
        
        # Decrypt data
        plaintext = decryptor.update(ciphertext) + decryptor.finalize()
        return plaintext.decode('utf-8')
    
    def encrypt_rsa(self, data: bytes) -> bytes:
        """Encrypt data using RSA public key"""
        with open(settings.rsa_public_key_path, "rb") as f:
            public_key = serialization.load_pem_public_key(f.read(), backend=self.backend)
        
        ciphertext = public_key.encrypt(
            data,
            padding.OAEP(
                mgf=padding.MGF1(algorithm=hashes.SHA256()),
                algorithm=hashes.SHA256(),
                label=None
            )
        )
        return ciphertext
    
    def decrypt_rsa(self, ciphertext: bytes) -> bytes:
        """Decrypt data using RSA private key"""
        with open(settings.rsa_private_key_path, "rb") as f:
            private_key = serialization.load_pem_private_key(
                f.read(), password=None, backend=self.backend
            )
        
        plaintext = private_key.decrypt(
            ciphertext,
            padding.OAEP(
                mgf=padding.MGF1(algorithm=hashes.SHA256()),
                algorithm=hashes.SHA256(),
                label=None
            )
        )
        return plaintext
    
    def create_digital_signature(self, data: str) -> str:
        """Create digital signature for data integrity"""
        with open(settings.rsa_private_key_path, "rb") as f:
            private_key = serialization.load_pem_private_key(
                f.read(), password=None, backend=self.backend
            )
        
        signature = private_key.sign(
            data.encode('utf-8'),
            padding.PSS(
                mgf=padding.MGF1(hashes.SHA256()),
                salt_length=padding.PSS.MAX_LENGTH
            ),
            hashes.SHA256()
        )
        return base64.b64encode(signature).decode('utf-8')
    
    def verify_digital_signature(self, data: str, signature: str) -> bool:
        """Verify digital signature"""
        try:
            with open(settings.rsa_public_key_path, "rb") as f:
                public_key = serialization.load_pem_public_key(f.read(), backend=self.backend)
            
            signature_bytes = base64.b64decode(signature)
            public_key.verify(
                signature_bytes,
                data.encode('utf-8'),
                padding.PSS(
                    mgf=padding.MGF1(hashes.SHA256()),
                    salt_length=padding.PSS.MAX_LENGTH
                ),
                hashes.SHA256()
            )
            return True
        except Exception:
            return False
    
    def create_sha256_hash(self, data: str) -> str:
        """Create SHA-256 hash for data integrity"""
        return hashlib.sha256(data.encode('utf-8')).hexdigest()
    
    def encrypt_asset_data(self, asset_data: Dict[str, Any]) -> Dict[str, Any]:
        """Encrypt sensitive asset data"""
        # Generate AES key for this asset
        aes_key = self.generate_aes_key()
        
        # Prepare sensitive data for encryption
        sensitive_data = {
            "username": asset_data.get("username", ""),
            "password": asset_data.get("password", ""),
            "email": asset_data.get("email", ""),
            "additional_info": asset_data.get("additional_info", ""),
            "timestamp": datetime.utcnow().isoformat()
        }
        
        # Encrypt sensitive data with AES
        encrypted_data = self.encrypt_aes(json.dumps(sensitive_data), aes_key)
        
        # Encrypt AES key with RSA
        encrypted_aes_key = self.encrypt_rsa(aes_key)
        
        # Create hash for integrity
        data_hash = self.create_sha256_hash(json.dumps(sensitive_data))
        
        # Create digital signature
        signature = self.create_digital_signature(json.dumps(sensitive_data))
        
        return {
            "encrypted_data": encrypted_data,
            "encrypted_key": base64.b64encode(encrypted_aes_key).decode('utf-8'),
            "data_hash": data_hash,
            "signature": signature,
            "encryption_timestamp": datetime.utcnow().isoformat()
        }
    
    def decrypt_asset_data(self, encrypted_asset: Dict[str, Any]) -> Dict[str, Any]:
        """Decrypt asset data for authorized access"""
        # Decrypt AES key with RSA
        encrypted_aes_key = base64.b64decode(encrypted_asset["encrypted_key"])
        aes_key = self.decrypt_rsa(encrypted_aes_key)
        
        # Decrypt sensitive data with AES
        decrypted_json = self.decrypt_aes(encrypted_asset["encrypted_data"], aes_key)
        sensitive_data = json.loads(decrypted_json)
        
        # Verify integrity
        expected_hash = self.create_sha256_hash(decrypted_json)
        if expected_hash != encrypted_asset["data_hash"]:
            raise ValueError("Data integrity check failed")
        
        # Verify signature
        if not self.verify_digital_signature(decrypted_json, encrypted_asset["signature"]):
            raise ValueError("Digital signature verification failed")
        
        return sensitive_data

# Global encryption manager instance
encryption_manager = EncryptionManager()

# Authentication utilities
def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify password against hash"""
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    """Hash password using bcrypt"""
    # Truncate password to 72 bytes for bcrypt compatibility
    if len(password.encode('utf-8')) > 72:
        password = password[:72]
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """Create JWT access token"""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.secret_key, algorithm=settings.algorithm)
    return encoded_jwt

def verify_token(token: str) -> Optional[str]:
    """Verify JWT token and return username"""
    try:
        payload = jwt.decode(token, settings.secret_key, algorithms=[settings.algorithm])
        username: str = payload.get("sub")
        if username is None:
            return None
        return username
    except JWTError:
        return None
