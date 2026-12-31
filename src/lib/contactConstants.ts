export type InquiryKind = 'contact' | 'nda';
export type InquiryStatus = 'new' | 'replied' | 'archived';

export const OWNER_EMAIL = 'sakshi.s1592@gmail.com';
export const PUBLIC_CONTACT_EMAIL = 'work.sakshibhardwaj@gmail.com';

// Verbatim limits synchronized with firebase-blueprint.json & firestore.rules
export const INQUIRY_LIMITS = {
  nameMax: 100,
  emailMax: 160,
  subjectMax: 120,
  companyMax: 120,
  studyIdMax: 64,
  messageMax: 1500,
} as const;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
