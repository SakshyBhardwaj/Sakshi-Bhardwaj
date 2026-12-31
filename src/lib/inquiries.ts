import { addDoc, collection, serverTimestamp } from '@firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';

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

export interface SubmitInquiryInput {
  kind: InquiryKind;
  name: string;
  email: string;
  subject: string;
  company?: string;
  studyId?: string;
  message?: string;
}

export async function submitInquiry(input: SubmitInquiryInput): Promise<string> {
  const name = input.name.trim().slice(0, INQUIRY_LIMITS.nameMax);
  const email = input.email.trim().slice(0, INQUIRY_LIMITS.emailMax);
  const subject = input.subject.trim().slice(0, INQUIRY_LIMITS.subjectMax);
  const company = input.company?.trim().slice(0, INQUIRY_LIMITS.companyMax);
  const studyId = input.studyId?.trim().slice(0, INQUIRY_LIMITS.studyIdMax);
  const message = input.message?.trim().slice(0, INQUIRY_LIMITS.messageMax);

  if (!name || !EMAIL_PATTERN.test(email) || !subject) {
    throw new Error('Please enter your name and a valid email address.');
  }

  const payload: Record<string, unknown> = {
    kind: input.kind,
    name,
    email,
    subject,
    status: 'new' as InquiryStatus,
    createdAt: serverTimestamp(),
  };

  if (company) payload.company = company;
  if (studyId) payload.studyId = studyId;
  if (message) payload.message = message;

  const path = 'inquiries';
  try {
    const docRef = await addDoc(collection(db, path), payload);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
