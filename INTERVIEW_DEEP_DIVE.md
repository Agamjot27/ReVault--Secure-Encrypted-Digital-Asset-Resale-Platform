# ReVault — Interview Deep Dive

Use this document to defend your project in technical interviews. It’s structured so you can answer “why” and “how” at every layer.

---

## 1. PROJECT DESCRIPTION

**ReVault** is a **secure digital asset marketplace** where users list and buy digital assets (gaming accounts, event tickets, software licenses, digital content, NFTs). Sensitive data (usernames, passwords, emails) is protected with **military-grade encryption** before storage. Only authorized parties (buyer after purchase, or admin for moderation) can decrypt it. The system uses **AES-256-GCM**, **RSA-2048** key encapsulation, **SHA-256** integrity hashing, **RSA-PSS** digital signatures, and optional **blockchain** recording for audit and verification.

---

## 2. TECH STACK

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | React 19, Vite 7 | SPA with fast dev/build |
| **Styling** | Tailwind CSS | Utility-first, responsive UI |
| **State** | Redux Toolkit | Auth, listings, transactions, notifications |
| **Routing** | React Router v7 | Client-side routes |
| **Effects** | GSAP, @react-three/fiber, OGL | Shuffle text, Orb, 3D-style effects |
| **Icons** | Lucide React | Consistent icon set |
| **Backend** | FastAPI, Uvicorn | Async REST API |
| **Database** | MongoDB | Document store for users, assets, transactions |
| **ODM** | Beanie | Async ODM for MongoDB with Pydantic models |
| **Encryption** | cryptography (Python) | AES-256-GCM, RSA-OAEP, SHA-256, RSA-PSS |
| **Auth** | python-jose (JWT), passlib (bcrypt) | Tokens and password hashing |
| **Blockchain** | Web3.py, eth-account | Ethereum/Sepolia integration (mock or real) |
| **Config** | pydantic-settings, python-dotenv | Typed settings and env vars |

---

## 3. PROBLEM UNDERSTANDING

### What exact real-world problem does this solve?

- **Marketplaces for digital goods** (accounts, tickets, licenses) require **credential handoff** (username/password, etc.). Storing or transmitting these in plaintext is a major risk (breaches, insider access, logs).
- **Trust**: Buyers need assurance that data wasn’t tampered with and that the seller is the source. Sellers need assurance that only the buyer gets the credentials after payment.
- **Compliance and audit**: Regulators and operators need a verifiable record of listings and sales without exposing plaintext credentials to the platform by default.

ReVault addresses: **confidentiality** (encryption), **integrity** (hashing + signatures), **authenticity** (signatures), **non-repudiation** (blockchain-style records), and **controlled access** (admin approval, purchase-gated decryption).

### Why is this non-trivial?

- **Cryptography**: Correct use of AES-GCM (IV uniqueness, tag verification), RSA key sizes and padding (OAEP), and signature schemes (PSS) is easy to get wrong; mistakes lead to broken security.
- **Key lifecycle**: Per-asset AES keys, encrypting those with RSA so only the server (or in a future design, the buyer’s key) can decrypt, and never logging or persisting plaintext credentials.
- **Data flow**: Sensitive fields must be encrypted **before** writing to DB; only metadata and ciphertext stored. Decryption only on authorized paths (purchase, admin decrypt).
- **UX vs security**: Users must understand that data is encrypted and who can decrypt it, without needing to understand the algorithms.

### Who are the end users?

- **Sellers**: List digital assets and submit credentials; want security and a simple flow.
- **Buyers**: Browse, filter, purchase; expect to receive decrypted credentials only after a successful purchase.
- **Admins**: Approve/reject listings, view decrypted data for moderation/support, view dashboard stats.

---

## 4. HIGH-LEVEL SYSTEM DESIGN

### Overall architecture and data flow

```
[React SPA] ←→ [FastAPI] ←→ [MongoDB]
     │              │
     │              ├→ [EncryptionManager] (AES/RSA/SHA256/signatures)
     │              └→ [BlockchainManager] (Web3 / mock)
```

- **Frontend**: React SPA (Vite). Auth state and listings in Redux; pages call backend REST API (e.g. `fetch('http://localhost:8000/api/...')` with `Authorization: Bearer <token>`).
- **Backend**: FastAPI app with lifespan (DB init on startup). Routers: `auth`, `assets` (listings), `admin`. Middleware: CORS for dev origins.
- **Encryption**: All credential encryption/decryption happens in the backend. Frontend sends plaintext credentials over HTTPS to `/api/listings`; backend encrypts and stores only ciphertext + metadata.
- **Blockchain**: Optional. On asset create and on purchase, backend can record hashes/transactions (real RPC or mock). Used for audit/verification, not for primary storage.

### Why this architecture?

- **Backend does crypto**: Keeps key material and algorithms server-side; avoids exposing keys or implementation details to the client; easier to audit and update.
- **MongoDB**: Flexible schema for assets (encrypted payloads, metadata, optional blockchain fields); good fit for document-shaped listings and future schema evolution.
- **FastAPI**: Async, automatic OpenAPI docs, Pydantic validation, dependency injection for auth (e.g. `get_current_user`, `get_admin_user`).
- **React + Redux**: Clear separation of UI and global state; auth and listings shared across pages.

### Alternatives considered and why rejected

- **Client-side-only encryption**: Would require key management in the browser and sharing keys with buyers in a secure way; more complex and error-prone than server-side encryption with strict access control.
- **SQL DB instead of MongoDB**: Possible, but JSON-like encrypted payloads and varying metadata fit documents well; Beanie gives typed models and async.
- **Pure blockchain storage**: Too expensive and slow for all data; blockchain used only for hashes/audit, not full payloads.

---

## 5. TECH STACK JUSTIFICATION

- **FastAPI**: Async I/O, automatic request/response validation, OpenAPI at `/docs`, dependency injection for `get_current_user` / `get_admin_user`. Beats Flask for structured APIs and performance.
- **MongoDB + Beanie**: Schema flexibility for assets (encrypted_data, encrypted_key, hashes, signatures). Beanie adds Pydantic models and async; indexes on `seller_id`, `category`, `status`, `created_at` for listing queries.
- **cryptography (Python)**: Industry-standard AES-256-GCM, RSA with OAEP, SHA-256, RSA-PSS. Prefer over ad-hoc or low-level crypto.
- **JWT (python-jose)**: Stateless auth; token carries `sub` (username) and optional `role`; validated per request via `HTTPBearer`. Short-lived tokens (e.g. 30 min) limit exposure.
- **bcrypt (passlib)**: Password hashing with salt and cost factor; avoids plaintext or weak hashes.
- **React 19 + Vite 7**: Modern React with fast HMR and builds; Vite for ESM and simple config.
- **Redux Toolkit**: Centralized auth and listings state; predictable updates and easy to extend (e.g. transactions, notifications).
- **Tailwind**: Rapid UI with consistent spacing/colors; no separate CSS files for many components.
- **Web3.py**: Abstraction over Ethereum RPC; used for optional on-chain or mock recording of asset/transaction hashes.

**Trade-offs**: Server-side RSA private key is a single point of trust (mitigated by access control and optional HSM in production). JWT revocation requires either short expiry or a blocklist. MongoDB is eventually consistent; for strict transactional semantics you’d add application-level checks or a different store for critical paths.

---

## 6. DETAILED IMPLEMENTATION

### Core modules and responsibilities

| Module | Responsibility |
|-------|----------------|
| **app/core/security.py** | `EncryptionManager`: AES key gen, AES-GCM encrypt/decrypt, RSA encrypt/decrypt (OAEP), SHA-256 hash, RSA-PSS sign/verify. `encrypt_asset_data` / `decrypt_asset_data` orchestrate the full pipeline. Also password hashing and JWT create/verify. |
| **app/core/config.py** | Pydantic `Settings`: DB URL, JWT secret/algorithm, RSA key paths, admin credentials, upload dir, optional Ethereum RPC. |
| **app/models/user.py** | Beanie `User` (username, email, password_hash, role, status, verification fields, optional RSA keys). Pydantic: `UserCreate`, `UserLogin`, `UserResponse`. |
| **app/models/asset.py** | Beanie `Asset` (title, description, category, price, seller_id, encrypted_data, encrypted_key, data_hash, signature, status, blockchain fields). Enums: `AssetCategory`, `AssetStatus`, `DeliveryMethod`. Pydantic: `AssetCreate`, `AssetResponse`, `AssetDecrypted`, `PurchaseRequest`. |
| **app/routes/auth.py** | Register (duplicate username/email check, hash password, optional user RSA keys), login (verify password, issue JWT), `get_current_user` (Bearer token → User), `get_admin_user` (role check), admin-login (demo admin). |
| **app/routes/assets.py** | Create listing (encrypt payload, save asset, optional blockchain record), list/filter, get by id (increment views), my listings, update (owner only), purchase (decrypt for buyer, set status sold, record transaction, return `AssetDecrypted`), screenshot upload. |
| **app/routes/admin.py** | List assets with encrypted blobs, decrypt asset by id, approve/reject, list users, dashboard stats, demo credentials, integrity check. All depend on `get_admin_user`. |
| **app/blockchain/web3_integration.py** | `BlockchainManager`: connect to RPC, create asset/transaction hashes, record (or mock) asset creation and purchases, return tx hash / contract address. |
| **app/database/connection.py** | Motor client, Beanie init with User/Asset/AssetTransaction, index creation. |

### Important algorithms / logic

**Encryption pipeline (create listing):**

1. Generate 32-byte random AES key (`secrets.token_bytes(32)`).
2. Build JSON of sensitive fields (username, password, email, additional_info, timestamp).
3. Encrypt JSON with AES-256-GCM (12-byte random IV, get tag); output ciphertext, IV, tag (all base64).
4. Encrypt the AES key with server’s RSA public key (OAEP with SHA-256).
5. Compute SHA-256 hash of the plaintext JSON (integrity).
6. Sign the plaintext JSON with server’s RSA private key (RSA-PSS, SHA-256).
7. Store in DB: `encrypted_data`, `encrypted_key`, `data_hash`, `signature`, plus metadata.

**Decryption pipeline (purchase or admin decrypt):**

1. Decrypt `encrypted_key` with server’s RSA private key → AES key.
2. Decrypt `encrypted_data` with AES-GCM (ciphertext, IV, tag) → plaintext JSON.
3. Recompute SHA-256 of plaintext; compare to stored `data_hash` → reject if mismatch.
4. Verify RSA-PSS signature over plaintext; reject if invalid.
5. Return parsed JSON (credentials) to the caller.

**Auth:** Login returns JWT with `sub=username`. Protected routes use `Depends(get_current_user)` which validates Bearer token and loads User from DB (or returns mock admin). Admin routes use `Depends(get_admin_user)` (role check).

### Database schema (conceptual)

**users:** `_id`, `username` (unique), `email` (unique), `password_hash`, `role`, `status`, `first_name`, `last_name`, verification fields, `rsa_public_key` / `rsa_private_key` (demo), `created_at`, `updated_at`, etc.

**assets:** `_id`, `title`, `description`, `category`, `price`, `seller_id`, `encrypted_data` (ciphertext, iv, tag), `encrypted_key`, `data_hash`, `signature`, `encryption_timestamp`, `status`, `verified`, `blockchain_hash`, `smart_contract_address`, `views`, `favorites`, timestamps, etc.

**asset_transactions:** `_id`, `asset_id`, `buyer_id`, `seller_id`, `amount`, `buyer_encrypted_key`, `status`, `transaction_hash`, `created_at`, `completed_at`. (Used for audit; purchase flow in the code may update asset status and user stats directly.)

Indexes: `username`, `email` on users; `seller_id`, `category`, `status`, `created_at` on assets; `asset_id`, `buyer_id`, `seller_id`, `created_at` on transactions. Rationale: fast lookup by user, filtering listings by category/status, and recent-first or paginated listing.

### API design (main endpoints)

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/api/auth/register` | No | Register; returns user (no token in doc, frontend may use login after). |
| POST | `/api/auth/login` | No | Login; returns `access_token`, `user`. |
| POST | `/api/auth/admin-login` | No | Admin demo login (e.g. admin@revault-demo.local / admin123). |
| GET | `/api/me` | Bearer | Current user profile. |
| POST | `/api/listings` | Bearer | Create listing (body: AssetCreate); returns AssetResponse. |
| GET | `/api/listings` | No | List assets (query: category, status, limit, skip). |
| GET | `/api/{asset_id}` | No | Asset details (metadata only); increments views. |
| GET | `/api/my/listings` | Bearer | Current user’s listings. |
| PUT | `/api/{asset_id}` | Bearer | Update listing (owner only). |
| POST | `/api/purchase` | Bearer | Body: `PurchaseRequest` (asset_id); returns AssetDecrypted (credentials). |
| GET | `/api/admin/listings` | Admin | All assets with encrypted blobs. |
| GET | `/api/assets/{id}/decrypt` | Admin | Decrypted credentials + integrity/signature info. |
| PUT | `/api/assets/{id}/approve` | Admin | Set status active, verified. |
| PUT | `/api/assets/{id}/reject` | Admin | Set status rejected, admin_notes. |
| GET | `/api/dashboard` | Admin | Counts (assets, pending, active, sold, users), recent assets, encryption status. |
| GET | `/api/health` | No | Health check. |

Request/response: JSON. Errors: HTTP 4xx/5xx with `detail` message. Auth: `Authorization: Bearer <jwt>`.

### State management and data flow (frontend)

- **authSlice**: `user`, `isAuthenticated`, `loading`, `error`; actions: login/register start-success-failure, logout, updateVerification. Token often stored in `localStorage` and sent in API calls.
- **listingsSlice**: `listings`, `selectedListing`, `filters` (category, priceRange, sortBy), loading/error; actions: fetchListings*, setSelectedListing, addListing, updateFilters.
- **transactionsSlice**: Tracks in-progress and completed transactions (e.g. for PurchaseFlow).
- **notificationsSlice**: Global notifications (e.g. success/error toasts).

Flow: User logs in → token stored → List Asset page sends POST `/api/listings` with Bearer token; backend encrypts and saves. Marketplace fetches GET `/api/listings`; purchase can call POST `/api/purchase` (backend returns decrypted credentials). Admin uses admin-login then calls admin endpoints with same Bearer mechanism.

---

## 7. EDGE CASES & FAILURE HANDLING

- **Duplicate username/email**: Register checks `User.find_one` by username and email; returns 400 with message.
- **Invalid or expired JWT**: `verify_token` returns None → 401 Unauthorized with WWW-Authenticate Bearer.
- **Wrong password**: Login returns 401 “Incorrect username or password” (no user enumeration).
- **Asset not found**: Get/update/purchase/decrypt return 404.
- **Purchase own asset**: 400 “Cannot purchase your own asset”.
- **Purchase non-active asset**: 400 “Asset is not available for purchase”.
- **Update/upload not owner**: 403 “Not authorized”.
- **Admin route with non-admin token**: 403 “Admin access required”.
- **Decryption integrity failure**: If `data_hash` or signature verification fails, `decrypt_asset_data` raises ValueError → 500 with message (or caught and returned as 400/409 depending on how you expose it).
- **Missing/invalid request body**: Pydantic validation returns 422 with validation details.
- **DB down**: Motor/Beanie calls can raise; unhandled → 500. Health check can ping DB to detect.
- **Blockchain unreachable**: `web3_integration` uses mock hashes when not connected; asset creation still succeeds.
- **File upload**: Max size from config; unique filename (UUID) to avoid overwrites; only owner can upload for an asset.
- **Bcrypt**: Password truncated to 72 bytes for compatibility.

---

## 8. PERFORMANCE & SCALABILITY

- **Time complexity**: Listing creation is O(1) crypto + one insert + optional blockchain call. Listing query: O(log n) with indexes for category/status + skip/limit. Purchase: one get, one decrypt, one update, one transaction record.
- **Space**: Ciphertext ~same size as plaintext + GCM tag; RSA ciphertext fixed size. Indexes add some disk.
- **Bottlenecks**: Single server holds RSA private key and does all decryption; DB and crypto are the main cost. Many concurrent listings/purchases will stress DB and CPU (crypto).
- **10x / 100x**: (1) Horizontal scaling: stateless API servers behind a load balancer; shared MongoDB; RSA private key in HSM or secret manager. (2) Read replicas for listing queries. (3) Cache public listing metadata (e.g. Redis) with invalidation on create/update. (4) Async task queue for blockchain writes so response time doesn’t depend on RPC. (5) Rate limiting and request validation to protect backend and DB.

---

## 9. SECURITY & BEST PRACTICES

- **Authentication**: Passwords hashed with bcrypt; JWT for session; admin routes gated by role. Demo admin credentials in env/config (change in production).
- **Authorization**: Owner-only update/upload; only buyer gets decrypted data on purchase; only admin gets decrypt and approve/reject.
- **Data validation**: Pydantic on all request bodies and responses; type-safe and prevents injection. File type/size checks on uploads.
- **Encryption**: AES-256-GCM (authenticated); unique IV per encryption; RSA OAEP; SHA-256 for integrity; RSA-PSS for signatures. No custom crypto.
- **Secrets**: JWT secret, DB URL, RSA keys, admin password from env; not hardcoded. RSA keys in files (or HSM in prod).
- **HTTPS**: Assumed in production for all traffic (including credentials in POST body).
- **CORS**: Restricted to known frontend origins in code.
- **Sensitive data**: Never logged in plaintext; only encrypted payloads and metadata in DB. Admin decrypt is auditable (who/when).
- **Vulnerabilities**: SQL/NoSQL injection mitigated by Beanie/Pydantic and parameterized queries. XSS mitigated by React escaping and CSP in production. CSRF less critical for API-only with Bearer token (no cookie-based session). Rate limiting and input limits recommended for production.

---

## 10. TESTING & DEBUGGING

- **How it was tested**: Manual flows (register, login, list asset, admin decrypt, purchase); backend script `test_encryption_pipeline.py`; demo scripts and judge walkthrough.
- **Tests to add**: (1) Unit: `EncryptionManager` (encrypt then decrypt, hash/signature verify, wrong key/hash/signature fails). (2) Unit: auth (register duplicate, login wrong password, JWT invalid/expired). (3) Integration: POST listing → GET listing (no plaintext in response); purchase → response has decrypted fields. (4) API: pytest + TestClient for each route with and without auth/admin. (5) E2E: Playwright/Cypress for critical user journeys.
- **Debugging**: FastAPI `/docs` for request/response; logs in backend (e.g. blockchain mock messages); frontend network tab and Redux DevTools; Beanie/MongoDB queries for DB state.

---

## 11. IMPROVEMENTS & EXTENSIONS

- **Key management**: Move RSA private key to HSM or KMS; per-tenant or per-user keys for multi-tenancy.
- **Buyer-specific keys**: Encrypt AES key with buyer’s public key on purchase (model already has `buyer_encrypted_key`); remove server’s ability to decrypt after sale for stronger privacy.
- **Rate limiting**: Per-IP and per-user limits on login, listing creation, purchase.
- **Audit log**: Immutable log of who decrypted which asset and when (admin or purchase).
- **Refactor**: Centralize API base URL and auth header in a small client (e.g. axios instance or fetch wrapper) instead of raw fetch in each component; use `useListings`/`useAuth` to call API and dispatch to Redux.
- **Purchase flow**: Replace frontend-only “simulated” steps with real POST `/api/purchase` and display returned decrypted credentials in a secure way (e.g. one-time view, copy, then clear).
- **Payments**: Integrate Stripe/PayPal for real payment before revealing credentials; escrow or smart contract for crypto.
- **2FA**: Optional TOTP for admin and/or high-value users.
- **Frontend**: Replace placeholder `revault-api.js` and hooks with real API calls and error handling.

---

## 12. INTERVIEW Q&A (15–20 QUESTIONS)

1. **What problem does ReVault solve?**  
   A secure marketplace for digital assets where credentials (username/password, etc.) are encrypted before storage so only authorized parties (buyer after purchase, admin for moderation) can ever see them. It addresses confidentiality, integrity, authenticity, and auditability.

2. **Why AES-256-GCM and not AES-CBC?**  
   GCM is authenticated encryption (AEAD): it both encrypts and produces a tag so any tampering is detected. CBC alone doesn’t; you’d need HMAC separately and risk misuse (e.g. MAC-then-encrypt). GCM is also fast with hardware support.

3. **Why RSA for the key and not just AES with a single server key?**  
   We use a unique AES key per asset. RSA is used to *encapsulate* that key so only the server (with the private key) can recover it. In a future design, we could encapsulate to the buyer’s public key so only they can decrypt after purchase.

4. **What’s the role of the SHA-256 hash and the digital signature?**  
   Hash: integrity. After decryption we recompute the hash and compare to stored `data_hash`; if they differ, data was tampered. Signature: authenticity and non-repudiation; proves the payload was signed by the holder of the RSA private key (here, the server at listing time).

5. **Where are keys stored?**  
   AES key is generated per asset, used once to encrypt, then encrypted with RSA and stored as `encrypted_key`. RSA private key is on the server (file or, in production, HSM/KMS). Passwords are bcrypt hashes only.

6. **Why MongoDB?**  
   Document model fits variable metadata and encrypted blobs; Beanie gives typed models and async; easy to add fields (e.g. new blockchain or verification fields) without migrations.

7. **How do you prevent someone from buying their own listing?**  
   In the purchase endpoint we check `asset.seller_id == str(current_user.id)` and return 400 “Cannot purchase your own asset”.

8. **How does admin see decrypted data?**  
   Admin logs in (e.g. admin-login), gets JWT. GET `/api/assets/{id}/decrypt` requires `get_admin_user`; backend loads asset, calls `decrypt_asset_data`, returns plaintext credentials and verification flags. Only admin role can hit this.

9. **What if the blockchain is down?**  
   Blockchain layer returns mock hashes when not connected; asset creation and purchase still succeed. Blockchain is for audit, not for primary storage or availability.

10. **How is the frontend kept in sync with auth?**  
    Token stored (e.g. localStorage); Redux auth slice holds user and isAuthenticated. Each API call sends `Authorization: Bearer <token>`. On 401, frontend can clear token and redirect to login.

11. **How would you scale this to 100x traffic?**  
    Stateless API servers behind a load balancer; MongoDB with read replicas and indexes; cache listing metadata; queue blockchain writes; put RSA private key in HSM/KMS; rate limiting and monitoring.

12. **What’s the biggest security risk in the current design?**  
    Server holds the RSA private key and can decrypt everything. Compromise of the server or key exposes all assets. Mitigation: HSM, strict access control, audit logging, and optionally moving to buyer-only decryption (encrypt AES key with buyer’s public key).

13. **Why JWT and not session cookies?**  
    JWTs are stateless and work well for APIs consumed by a separate SPA; no server-side session store. Trade-off: revocation requires short expiry or a blocklist.

14. **How do you ensure the same asset isn’t sold twice?**  
    On purchase we set `asset.status = AssetStatus.SOLD` and only allow purchase when `status == ACTIVE`. Concurrent purchases of the same asset could be further guarded with a conditional update (e.g. find_one_and_update with status check) or a lock.

15. **Explain the encryption pipeline from form submit to DB.**  
    Frontend POSTs AssetCreate (plaintext credentials) over HTTPS. Backend generates AES key, encrypts JSON of credentials with AES-GCM, encrypts AES key with RSA public key, computes hash and signature, stores only encrypted_data, encrypted_key, data_hash, signature (and metadata) in MongoDB. Plaintext is never persisted.

16. **What would you add for production?**  
    HTTPS only, rate limiting, structured logging and monitoring, HSM or KMS for RSA key, audit log for decryptions, payment integration before releasing credentials, 2FA for admin, and security review/pen test.

17. **How does the frontend know the backend URL?**  
    Currently hardcoded (e.g. `http://localhost:8000`). Production would use env (e.g. `VITE_API_URL`) and a single API client so it’s consistent and easy to change.

18. **Why Beanie over raw Motor?**  
    Beanie gives Pydantic-backed document models, validation, and a clean query API; indexes defined on models. Reduces boilerplate and keeps types consistent with the REST layer.

---

## 13. RESUME & STORYTELLING

### Resume bullet points (2–3)

- **Bullet 1:** Designed and implemented a secure digital asset marketplace (ReVault) with **AES-256-GCM** encryption, **RSA-2048** key encapsulation, **SHA-256** integrity hashes, and **RSA-PSS** digital signatures so sensitive credentials are never stored in plaintext and only authorized buyers and admins can decrypt.
- **Bullet 2:** Built **FastAPI** backend and **React** frontend with **MongoDB/Beanie**, **JWT** auth, role-based admin routes, and optional **Ethereum** integration for immutable audit records; implemented end-to-end flows for listing creation, admin approval, and purchase with decrypted credential delivery.
- **Bullet 3:** Architected encryption pipeline (per-asset AES keys, server-side encryption before persistence, integrity and signature verification on decryption) and documented security assumptions and production improvements (HSM, rate limiting, audit logging) for judge and interviewer demos.

### 60-second verbal explanation

“ReVault is a marketplace where people sell digital assets like gaming accounts or event tickets. The hard part is that we need to store credentials—usernames and passwords—securely. So we encrypt everything with AES-256 before it ever hits the database. Each listing gets its own random AES key, and that key is itself encrypted with RSA so only our server can use it. We also hash the data and sign it so we can detect tampering and prove authenticity. When a buyer purchases, we decrypt on the server and send them the credentials once. Admins can decrypt for moderation. We use FastAPI and MongoDB on the backend and React and Redux on the frontend, with optional blockchain recording for an audit trail. I can walk through the exact encrypt/decrypt flow and where we enforce access control if you’d like.”

### 2-minute deep explanation

“ReVault is a secure digital asset marketplace. The core problem is storing and transferring sensitive credentials—like account logins—without ever keeping them in plaintext or exposing them to the wrong party.

On the backend we have an EncryptionManager. When a seller submits a listing, we take the credentials and first build a JSON payload. We generate a random 32-byte AES key and encrypt that JSON with AES-256-GCM, which gives us ciphertext plus an authentication tag so we can detect any modification. We then encrypt the AES key with our server’s RSA public key, so only our private key can recover it. We compute a SHA-256 hash of the plaintext for integrity and sign the plaintext with RSA-PSS for authenticity. Only the ciphertext, encrypted key, hash, and signature are stored in MongoDB; the server never persists plaintext.

Access control is enforced in the API: only the seller can update their listing; only a buyer can call purchase for an active listing, and they get the decrypted credentials in the response once we mark the asset sold. Admins have a separate login and can call a decrypt endpoint for moderation; that’s protected by a role check.

We use FastAPI for the API, Beanie for MongoDB, and JWT for auth. The frontend is React with Redux for auth and listings state. We also have an optional blockchain layer that records hashes of assets and transactions for audit; if the chain is unavailable we fall back to mock hashes so the main flows still work.

For production I’d add an HSM or KMS for the RSA key, rate limiting, audit logging of every decryption, and optionally encrypt the per-asset key to the buyer’s public key so the server can’t decrypt after sale. I’d also plug in real payments before releasing credentials.”

---

*End of Interview Deep Dive. Use this with the codebase and PROJECT_OVERVIEW.md to defend every design and implementation choice.*
