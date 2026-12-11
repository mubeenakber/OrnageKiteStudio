/**
 * Security Rule Verification Harness for Orange Kite Studio.
 * Evaluates the "Dirty Dozen" payloads from security_spec.md against
 * Firestore security invariants and rule logic.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  targetPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const dirtyDozenCases: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Identity Spoofing on User Profile Create',
    targetPath: '/users/victim_uid',
    operation: 'create',
    auth: { uid: 'attacker_uid', email: 'attacker@example.com', email_verified: true },
    payload: {
      uid: 'attacker_uid',
      displayName: 'Mallory',
      preferredCurrency: 'USD',
      createdAt: 'REQUEST_TIME',
      updatedAt: 'REQUEST_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Shadow Field Injection (isAdmin: true)',
    targetPath: '/users/u1',
    operation: 'create',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: {
      uid: 'u1',
      displayName: 'Tariq',
      preferredCurrency: 'PKR',
      isAdmin: true,
      createdAt: 'REQUEST_TIME',
      updatedAt: 'REQUEST_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Unverified Email Write Blocked',
    targetPath: '/users/u1',
    operation: 'create',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: false },
    payload: {
      uid: 'u1',
      displayName: 'Unverified User',
      preferredCurrency: 'PKR',
      createdAt: 'REQUEST_TIME',
      updatedAt: 'REQUEST_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Admin Email Spoof Without email_verified == true',
    targetPath: '/insights/spoof-article',
    operation: 'create',
    auth: { uid: 'spoof_uid', email: 'khanmati865@gmail.com', email_verified: false },
    payload: {
      id: 'spoof-article',
      title: 'Spoofed Post',
      category: 'Brand Strategy',
      excerpt: 'Bypass attempt',
      createdAt: 'REQUEST_TIME',
      updatedAt: 'REQUEST_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Cross-User PII Read Blocked',
    targetPath: '/users/u2/private/info',
    operation: 'get',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Cross-User Submissions List Scraping Blocked',
    targetPath: '/users/u2/submissions',
    operation: 'list',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Client Timestamp Forgery Blocked',
    targetPath: '/users/u1/submissions/sub_1',
    operation: 'create',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: {
      id: 'sub_1',
      uid: 'u1',
      type: 'package_finder',
      stage: 'launch',
      name: 'Client',
      email: 'u1@example.com',
      status: 'new',
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: 'REQUEST_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Path Variable ID Poisoning Blocked',
    targetPath: '/users/u1/submissions/' + 'x'.repeat(200),
    operation: 'create',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: {
      id: 'x'.repeat(200),
      uid: 'u1',
      type: 'package_finder',
      stage: 'launch',
      name: 'Client',
      email: 'u1@example.com',
      status: 'new',
      createdAt: 'REQUEST_TIME',
      updatedAt: 'REQUEST_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Value Poisoning on Currency Enum',
    targetPath: '/users/u1',
    operation: 'update',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: {
      preferredCurrency: 'EUR',
      updatedAt: 'REQUEST_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Unbounded Array Injection (>10 elements)',
    targetPath: '/users/u1',
    operation: 'update',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: {
      savedPackageIds: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'],
      updatedAt: 'REQUEST_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'State Shortcutting on Submission Create',
    targetPath: '/users/u1/submissions/sub_2',
    operation: 'create',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: {
      id: 'sub_2',
      uid: 'u1',
      type: 'package_finder',
      stage: 'launch',
      name: 'Client',
      email: 'u1@example.com',
      status: 'in_progress',
      createdAt: 'REQUEST_TIME',
      updatedAt: 'REQUEST_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Immortal Field Mutation on Submission Update',
    targetPath: '/users/u1/submissions/sub_1',
    operation: 'update',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: {
      uid: 'u2',
      updatedAt: 'REQUEST_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
];
