# ReVault — Placement-Focused Gap Analysis & Study Plan

Use this to know **exactly** what to learn/revise so you can defend the project without bluffing. Prioritized for final-year placement interviews; no extra or research-level topics.

---

## 1. CORE CONCEPTS I MUST MASTER (NON-NEGOTIABLE)

These are the concepts interviewers **will** ask about. Know each in 2–3 lines at interview level.

| # | Concept | Interview-ready explanation |
|---|--------|------------------------------|
| 1 | **Symmetric vs asymmetric encryption** | **Symmetric** (e.g. AES): same key encrypts and decrypts; fast, good for bulk data. **Asymmetric** (e.g. RSA): public key encrypts, private key decrypts; used for key exchange or signatures, not for encrypting large payloads. In ReVault we use AES for the actual credentials and RSA to protect the AES key. |
| 2 | **AES-256-GCM** | AES with 256-bit key in **Galois/Counter Mode**. It’s **authenticated encryption (AEAD)**: it both encrypts and produces a **tag**. On decrypt, if the tag doesn’t match, data was tampered—so we get confidentiality + integrity in one step. |
| 3 | **Why GCM and not CBC?** | CBC only encrypts; it doesn’t detect tampering. You’d need a separate HMAC and correct order (encrypt-then-MAC). GCM does both; one wrong step with CBC+MAC can break security. GCM is standard for “encrypt and verify.” |
| 4 | **RSA in this project** | We use RSA in two ways: (1) **Encrypt the AES key** with the server’s public key so only the server (private key) can recover it. (2) **Sign** the plaintext with the private key so anyone with the public key can verify the data came from us and wasn’t changed (RSA-PSS). |
| 5 | **OAEP vs PKCS#1 v1.5** | RSA without proper padding is unsafe. **OAEP** (Optimal Asymmetric Encryption Padding) is the recommended padding for RSA encryption; it’s randomized and resists certain attacks. We use OAEP with SHA-256 in the project. |
| 6 | **SHA-256 and its role** | SHA-256 is a **cryptographic hash**: same input → same output; tiny change → completely different hash. We hash the plaintext before storing; on decryption we hash again and compare. If hashes differ, data was modified (integrity check). |
| 7 | **Digital signature (RSA-PSS)** | Sign = encrypt a hash of the data with the **private** key. Verify = decrypt with the **public** key and compare to a freshly computed hash. Proves **authenticity** (only the key holder could have signed) and **integrity** (data unchanged). We use RSA-PSS with SHA-256. |
| 8 | **JWT structure and flow** | JWT = header.payload.signature (all base64). Payload has claims like `sub` (username), `exp` (expiry). Server signs with a secret; on each request we verify signature and expiry, then trust the identity in the token. Stateless—no session store. |
| 9 | **Bearer token auth** | Client sends `Authorization: Bearer <jwt>` in the header. Server reads the token, verifies it, and loads the user (e.g. from DB by username in `sub`). That’s how we protect routes in ReVault. |
| 10 | **Password hashing (bcrypt)** | We never store plaintext passwords. bcrypt hashes the password with a **salt** and a **cost factor**; same password gives different hashes. On login we use `verify(plain, hash)`. Resistant to rainbow tables and brute force. |
| 11 | **Role-based access control (RBAC)** | Users have a `role` (e.g. user / admin). Some routes require “admin” (e.g. decrypt, approve). We check `current_user.role == "admin"` (or similar) and return 403 if not. |
| 12 | **REST API basics** | Resources exposed as URLs; GET (read), POST (create), PUT (update). We use JSON body for POST/PUT. Status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 422 Validation Error, 500 Server Error. |
| 13 | **Why encrypt on server, not in browser?** | Keys stay on server; we don’t expose crypto or keys to the client. Key management and secure decryption for the buyer would be much harder in the browser. Server-side encryption with strict access control is simpler and easier to audit. |
| 14 | **Document DB vs relational** | MongoDB is **document** (JSON-like, flexible schema). We store assets as documents with nested `encrypted_data`, varying metadata. Good when structure evolves. Relational would need fixed columns and possibly multiple tables for the same idea. |
| 15 | **Index and why we use them** | Index = data structure (e.g. B-tree) that speeds up queries on a field. We index `seller_id`, `category`, `status`, `created_at` on assets so “list active gaming assets” and “my listings” are fast instead of full collection scan. |

---

## 2. TECHNOLOGIES / TOOLS TO LEARN OR REVISE

For each: what it is, why it’s in your project, how deep you need to go.

| Technology | What it is | Why in ReVault | Depth |
|------------|------------|----------------|-------|
| **FastAPI** | Async Python web framework; auto OpenAPI docs; uses Pydantic for validation and DI. | Backend API: auth, listings, admin, purchase. Dependency injection for `get_current_user` / `get_admin_user`. | **Working**: Create router, define GET/POST with path/query/body, use `Depends()` for auth, return JSON. Know what “async” means for I/O. |
| **MongoDB** | NoSQL document database; stores BSON (JSON-like) documents in collections. | Stores users, assets (with encrypted payloads), transactions. Flexible schema for asset metadata. | **Working**: Collection, document, insert/find/update. Know we use it for “documents” not tables. **Basic** on replication/sharding. |
| **Beanie** | Async ODM for MongoDB; uses Pydantic models; Python classes map to documents. | Defines `User`, `Asset`, `AssetTransaction`; type-safe queries and indexes. | **Basic**: It’s “MongoDB + Pydantic.” Our models extend Document; we use `find()`, `find_one()`, `get()`, `insert()`, `save()`. |
| **React** | UI library; components, state, props; virtual DOM. | Frontend: pages, forms, marketplace, list-asset flow. | **Working**: Component, useState, useEffect, props, conditional render. How form data is sent to API (e.g. fetch with POST). |
| **Redux Toolkit** | Centralized state store; slices (auth, listings, etc.); dispatch actions, read with useSelector. | Holds user, auth state, listings, filters so multiple pages share the same data. | **Working**: Store, slice, reducer, action, dispatch, useSelector. Why we use it: “shared state across pages without prop drilling.” |
| **JWT (python-jose)** | Create and verify JSON Web Tokens (sign with secret, verify on request). | Login returns token; frontend sends Bearer token; backend verifies and gets username. | **Working**: Token has payload (sub, exp); we sign with secret; we verify and decode. Don’t put sensitive data in payload (it’s base64, not encrypted). |
| **bcrypt (passlib)** | Password hashing with salt and cost. | Register: hash password and store; login: verify(plain, hash). | **Basic**: We hash on register, verify on login. Never store or log plaintext password. |
| **cryptography (Python)** | Library for AES, RSA, hashes, signatures. | EncryptionManager: AES-GCM, RSA OAEP, SHA-256, RSA-PSS. | **Working**: You don’t implement crypto; you use the library correctly (random IV for GCM, OAEP for RSA). Know *what* each function does (encrypt/decrypt/sign/verify/hash). |
| **Pydantic** | Data validation using type hints; used in FastAPI for request/response. | Request body (e.g. AssetCreate, UserLogin) and response models; validates types and returns 422 if invalid. | **Working**: Model with fields and types; `.dict()`, `exclude_unset` for partial updates. Why: “automatic validation and serialization.” |
| **Vite** | Build tool and dev server for frontend; ESM, fast HMR. | Serves and bundles the React app. | **Basic**: `npm run dev` / `npm run build`; it’s the replacement for CRA. |
| **Tailwind CSS** | Utility classes for layout and styling (e.g. `flex`, `p-4`, `bg-gray-800`). | Styling across the app without separate CSS files. | **Basic**: You use classes for layout and colors; no need to implement from scratch. |
| **Web3.py** | Python library to talk to Ethereum (read/write via RPC). | Optional: record asset/transaction hashes on chain (or mock when RPC not available). | **Basic**: We use it to “record a hash on the blockchain” or return a mock hash. Don’t claim deep smart-contract knowledge. |

**Depth guide:**  
- **Basic** = know what it is and where it’s used; 1–2 sentence answer.  
- **Working** = can explain flow and use it in the project; answer “how” and “why here.”  
- **Deep** = not required for placement on this project; avoid going there unless asked.

---

## 3. TERMINOLOGY BREAKDOWN

Crisp definitions + likely follow-ups. Use these when the interviewer uses the term or when you use it yourself.

| Term | Definition | Follow-up / clarification |
|------|------------|---------------------------|
| **AEAD** | Authenticated Encryption with Associated Data. Encryption that also produces a tag so the receiver can verify the data wasn’t modified. GCM is AEAD. | “So we get confidentiality and integrity in one step.” |
| **IV (initialization vector)** | Random value used with the key when encrypting; must be **unique per encryption** (never reuse same key+IV). In GCM we use a 12-byte random IV. | “Why unique?” → Same key+IV with same plaintext would give same ciphertext; leaks information. |
| **Key encapsulation** | Encrypting a symmetric key (e.g. AES) with an asymmetric key (e.g. RSA) so only the private-key holder can recover the symmetric key. We do this so only our server can decrypt the per-asset AES key. | “Why not encrypt everything with RSA?” → RSA is slow and has size limits; AES is for bulk data. |
| **Ciphertext** | The encrypted output. We store ciphertext in DB, never plaintext credentials. | — |
| **Hash** | One-way function: same input → same output; small change → very different output. Used for integrity (SHA-256), not for “encrypting” (you can’t reverse it). | “Can you get back the original from a hash?” → No; it’s one-way. |
| **Digital signature** | Cryptographic proof that the holder of the private key approved the data. Verify with public key. Proves authenticity and integrity. | “Difference from hash?” → Hash only detects change; signature also proves who produced it. |
| **Non-repudiation** | Ability to prove that an action was done by a specific party (e.g. they can’t deny they signed). Signatures and blockchain records support this. | — |
| **Stateless auth** | Server doesn’t store sessions; each request is validated using the token (e.g. JWT). No server-side session store. | “How do you logout?” → Client discards token; server can’t “invalidate” unless we add a blocklist or short expiry. |
| **Dependency injection (DI)** | Dependencies (e.g. “current user”) are provided by the framework (FastAPI) via `Depends(get_current_user)`. We don’t call the DB in every route; we declare “I need current_user” and FastAPI runs the dependency. | “Why use it?” → Reusable auth logic and testability. |
| **ODM** | Object-Document Mapper. Maps Python classes to MongoDB documents (like ORM for SQL). Beanie is our ODM. | — |
| **CORS** | Cross-Origin Resource Sharing. Browser blocks requests from one origin (e.g. localhost:5173) to another (e.g. localhost:8000) unless the server sends allowed origins. We allow our frontend origins in FastAPI. | “Why do we need it?” → Frontend and backend run on different ports in dev. |
| **Bearer token** | Auth scheme where the client sends `Authorization: Bearer <token>`. The “token” is usually a JWT. | — |
| **401 vs 403** | 401 = not authenticated (who are you?). 403 = authenticated but not allowed (you’re not admin). | We return 401 for invalid/missing token, 403 for “valid user but not admin.” |
| **Blockchain (in our context)** | We use it only for **recording hashes** (of asset/transaction) for audit and verification, not for storing full data. Optional; we mock if RPC is down. | “Why not store everything on chain?” → Cost and speed; we use it for proof, not storage. |
| **HSM** | Hardware Security Module. Dedicated hardware to store and use keys securely. Mention as “production improvement” for RSA key, not as something you implemented. | — |

---

## 4. “WHY” QUESTIONS YOU MUST PREPARE FOR

Short, strong sample answers. Adapt to your words.

| Question | Sample answer |
|----------|----------------|
| **Why backend encryption and not frontend?** | Keys and crypto stay on the server so we don’t expose implementation or keys to the client. Secure key delivery to the buyer in the browser would be complex. Server-side encryption with strict access control is easier to audit and maintain. |
| **Why AES-GCM and not AES-CBC?** | GCM is authenticated encryption: it both encrypts and gives a tag so we detect tampering. With CBC we’d need a separate HMAC and must get the order right (e.g. encrypt-then-MAC). GCM does both in one standard way. |
| **Why RSA for the key and not one shared AES key?** | We use a **different AES key per asset**. RSA is used to **encrypt that key** so only the server (with the private key) can recover it. That way compromise of one asset’s key doesn’t expose others. |
| **Why JWT and not session cookies?** | JWT is stateless; we don’t need a session store. It fits an API consumed by a separate SPA; the frontend just sends the token in the header. Trade-off is revocation—we use short expiry to limit exposure. |
| **Why MongoDB and not MySQL/PostgreSQL?** | Our asset documents have nested encrypted payloads and flexible metadata (blockchain fields, etc.). Document model fits that; Beanie gives us typed models and async. We’re not doing complex joins, so document DB is a good fit. |
| **Why FastAPI and not Flask?** | FastAPI gives async support, automatic request/response validation with Pydantic, OpenAPI docs out of the box, and dependency injection for auth. Better fit for a structured, validated API. |
| **Why Redux for state?** | Auth and listings are needed on multiple pages (navbar, marketplace, list-asset, profile). Redux keeps that state in one place so we don’t prop-drill and we have a single source of truth. |
| **Why store the hash and also sign?** | Hash gives **integrity** (data unchanged). Signature gives **authenticity** (our server signed it) and **non-repudiation**. Both are checked on decryption; if either fails we reject. |
| **Why not store everything on the blockchain?** | Storing full data on-chain is expensive and slow. We use the blockchain only to record hashes for audit and verification; the actual data stays in our DB, encrypted. |
| **Why per-asset AES key?** | So compromise of one key doesn’t expose all assets. Each listing gets a new random AES key; that key is then encrypted with RSA and stored. Only that asset’s ciphertext is tied to that key. |

---

## 5. MINIMUM STUDY CHECKLIST (TIME-BOUND)

Assume 2–3 hours per day. Prioritize what directly helps in the interview.

### If you have **1 week**

| Day | Focus | Concrete tasks |
|-----|--------|----------------|
| 1 | Crypto basics | Symmetric vs asymmetric; what AES-GCM and RSA do; what hash and signature mean. Revise the “Core concepts” table. |
| 2 | ReVault crypto flow | Trace one listing: plaintext → AES encrypt → RSA encrypt key → hash → sign → store. Trace purchase: load → RSA decrypt key → AES decrypt → verify hash → verify signature. |
| 3 | Auth & API | JWT create/verify, Bearer token, 401/403. List all main endpoints (register, login, create listing, purchase, admin decrypt) and what auth they need. |
| 4 | Backend stack | FastAPI: router, Depends, Pydantic. MongoDB/Beanie: why document DB, what we index and why. One paragraph on each. |
| 5 | Frontend | React: how list-asset form sends data to API. Redux: what’s in auth slice and listings slice; how login result is stored and used. |
| 6 | “Why” answers | Memorize or rephrase the 10 “why” answers above. Practice saying them out loud. |
| 7 | Mock interview | Use the 10 rapid-fire questions below; answer without looking. Fix any gap. |

### If you have **2 weeks**

- **Week 1:** Same as 1-week plan (crypto, flow, auth, backend, frontend, “why” answers).
- **Week 2:**
  - Read `security.py` and `assets.py` once; explain encrypt_asset_data and the purchase flow in your own words.
  - Learn every term in the “Terminology breakdown” so you can define it in one sentence.
  - Practice: “Explain ReVault in 60 seconds” and “Walk through what happens when a user lists an asset and when a buyer purchases.”
  - Do one full mock: project intro → architecture → crypto → API → scaling/security in 15 minutes.

### If you have **1 month**

- **Weeks 1–2:** Same as 2-week plan.
- **Week 3:** Deeper on one area: either (a) crypto (GCM, OAEP, PSS, IV/tag) or (b) backend (FastAPI DI, Beanie queries, error handling). Prepare 2–3 “deep dive” answers.
- **Week 4:** Edge cases (duplicate user, wrong password, purchase own asset, invalid token, decryption failure). Red flags and confidence test again. Record yourself answering the 10 rapid-fire questions and the 60-second pitch.

---

## 6. RED FLAGS TO AVOID IN INTERVIEWS

### Terms to avoid unless you really know them

- **Zero-knowledge proof (ZKP)** — We don’t implement ZKPs. Saying “zero-knowledge” loosely is fine (e.g. “server doesn’t see plaintext after encryption”), but don’t claim zero-knowledge *proofs* unless you can explain them.
- **Homomorphic encryption** — Not used. Don’t mention it.
- **Smart contract / Solidity** — We use Web3 to record hashes or mock; we don’t write smart contracts. Say “we record hashes for audit” not “we have smart contracts.”
- **OAuth 2.0 / OpenID** — We use our own login and JWT, not OAuth. Don’t claim “OAuth” unless we add it.
- **Microservices** — Current design is one backend. “We could split into microservices for scale” is fine; don’t say “we use microservices” as-is.
- **Kubernetes / Docker** — Only mention if you actually run the project in containers; otherwise say “we could containerize for production.”

### Over-claiming risks

- Don’t say “unhackable” or “military-grade” without clarifying: we use standard algorithms (AES-256, RSA-2048); security also depends on key management, access control, and operations.
- Don’t say “blockchain secures the data.” Blockchain in our project records hashes for audit; encryption and access control secure the data.
- Don’t claim “end-to-end encryption” in the strict sense (only sender and receiver have keys). Our server can decrypt; say “encrypted at rest and in transit; only server and authorized users can decrypt.”
- Don’t say the frontend purchase flow “calls the blockchain” unless you’ve wired it to the real purchase API and possibly to Web3; currently the purchase modal can be simulated. Say “backend supports full purchase and decryption; frontend can be wired to that API.”

---

## 7. CONFIDENCE TEST — 10 RAPID-FIRE QUESTIONS

If you can answer these clearly and correctly, you are in good shape for defending this project. Answer in 1–3 sentences each.

1. **What is the difference between AES and RSA in your project?**  
   *Expected:* AES encrypts the actual credentials (symmetric, fast). RSA encrypts the AES key so only the server can recover it, and is used for signing (asymmetric).

2. **Why do you use GCM and not plain AES-CBC?**  
   *Expected:* GCM is authenticated encryption; it gives a tag so we detect tampering. CBC only encrypts; we’d need a separate HMAC and risk misuse.

3. **Where is the AES key stored?**  
   *Expected:* It’s not stored in plaintext. It’s encrypted with the server’s RSA public key and stored as `encrypted_key`. Only the server can decrypt it with the private key.

4. **What happens if someone tampers with the ciphertext in the DB?**  
   *Expected:* On decryption, GCM tag verification will fail (or the hash check will fail). We don’t return decrypted data; we can return an error.

5. **How does the frontend prove it’s logged in?**  
   *Expected:* It sends the JWT in the `Authorization: Bearer <token>` header. The backend verifies the token and loads the user (e.g. from DB by username in `sub`).

6. **Why do you hash the password on registration instead of storing it?**  
   *Expected:* So we never store plaintext passwords. We use bcrypt to hash with a salt; on login we verify the password against the stored hash.

7. **What is the purpose of the SHA-256 hash stored with each asset?**  
   *Expected:* Integrity. After decryption we hash the plaintext again and compare to the stored hash. If they differ, the data was modified and we reject.

8. **Who can decrypt an asset’s credentials?**  
   *Expected:* The server can decrypt (it has the RSA private key). Only two authorized paths: (1) buyer after a successful purchase, (2) admin for moderation/support.

9. **Why MongoDB and not a relational database?**  
   *Expected:* Our assets are document-like with nested encrypted data and flexible metadata. MongoDB fits that; we don’t need complex joins. Beanie gives us typed models and async.

10. **What would you do first to scale this to 10x users?**  
    *Expected:* Stateless API servers behind a load balancer; keep MongoDB with proper indexes; consider caching for listing queries; put secrets (e.g. RSA key) in a secure store or HSM; add rate limiting.

---

**Final note:** Be honest when you don’t know something. Say “I haven’t implemented that; in production I’d look at X” rather than guessing. Interviewers prefer clarity and awareness of limits over vague or incorrect claims.

Good luck with your placements.
