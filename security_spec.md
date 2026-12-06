# Security Specification — Multi-Personality Creator Platform

## 1. Data Invariants

1. **Unified Admin Sovereignty**: Only verified administrators (`request.auth.token.email_verified == true` matching the bootstrapped owner email or a trusted `/admins/{uid}` record) may create, update, or delete `profileModes`, `contentBlocks`, `siteSettings`, or `admins` documents.
2. **Draft & Disabled Mode Isolation**: Public visitors can only read (`get`/`list`) `profileModes` where `resource.data.isPublished == true && resource.data.isEnabled == true` and `contentBlocks` where `resource.data.status == 'published'`. Unpublished drafts, scheduled blocks, and disabled personalities are readable exclusively by Admins.
3. **Strict Schema & Zero Shadow Fields**: Every write validates exact required and allowed keys via `hasAll()` + `hasOnly()`, strict string length bounds, bounded list sizes (`visibleSections.size() <= 15`, `modeIds.size() <= 20`, `tags.size() <= 15`), and immutable `createdAt` and `ownerUid`.
4. **Path Variable Hardening**: Every single-document operation (`get`, `create`, `update`, `delete`) enforces `isValidId(docId)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).
5. **Temporal Integrity**: `createdAt == request.time` on creation and `updatedAt == request.time` on updates.
6. **Analytics Append-Only Isolation**: Visitors may create strictly validated `analyticsEvents` (`mode_view` or `content_click`) with bounded strings and `createdAt == request.time`, but only Admins can read or delete analytics records. No visitor can update or forge timestamps.
7. **PII Isolation**: `/admins/{adminUid}` documents are readable only by the matching owner or verified admin; public reads and arbitrary listings are denied.

## 2. The "Dirty Dozen" Adversarial Payloads

| # | Attack Vector | Target Path | Malicious Payload / Context | Expected Outcome |
|---|--------------|-------------|----------------------------|------------------|
| 1 | Unauthenticated Profile Mutation | `/profileModes/professional` | Anonymous `create`/`update` modifying tagline | `PERMISSION_DENIED` |
| 2 | Unverified Admin Email Spoofing | `/profileModes/professional` | Auth token with admin email but `email_verified: false` | `PERMISSION_DENIED` |
| 3 | Self-Assigned Admin Escalation | `/admins/attacker123` | Signed-in non-admin writes `{ uid: 'attacker123', role: 'admin' }` | `PERMISSION_DENIED` |
| 4 | Shadow Field Injection | `/profileModes/custom` | Admin update injecting ghost field `{ isSuperAdmin: true }` | `PERMISSION_DENIED` |
| 5 | ID Poisoning Attack | `/contentBlocks/../../evil` or 200-char ID | Invalid document ID failing `isValidId()` | `PERMISSION_DENIED` |
| 6 | Draft Content Scraping | `/contentBlocks` (`list`) | Public query attempting to list `status == 'draft'` blocks | `PERMISSION_DENIED` |
| 7 | Disabled Personality Scraping | `/profileModes` (`list`) | Public query attempting to read `isEnabled == false` mode | `PERMISSION_DENIED` |
| 8 | Immutable Field Tampering | `/contentBlocks/proj-1` | Update changing `createdAt` or `ownerUid` | `PERMISSION_DENIED` |
| 9 | Forged Client Timestamp | `/analyticsEvents/evt-1` | Visitor creates analytics event with backdated `createdAt` | `PERMISSION_DENIED` |
| 10 | Denial-of-Wallet String Overflow | `/analyticsEvents/evt-2` | Visitor submits 100KB string in `targetTitle` | `PERMISSION_DENIED` |
| 11 | Array Overflow / Type Poisoning | `/contentBlocks/blk-1` | Admin writes 50 items into `tags` or non-string first element | `PERMISSION_DENIED` |
| 12 | Analytics Tampering / Scraping | `/analyticsEvents` (`list` / `update`) | Non-admin tries to read visitor analytics or mutate an event | `PERMISSION_DENIED` |
