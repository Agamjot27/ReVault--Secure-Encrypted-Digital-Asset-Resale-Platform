# ReVault - Component Hierarchy

## 🌳 Application Tree Structure

```
App (Redux Provider + Router)
│
├── Navbar (Persistent)
│   ├── Logo + Shield Icon
│   ├── Navigation Links
│   │   ├── Marketplace (/)
│   │   ├── Sell Asset (/sell) [Auth Required]
│   │   ├── Transactions (/transactions) [Auth Required]
│   │   └── Profile (/profile) [Auth Required]
│   └── Login/Logout Button
│
├── Notification (Global Toast System)
│   └── Toast Notifications (Auto-dismiss)
│
├── Routes
│   │
│   ├── Route: / (Marketplace)
│   │   └── MarketplacePage
│   │       ├── Search Bar
│   │       ├── Category Filter
│   │       ├── Asset Grid
│   │       │   └── ListingCard (Multiple)
│   │       │       ├── Asset Image
│   │       │       ├── Encrypted Badge
│   │       │       ├── Title & Description
│   │       │       ├── Price
│   │       │       ├── Seller Rating
│   │       │       ├── Verification Badge
│   │       │       └── View Details Button
│   │       │
│   │       └── ListingDetailModal (Conditional)
│   │           ├── Asset Image
│   │           ├── Security Info Panel
│   │           │   ├── Encryption Type
│   │           │   ├── Verification Hash
│   │           │   └── Blockchain Link
│   │           ├── Seller Info Panel
│   │           │   ├── Name
│   │           │   ├── Rating
│   │           │   └── Verification Level
│   │           ├── Purchase Button
│   │           │
│   │           └── PurchaseFlow (Conditional)
│   │               ├── Step Indicators (5 steps)
│   │               ├── Payment Form
│   │               │   ├── Card Number
│   │               │   ├── Expiry Date
│   │               │   └── CVV
│   │               ├── Encryption Animation
│   │               ├── Blockchain Verification
│   │               ├── Transfer Animation
│   │               └── Completion Screen
│   │
│   ├── Route: /auth (Authentication)
│   │   └── AuthPage
│   │       ├── Login/Register Toggle
│   │       ├── Login Form
│   │       │   ├── Email Input
│   │       │   └── Password Input
│   │       ├── Register Form
│   │       │   ├── Name Input
│   │       │   ├── Email Input
│   │       │   ├── Phone Input
│   │       │   └── Password Input
│   │       └── Verification Flow (Conditional)
│   │           ├── Email Verification Step
│   │           ├── Phone Verification Step
│   │           └── KYC Verification Step
│   │
│   ├── Route: /sell (Asset Listing)
│   │   └── SellPage
│   │       ├── Auth Check
│   │       ├── Upload Form
│   │       │   ├── Title Input
│   │       │   ├── Description Textarea
│   │       │   ├── Category Select
│   │       │   ├── Price Input
│   │       │   └── Image Upload
│   │       │       └── Image Preview
│   │       ├── Security Features Panel
│   │       │   ├── AES-256 Info
│   │       │   ├── Blockchain Info
│   │       │   └── Digital Signature Info
│   │       └── Submit Button (with loading state)
│   │
│   ├── Route: /transactions (Transaction History)
│   │   └── TransactionsPage
│   │       ├── Page Header
│   │       ├── Transaction List
│   │       │   └── Transaction Card (Multiple)
│   │       │       ├── Asset Title
│   │       │       ├── Seller Name
│   │       │       ├── Date/Time
│   │       │       ├── Amount
│   │       │       ├── Status Badge
│   │       │       ├── Transaction Hash Panel
│   │       │       │   └── Etherscan Link
│   │       │       ├── Blockchain Record Panel
│   │       │       │   └── Etherscan Link
│   │       │       └── Decryption Key Panel
│   │       │           ├── Reveal/Hide Toggle
│   │       │           └── Copy Button
│   │       └── Empty State (Conditional)
│   │
│   └── Route: /profile (User Profile)
│       └── ProfilePage
│           ├── Auth Check
│           ├── Profile Card (Left Column)
│           │   ├── Avatar
│           │   ├── Name & Email
│           │   ├── Verification Status
│           │   │   ├── Email Verified
│           │   │   ├── Phone Verified
│           │   │   └── KYC Verified
│           │   └── Seller Rating Display
│           │
│           └── Activity Panel (Right Column)
│               ├── Statistics Cards
│               │   ├── Total Purchases
│               │   ├── Total Spent
│               │   └── Seller Rating
│               ├── Recent Transactions
│               │   └── Transaction Card (Multiple)
│               │       ├── Asset Title
│               │       ├── Date
│               │       ├── Amount
│               │       └── Status
│               └── Account Security
│                   ├── 2FA Option
│                   └── Password Change
│
└── Footer (Persistent)
    ├── Security Features
    │   ├── End-to-End Encryption
    │   ├── Blockchain Verified
    │   └── Verified Sellers
    └── Copyright Info
```

## 🧩 Reusable Components

### Common Components
```
components/common/
│
├── Modal
│   ├── Props: isOpen, onClose, title, children, size
│   ├── Features: Backdrop, Close button, Scrollable content
│   └── Sizes: sm, md, lg, xl
│
├── Notification
│   ├── Redux Connected
│   ├── Types: success, error, warning, info
│   ├── Features: Auto-dismiss, Manual close, Stacking
│   └── Animations: Slide-in, Fade-out
│
├── Button
│   ├── Props: variant, size, disabled, onClick
│   └── Variants: primary, secondary, outline
│
└── Card
    ├── Props: children, className
    └── Features: Shadow, Border, Padding
```

### Layout Components
```
components/layout/
│
├── Navbar
│   ├── Redux Connected (auth state)
│   ├── Router Connected (active route)
│   ├── Features: Sticky, Responsive, Auth-aware
│   └── Icons: Shield, Home, Upload, User, History, LogIn/Out
│
└── Footer
    ├── Static Content
    ├── Features: Security highlights, Copyright
    └── Icons: Shield, Lock, Award
```

## 📦 Redux Store Structure

```
Redux Store
│
├── auth
│   ├── user (object)
│   ├── isAuthenticated (boolean)
│   ├── isVerified (boolean)
│   ├── verificationLevel (0-3)
│   ├── loading (boolean)
│   └── error (string|null)
│
├── listings
│   ├── listings (array)
│   ├── selectedListing (object|null)
│   ├── loading (boolean)
│   ├── error (string|null)
│   └── filters
│       ├── category (string)
│       ├── priceRange (array)
│       └── sortBy (string)
│
├── transactions
│   ├── transactions (array)
│   ├── pendingTransaction (object|null)
│   ├── loading (boolean)
│   └── error (string|null)
│
└── notifications
    └── notifications (array)
        └── notification
            ├── id (number)
            ├── type (string)
            ├── message (string)
            ├── description (string)
            └── timestamp (string)
```

## 🔄 Data Flow Examples

### Purchase Flow
```
User clicks "Purchase"
    ↓
ListingDetailModal shows PurchaseFlow
    ↓
User enters payment info
    ↓
Form submission
    ↓
Dispatch: startTransaction(listing)
    ↓
Simulate payment processing (step 1)
    ↓
Simulate encryption (step 2)
    ↓
Simulate blockchain verification (step 3)
    ↓
Simulate transfer (step 4)
    ↓
Dispatch: completeTransaction(data)
    ↓
Dispatch: addNotification(success)
    ↓
Navigate to /transactions
    ↓
TransactionsPage displays new transaction
```

### Asset Listing Flow
```
User navigates to /sell
    ↓
SellPage checks authentication
    ↓
User fills form
    ↓
Form submission
    ↓
Simulate encryption & blockchain
    ↓
Dispatch: addListing(newListing)
    ↓
Dispatch: addNotification(success)
    ↓
Navigate to /
    ↓
MarketplacePage shows new listing
```

### Authentication Flow
```
User navigates to /auth
    ↓
AuthPage renders login form
    ↓
User switches to register
    ↓
User fills registration form
    ↓
Form submission
    ↓
Show verification steps (1-3)
    ↓
User completes each step
    ↓
Dispatch: registerSuccess(user)
    ↓
Dispatch: addNotification(success)
    ↓
Navigate to /
    ↓
Navbar updates with auth state
```

## 🎨 Styling Patterns

### Color Scheme
```
Background: gray-900
Cards: gray-800
Borders: gray-700
Inputs: gray-700
Text: white/gray-100
Accent: cyan-400/cyan-600
Success: green-400
Error: red-400
Warning: yellow-400
Info: blue-400
```

### Component Patterns
```
Card Pattern:
- bg-gray-800
- rounded-lg
- shadow-xl
- border border-gray-700
- p-6

Button Pattern:
- bg-cyan-600
- text-white
- px-4 py-2
- rounded-lg
- hover:bg-cyan-700
- transition-colors

Input Pattern:
- bg-gray-700
- border border-gray-600
- rounded-lg
- text-white
- focus:border-cyan-500
```

## 📱 Responsive Breakpoints

```
Mobile:     < 640px  (1 column)
Tablet:     640px+   (2 columns)
Desktop:    1024px+  (3-4 columns)
Large:      1280px+  (4 columns)
```

## 🔗 Component Dependencies

```
App
├── Requires: Redux Provider, Router
├── Imports: All page components, Layout, Notification
└── Provides: Global state, Routing context

MarketplacePage
├── Requires: Redux (listings state)
├── Imports: ListingCard, ListingDetailModal
└── Manages: Search, Filter, Modal state

PurchaseFlow
├── Requires: Redux (transactions, notifications)
├── Imports: Modal
└── Manages: Multi-step form state

AuthPage
├── Requires: Redux (auth state), Router (navigation)
├── Imports: Lucide icons
└── Manages: Form state, Verification steps

TransactionsPage
├── Requires: Redux (transactions state)
├── Imports: Lucide icons
└── Manages: Key reveal state

ProfilePage
├── Requires: Redux (auth, transactions state), Router
├── Imports: Lucide icons
└── Displays: User data, Stats, Recent transactions

SellPage
├── Requires: Redux (auth, listings, notifications), Router
├── Imports: Lucide icons
└── Manages: Form state, Image preview
```

---

This hierarchy shows the complete component structure and data flow of the ReVault application.
