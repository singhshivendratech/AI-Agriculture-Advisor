# Security Specification: AI Agriculture Advisor

## 1. Data Invariants
1. Every `users/{userId}` document can only be read, created, or updated by the verified authenticated user whose `request.auth.uid == userId`.
2. Every `consultations/{consultationId}` document must have `userId == request.auth.uid`, valid `email_verified == true`, valid enum values (`season`, `soilType`, `landUnit`, `waterSource`, `language`), bounded string/map/list sizes, and server-verified timestamps (`createdAt == request.time` on create, `updatedAt == request.time` on update).
3. `userId` and `createdAt` are immutable after creation.
4. No unauthenticated user may read, list, create, update, or delete any document.
5. `list` queries on `consultations` are strictly enforced in rules (`resource.data.userId == request.auth.uid`), preventing cross-user scraping.

## 2. The "Dirty Dozen" Payloads (All Must Return PERMISSION_DENIED)
1. Unauthenticated read of `/users/user123`.
2. Unauthenticated write to `/consultations/c1`.
3. User A creating `/users/userB` (UID mismatch).
4. User with `email_verified: false` creating `/consultations/c1`.
5. User A creating `/consultations/c1` with `userId: "userB"` (identity spoofing).
6. User A creating `/consultations/c1` with an extra shadow field `isAdmin: true` (shadow field injection).
7. User A creating `/consultations/c1` with `problemOrQuestion` exceeding 600 chars (resource poisoning).
8. User A creating `/consultations/c1` with client-forged `createdAt` != `request.time`.
9. User A listing `/consultations` without `where('userId', '==', uid)` (unfiltered collection list).
10. User A updating `/consultations/c1` owned by User B.
11. User A updating `/consultations/c1` to change `userId` or `createdAt` (immutable field tampering).
12. User A writing to an unknown path `/admin/config` (default-deny catch-all).
