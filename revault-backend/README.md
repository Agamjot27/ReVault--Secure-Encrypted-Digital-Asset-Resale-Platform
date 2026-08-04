# ReVault Backend - Secure Digital Asset Marketplace

## 🔐 Security Features

- **AES-256-GCM Encryption**: Military-grade encryption for sensitive asset data
- **RSA-2048 Key Exchange**: Secure key sharing between sellers and buyers
- **SHA-256 Hashing**: Data integrity verification
- **Digital Signatures**: RSA-PSS signatures for authenticity
- **Blockchain Integration**: Ethereum/Polygon support for immutable records

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- MongoDB (local or cloud)
- Node.js (for frontend)

### Installation

1. **Clone and setup backend:**
```bash
cd revault-backend
pip install -r requirements.txt
```

2. **Environment setup:**
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. **Start MongoDB:**
```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas cloud connection
```

4. **Setup database:**
```bash
python setup.py
```

5. **Start the server:**
```bash
python main.py
# Server runs on http://localhost:8000
```

## 🎯 Demo Credentials

### Admin Access (for judges)
- **Username**: `admin`
- **Password**: `secure_admin_password_2024`
- **Features**: View encrypted data, manage assets, approve listings

### Demo User
- **Username**: `demo_user`
- **Password**: `demo123`
- **Features**: List assets, purchase assets

## 📋 Demo Flow for Judges

1. **Start Backend Server**:
   ```bash
   cd revault-backend
   python main.py
   ```

2. **Access Admin Panel**:
   - POST `/api/admin/login` with admin credentials
   - GET `/api/admin/dashboard` to see statistics
   - GET `/api/admin/assets` to view all assets with encrypted data

3. **List Asset as User**:
   - Register/login as demo_user
   - POST `/api/assets/create` with sensitive credentials
   - Data gets encrypted with AES-256 and stored securely

4. **View Encrypted Data as Admin**:
   - GET `/api/admin/assets/{asset_id}/decrypt`
   - See the original credentials decrypted
   - Verify data integrity and signature

5. **Purchase Flow**:
   - POST `/api/assets/{asset_id}/purchase`
   - Buyer receives decrypted credentials
   - Asset marked as sold

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/admin/login` - Admin login
- `GET /api/auth/me` - Get current user

### Assets
- `POST /api/assets/create` - Create encrypted asset
- `GET /api/assets/` - List public assets
- `GET /api/assets/{id}` - Get asset details
- `POST /api/assets/{id}/purchase` - Purchase and decrypt
- `GET /api/assets/my/listings` - User's assets

### Admin (Encrypted Data Access)
- `GET /api/admin/assets` - All assets with encryption info
- `GET /api/admin/assets/{id}/decrypt` - Decrypt asset data
- `PUT /api/admin/assets/{id}/approve` - Approve asset
- `PUT /api/admin/assets/{id}/reject` - Reject asset
- `GET /api/admin/dashboard` - Admin statistics
- `GET /api/admin/demo/credentials` - Demo credentials

## 🔐 Encryption Process

1. **Asset Creation**:
   - User submits sensitive data (username, password, etc.)
   - Generate random AES-256 key
   - Encrypt data with AES-256-GCM
   - Encrypt AES key with RSA-2048 public key
   - Create SHA-256 hash for integrity
   - Generate RSA-PSS digital signature
   - Store encrypted data in MongoDB

2. **Admin Viewing**:
   - Admin can decrypt using RSA private key
   - Verify data integrity with SHA-256 hash
   - Verify authenticity with digital signature

3. **Purchase Flow**:
   - Buyer purchases asset
   - System decrypts data using RSA private key
   - Provides decrypted credentials to buyer
   - Marks asset as sold

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Frontend │    │  FastAPI Backend │    │    MongoDB      │
│                 │    │                 │    │                 │
│ - List Assets   │◄──►│ - Encryption    │◄──►│ - Encrypted Data│
│ - Purchase      │    │ - Authentication│    │ - User Data     │
│ - Admin Panel   │    │ - Admin Routes  │    │ - Transactions  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                              │
                              ▼
                       ┌─────────────────┐
                       │   Blockchain    │
                       │  (Ethereum)     │
                       │ - Verification  │
                       │ - Immutable Log │
                       └─────────────────┘
```

## 📊 Database Schema

### Users Collection
```javascript
{
  "_id": ObjectId,
  "username": "string",
  "email": "string",
  "password_hash": "string",
  "role": "user|admin",
  "verification_level": 0-3,
  "created_at": ISODate
}
```

### Assets Collection
```javascript
{
  "_id": ObjectId,
  "title": "string",
  "category": "tickets|gaming|digital",
  "price": 99.99,
  "seller_id": "string",
  
  // Encrypted sensitive data
  "encrypted_data": {
    "ciphertext": "base64_encrypted_data",
    "iv": "base64_initialization_vector",
    "tag": "base64_authentication_tag"
  },
  "encrypted_key": "base64_rsa_encrypted_aes_key",
  "data_hash": "sha256_hash",
  "signature": "base64_digital_signature",
  
  "status": "pending|active|sold",
  "created_at": ISODate
}
```

## 🛡️ Security Considerations

1. **Key Management**: RSA keys stored securely on server
2. **Access Control**: Role-based permissions (user/admin)
3. **Data Integrity**: SHA-256 hashing prevents tampering
4. **Authentication**: JWT tokens with expiration
5. **Audit Trail**: All actions logged with timestamps
6. **Blockchain**: Immutable record of all transactions

## 🧪 Testing

```bash
# Run tests
pytest

# Test encryption
python -c "from app.core.security import encryption_manager; print('Encryption test:', encryption_manager.create_sha256_hash('test'))"
```

## 📝 Environment Variables

```bash
# Database
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=revault_db

# Security
SECRET_KEY=your-jwt-secret-key
AES_SECRET_KEY=your-32-byte-aes-key

# Admin
ADMIN_USERNAME=admin
ADMIN_PASSWORD=secure_admin_password_2024

# Blockchain
ETHEREUM_RPC_URL=https://sepolia.infura.io/v3/your-key
```

## 🚀 Production Deployment

1. Use environment variables for all secrets
2. Enable HTTPS/TLS encryption
3. Use MongoDB Atlas or secure MongoDB instance
4. Implement rate limiting
5. Add monitoring and logging
6. Use proper key management service
7. Enable blockchain integration

## 📞 Support

For demo purposes, all credentials and keys are included. In production:
- Generate new RSA key pairs
- Use secure random AES keys
- Implement proper key rotation
- Add hardware security modules (HSM)
- Enable comprehensive audit logging
