# ReVault – The Encrypted Resale Marketplace

A secure, user-friendly web frontend for a digital asset resale platform specializing in event tickets and gaming accounts. Built with modern web technologies and security-first principles.

## 🔐 Security Features

- **AES-256 Encryption**: All assets are encrypted before listing
- **Blockchain Verification**: Every transaction is recorded on the blockchain for transparency
- **Digital Signatures**: Cryptographic signatures ensure authenticity
- **Multi-Level Verification**: Email, phone, and KYC verification for users
- **Tamper-Proof Transaction History**: Immutable audit trail with blockchain hashes

## 🚀 Technologies Used

### Core
- **React 19** - Modern UI library
- **Vite** - Fast build tool and dev server
- **React Router DOM** - Client-side routing
- **Redux Toolkit** - State management

### Styling
- **TailwindCSS 4** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

### API & Data
- **Axios** - HTTP client for API requests
- **Redux** - Global state management

## 📁 Project Structure

```
src/
├── components/
│   ├── common/          # Reusable components (Modal, Notification, etc.)
│   └── layout/          # Layout components (Navbar, Footer)
├── features/
│   ├── auth/            # Authentication & verification
│   ├── marketplace/     # Asset listings & purchase flow
│   └── user-profile/    # User profile & settings
├── pages/               # Page components
│   └── TransactionsPage.jsx
├── store/               # Redux store & slices
│   ├── slices/
│   │   ├── authSlice.js
│   │   ├── listingsSlice.js
│   │   ├── transactionsSlice.js
│   │   └── notificationsSlice.js
│   └── index.js
├── App.jsx              # Main app component with routing
└── main.jsx             # Entry point
```

## 🎯 Key Features

### 1. **Marketplace**
- Browse encrypted digital assets
- Search and filter by category
- View detailed asset information
- See blockchain verification hashes

### 2. **User Authentication**
- Login/Register with email
- Multi-step verification process:
  - Email verification
  - Phone verification
  - KYC (Know Your Customer) verification

### 3. **Asset Listing**
- Upload digital assets for sale
- Automatic encryption before listing
- Set price and category
- Blockchain record generation

### 4. **Secure Purchase Flow**
- Step-by-step purchase process with visual indicators:
  1. Payment processing
  2. Encryption key generation
  3. Blockchain verification
  4. Secure asset transfer
  5. Transaction completion
- Real-time status updates

### 5. **Transaction History**
- Complete audit trail of all purchases
- Blockchain transaction hashes
- Decryption keys (reveal/hide)
- Links to blockchain explorer

### 6. **User Profile**
- Verification status display
- Purchase statistics
- Seller ratings
- Recent transaction history
- Security settings

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🎨 Design Principles

- **Dark Theme**: Professional cybersecurity aesthetic with cyan accents
- **Responsive**: Mobile-first design that works on all screen sizes
- **Accessibility**: Semantic HTML and keyboard navigation support
- **Visual Feedback**: Loading states, animations, and notifications
- **Security Indicators**: Visual cues for encryption, verification, and blockchain status

## 🔒 Security Mock Implementation

This is a frontend demonstration. In production, the following would be implemented on the backend:

- **Encryption**: Real AES-256 encryption of digital assets
- **Blockchain**: Integration with Ethereum or similar blockchain
- **Payment Processing**: Secure payment gateway integration
- **KYC Verification**: Third-party identity verification service
- **Digital Signatures**: RSA or ECDSA signature generation and verification

## 📱 Pages & Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | MarketplacePage | Browse all encrypted assets |
| `/auth` | AuthPage | Login/Register with verification |
| `/sell` | SellPage | List new assets for sale |
| `/profile` | ProfilePage | User profile and settings |
| `/transactions` | TransactionsPage | Transaction history with blockchain records |

## 🎭 Mock Data

The application uses mock data for demonstration purposes:
- Sample asset listings with encryption hashes
- Mock blockchain transaction records
- Simulated verification processes
- Demo user accounts

## 🚧 Future Enhancements

- Real blockchain integration (Ethereum, Polygon)
- Backend API integration
- Real-time notifications via WebSockets
- Advanced search and filtering
- Escrow service for secure transactions
- Dispute resolution system
- Multi-currency support
- Mobile app version

## 📄 License

This project is for demonstration purposes.

## 👥 Contributing

This is a demonstration project. For production use, implement proper backend services, real encryption, and blockchain integration.

---

**Built with ❤️ for secure digital asset trading**
