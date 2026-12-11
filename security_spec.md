# Firestore Security Specification — Orange Kite Studio

## 1. Data Invariants
1. **Default-Deny Catch-All**: No collection or document is readable or writable unless explicitly permitted by a matching rule block.
2. **Identity Integrity**: Every document in `/users/{userId}`, `/users/{userId}/private/{docId}`, and `/users/{userId}/submissions/{submissionId}` MUST have `uid == request.auth.uid` on create and immutable `uid` on update.
3. **Verified Email Gate**: All authenticated user writes require `request.auth.token.email_verified == true`.
4. **Master Gate Relational Sync**: Any read or write inside `/users/{userId}/private/{docId}` or `/users/{userId}/submissions/{submissionId}` verifies the parent `/users/{userId}` document exists and belongs to `userId` via `get()`.
5. **PII Isolation**: User email addresses and company metadata live inside `/users/{userId}/private/{docId}` and `/users/{userId}/submissions/{submissionId}`, readable only by the owning UID or a verified Studio Admin (`isAdmin()`).
6. **Temporal Integrity**: `createdAt` and `updatedAt` MUST match `request.time` on creation, `createdAt` is immutable on update, and `updatedAt` MUST match `request.time` on update.
7. **Terminal Status Locking**: Once a `/users/{userId}/submissions/{submissionId}` reaches status `'in_progress'`, non-admin owners cannot mutate it.
8. **Zero Unbounded Arrays & Strict String Bounds**: Arrays like `savedPackageIds` and `disciplines` are capped at `.size() <= 10`; all strings enforce `.size() <= maxLength`.

## 2. The "Dirty Dozen" Adversarial Payloads

| # | Attack Vector | Target Path | Malicious Payload | Expected Result |
|---|---|---|---|---|
| 1 | Identity Spoofing | `/users/victim_uid` | `{ "uid": "attacker_uid", "displayName": "Mallory", "preferredCurrency": "USD", "createdAt": "REQUEST_TIME", "updatedAt": "REQUEST_TIME" }` | `PERMISSION_DENIED` |
| 2 | Shadow Field Injection | `/users/u1` | `{ "uid": "u1", "displayName": "Tariq", "preferredCurrency": "PKR", "isAdmin": true, "createdAt": "REQUEST_TIME", "updatedAt": "REQUEST_TIME" }` | `PERMISSION_DENIED` |
| 3 | Unverified Email Write | `/users/u1` (`email_verified: false`) | `{ "uid": "u1", "displayName": "Unverified", "preferredCurrency": "PKR", "createdAt": "REQUEST_TIME", "updatedAt": "REQUEST_TIME" }` | `PERMISSION_DENIED` |
| 4 | Admin Email Spoof (`email_verified: false`) | `/insights/new-post` (`email: "khanmati865@gmail.com"`, `email_verified: false`) | `{ "id": "new-post", "title": "Spoof", "category": "Brand Strategy", "excerpt": "Test", "createdAt": "REQUEST_TIME", "updatedAt": "REQUEST_TIME" }` | `PERMISSION_DENIED` |
| 5 | Cross-User PII Read | `/users/u2/private/info` (as `u1`) | `GET /users/u2/private/info` | `PERMISSION_DENIED` |
| 6 | Cross-User List Scraping | `/users/u2/submissions` (as `u1`) | `LIST /users/u2/submissions` | `PERMISSION_DENIED` |
| 7 | Client Timestamp Forgery | `/users/u1/submissions/sub1` | `{ "id": "sub1", "uid": "u1", "type": "package_finder", "stage": "launch", "name": "A", "email": "a@b.com", "status": "new", "createdAt": "2020-01-01T00:00:00Z", "updatedAt": "REQUEST_TIME" }` | `PERMISSION_DENIED` |
| 8 | ID Poisoning (>128 chars / invalid chars) | `/users/u1/submissions/../../admin` | `{ "id": "../../admin", "uid": "u1", ... }` | `PERMISSION_DENIED` |
| 9 | Value Poisoning (Oversized Brief / Invalid Currency) | `/users/u1` (update) | `{ "preferredCurrency": "EUR" }` | `PERMISSION_DENIED` |
| 10 | Unbounded Array Injection | `/users/u1` (update) | `{ "savedPackageIds": ["1","2","3","4","5","6","7","8","9","10","11"], "updatedAt": "REQUEST_TIME" }` | `PERMISSION_DENIED` |
| 11 | State Shortcutting (Non-Admin escalating status to `in_progress`) | `/users/u1/submissions/sub1` (create) | `{ "id": "sub1", "uid": "u1", "type": "package_finder", "stage": "launch", "name": "A", "email": "a@b.com", "status": "in_progress", "createdAt": "REQUEST_TIME", "updatedAt": "REQUEST_TIME" }` | `PERMISSION_DENIED` |
| 12 | Immortal Field Mutation (`createdAt` / `uid` change) | `/users/u1/submissions/sub1` (update) | `{ "uid": "u2", "updatedAt": "REQUEST_TIME" }` | `PERMISSION_DENIED` |
