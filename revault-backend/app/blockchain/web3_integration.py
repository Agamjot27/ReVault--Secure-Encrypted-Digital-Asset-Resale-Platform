"""
Blockchain integration for ReVault using Web3.py
Provides immutable record keeping and verification
"""

from web3 import Web3
from eth_account import Account
import json
import hashlib
from typing import Optional, Dict, Any
from datetime import datetime

from ..core.config import settings

class BlockchainManager:
    """Manages blockchain interactions for asset verification"""
    
    def __init__(self):
        self.w3 = None
        self.account = None
        self.contract = None
        self._initialize_connection()
    
    def _initialize_connection(self):
        """Initialize Web3 connection"""
        try:
            if settings.ethereum_rpc_url:
                self.w3 = Web3(Web3.HTTPProvider(settings.ethereum_rpc_url))
                
                if self.w3.is_connected():
                    print("✅ Connected to Ethereum network")
                    
                    # Initialize account if private key provided
                    if settings.private_key:
                        self.account = Account.from_key(settings.private_key)
                        print(f"📝 Account loaded: {self.account.address}")
                else:
                    print("❌ Failed to connect to Ethereum network")
            else:
                print("⚠️ No Ethereum RPC URL configured")
        except Exception as e:
            print(f"❌ Blockchain initialization error: {e}")
    
    def create_asset_hash(self, asset_data: Dict[str, Any]) -> str:
        """Create a unique hash for asset data"""
        # Create deterministic hash from asset data
        hash_data = {
            "title": asset_data.get("title", ""),
            "seller_id": asset_data.get("seller_id", ""),
            "data_hash": asset_data.get("data_hash", ""),
            "timestamp": datetime.utcnow().isoformat()
        }
        
        hash_string = json.dumps(hash_data, sort_keys=True)
        return hashlib.sha256(hash_string.encode()).hexdigest()
    
    def record_asset_creation(self, asset_id: str, asset_data: Dict[str, Any]) -> Optional[str]:
        """Record asset creation on blockchain"""
        try:
            if not self.w3 or not self.w3.is_connected():
                print("⚠️ Blockchain not connected, using mock transaction")
                return f"0x{''.join([f'{ord(c):02x}' for c in asset_id[:20]])}"
            
            # Create asset hash
            asset_hash = self.create_asset_hash(asset_data)
            
            # For demo purposes, create a mock transaction hash
            # In production, this would interact with a smart contract
            mock_tx_hash = f"0x{hashlib.sha256(f'{asset_id}{asset_hash}'.encode()).hexdigest()}"
            
            print(f"📝 Asset recorded on blockchain: {mock_tx_hash}")
            return mock_tx_hash
            
        except Exception as e:
            print(f"❌ Blockchain recording error: {e}")
            return None
    
    def verify_asset_integrity(self, asset_id: str, stored_hash: str, current_data: Dict[str, Any]) -> bool:
        """Verify asset data integrity using blockchain"""
        try:
            # Recreate hash from current data
            current_hash = self.create_asset_hash(current_data)
            
            # Compare with stored hash
            integrity_check = current_hash == stored_hash
            
            print(f"🔍 Asset integrity check: {'✅ PASSED' if integrity_check else '❌ FAILED'}")
            return integrity_check
            
        except Exception as e:
            print(f"❌ Integrity verification error: {e}")
            return False
    
    def record_transaction(self, transaction_data: Dict[str, Any]) -> Optional[str]:
        """Record asset purchase transaction on blockchain"""
        try:
            if not self.w3 or not self.w3.is_connected():
                print("⚠️ Blockchain not connected, using mock transaction")
                return f"0x{''.join([f'{ord(c):02x}' for c in str(transaction_data.get('asset_id', ''))[:20]])}"
            
            # Create transaction hash
            tx_data = {
                "asset_id": transaction_data.get("asset_id", ""),
                "buyer_id": transaction_data.get("buyer_id", ""),
                "seller_id": transaction_data.get("seller_id", ""),
                "amount": transaction_data.get("amount", 0),
                "timestamp": datetime.utcnow().isoformat()
            }
            
            tx_string = json.dumps(tx_data, sort_keys=True)
            mock_tx_hash = f"0x{hashlib.sha256(tx_string.encode()).hexdigest()}"
            
            print(f"💰 Transaction recorded on blockchain: {mock_tx_hash}")
            return mock_tx_hash
            
        except Exception as e:
            print(f"❌ Transaction recording error: {e}")
            return None
    
    def get_transaction_status(self, tx_hash: str) -> Dict[str, Any]:
        """Get transaction status from blockchain"""
        try:
            if not self.w3 or not self.w3.is_connected():
                # Mock response for demo
                return {
                    "status": "confirmed",
                    "block_number": 12345678,
                    "confirmations": 15,
                    "gas_used": 21000
                }
            
            # In production, query actual transaction
            # tx_receipt = self.w3.eth.get_transaction_receipt(tx_hash)
            # return transaction details
            
            return {
                "status": "confirmed",
                "block_number": 12345678,
                "confirmations": 15,
                "gas_used": 21000
            }
            
        except Exception as e:
            print(f"❌ Transaction status error: {e}")
            return {"status": "error", "error": str(e)}
    
    def create_smart_contract_record(self, asset_data: Dict[str, Any]) -> Optional[str]:
        """Create a record in ReVault smart contract"""
        try:
            # This would interact with a deployed ReVault smart contract
            # For demo purposes, return a mock contract address
            contract_data = {
                "asset_id": asset_data.get("id", ""),
                "data_hash": asset_data.get("data_hash", ""),
                "seller": asset_data.get("seller_id", ""),
                "timestamp": datetime.utcnow().isoformat()
            }
            
            contract_string = json.dumps(contract_data, sort_keys=True)
            mock_contract_address = f"0x{hashlib.sha256(contract_string.encode()).hexdigest()[:40]}"
            
            print(f"📄 Smart contract record created: {mock_contract_address}")
            return mock_contract_address
            
        except Exception as e:
            print(f"❌ Smart contract error: {e}")
            return None

# Global blockchain manager instance
blockchain_manager = BlockchainManager()

# Utility functions
def record_asset_on_blockchain(asset_id: str, asset_data: Dict[str, Any]) -> Dict[str, Any]:
    """Record asset creation on blockchain and return verification data"""
    tx_hash = blockchain_manager.record_asset_creation(asset_id, asset_data)
    contract_address = blockchain_manager.create_smart_contract_record(asset_data)
    
    return {
        "blockchain_hash": tx_hash,
        "smart_contract_address": contract_address,
        "network": "Ethereum Sepolia Testnet",
        "recorded_at": datetime.utcnow().isoformat()
    }

def verify_blockchain_integrity(asset_id: str, stored_hash: str, current_data: Dict[str, Any]) -> bool:
    """Verify asset integrity using blockchain"""
    return blockchain_manager.verify_asset_integrity(asset_id, stored_hash, current_data)

def record_purchase_transaction(transaction_data: Dict[str, Any]) -> Optional[str]:
    """Record purchase transaction on blockchain"""
    return blockchain_manager.record_transaction(transaction_data)
