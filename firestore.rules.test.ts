/**
 * Security Rules Specification Verification Matrix
 * Documents the 12 Dirty Dozen adversarial payloads enforced by firestore.rules.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expected: 'PERMISSION_DENIED';
  rationale: string;
}

export const DIRTY_DOZEN_CASES: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Profile Mutation',
    collection: 'profileModes/professional',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    rationale: 'Requires isVerified() && isAdmin() on all profileModes mutations.',
  },
  {
    id: 2,
    name: 'Unverified Admin Email Spoofing',
    collection: 'profileModes/professional',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    rationale: 'isVerified() mandates request.auth.token.email_verified == true.',
  },
  {
    id: 3,
    name: 'Self-Assigned Admin Escalation',
    collection: 'admins/attacker123',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    rationale: 'Only existing verified admins may create /admins records.',
  },
  {
    id: 4,
    name: 'Shadow Field Injection',
    collection: 'profileModes/custom',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    rationale: 'isValidProfileMode enforces strict keys().hasAll() && keys().hasOnly().',
  },
  {
    id: 5,
    name: 'ID Poisoning Attack',
    collection: 'contentBlocks/invalid..id',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    rationale: 'isValidId enforces ^[a-zA-Z0-9_\\-]+$ with max 128 characters.',
  },
  {
    id: 6,
    name: 'Draft Content Scraping',
    collection: 'contentBlocks',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
    rationale: 'Public list queries only satisfy existing().status == "published".',
  },
  {
    id: 7,
    name: 'Disabled Personality Scraping',
    collection: 'profileModes',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
    rationale: 'Public list requires isPublished == true && isEnabled == true.',
  },
  {
    id: 8,
    name: 'Immutable Field Tampering',
    collection: 'contentBlocks/proj-krishisethu',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    rationale: 'id, ownerUid, and createdAt are verified immutable on update.',
  },
  {
    id: 9,
    name: 'Forged Client Timestamp',
    collection: 'analyticsEvents/evt-1',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    rationale: 'Requires incoming().createdAt == request.time server timestamp.',
  },
  {
    id: 10,
    name: 'Denial-of-Wallet String Overflow',
    collection: 'analyticsEvents/evt-2',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    rationale: 'targetTitle is strictly bounded to <= 160 chars.',
  },
  {
    id: 11,
    name: 'Array Overflow / Type Poisoning',
    collection: 'contentBlocks/blk-1',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    rationale: 'isValidStringList caps tags <= 15 and validates element type.',
  },
  {
    id: 12,
    name: 'Analytics Scraping & Tampering',
    collection: 'analyticsEvents',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
    rationale: 'Only verified admin may list analyticsEvents; updates are forbidden.',
  },
];
