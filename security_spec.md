# Security Specification — Sakshi OS Firestore

## 1. Data Invariants

### `/guestbook_notes/{noteId}`
1. Every document ID matches `^[a-zA-Z0-9_\\-]+$` (≤ 128 chars).
2. Create requires verified Google sign-in (`email_verified == true`) and `authorUid == request.auth.uid`.
3. Only `['authorUid', 'authorName', 'role', 'message', 'color', 'isPublic', 'createdAt']` allowed; zero PII stored.
4. `isPublic == true`, `createdAt == request.time`, updates forbidden, delete restricted to `authorUid == request.auth.uid`.
5. `allow list` explicitly enforces `existing().isPublic == true`.

### `/inquiries/{inquiryId}` (Private Contact & NDA Drop-Box)
1. Contains PII (`name`, `email`, `company`, `message`) — **strictly owner-only reads** (`isOwnerAdmin()` checking `request.auth != null && request.auth.token.email_verified == true && request.auth.token.email == 'sakshi.s1592@gmail.com'`).
2. Public blind-create allows visitors to submit valid inquiries with `status == 'new'`, `createdAt == request.time`, strict key allowlist (`hasAll`/`hasOnly`), email regex validation, and bounded lengths on every string.
3. Zero `updatedAt` field allowed on initial create.
4. `update` is restricted exclusively to `isOwnerAdmin()` AND `isValidInquiry()` AND `incoming().diff(existing()).affectedKeys().hasOnly(['status', 'updatedAt'])` with immutable fields (`kind`, `name`, `email`, `subject`, `company`, `studyId`, `message`, `createdAt`) preserved and `updatedAt == request.time`.
5. `delete` is restricted exclusively to `isOwnerAdmin()`.

## 2. Adversarial "Dirty Dozen" Payloads
1. **Guestbook unauthenticated create** → `PERMISSION_DENIED`.
2. **Guestbook spoofed `authorUid`** → `PERMISSION_DENIED`.
3. **Guestbook shadow field (`isAdmin: true`)** → `PERMISSION_DENIED`.
4. **Inquiry read by visitor / non-owner Google account** → `PERMISSION_DENIED`.
5. **Inquiry list by spoofed email with `email_verified: false`** → `PERMISSION_DENIED`.
6. **Inquiry create with pre-set `status: "replied"` or `"archived"`** → `PERMISSION_DENIED`.
7. **Inquiry create with invalid email format** → `PERMISSION_DENIED`.
8. **Inquiry create with oversized `message` (>1500 chars)** → `PERMISSION_DENIED`.
9. **Inquiry create with shadow field (`priority: "high"`)** → `PERMISSION_DENIED`.
10. **Inquiry create with spoofed client `createdAt`** → `PERMISSION_DENIED`.
11. **Inquiry update modifying `email` or `message` even as owner** → `PERMISSION_DENIED`.
12. **Inquiry delete by non-owner** → `PERMISSION_DENIED`.
