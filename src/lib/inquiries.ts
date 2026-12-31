import { addDoc, collection, serverTimestamp } from '@firebase/firestore';
import {
  EMAIL_PATTERN,
  INQUIRY_LIMITS,
  InquiryKind,
  InquiryStatus,
  OWNER_EMAIL,
  PUBLIC_CONTACT_EMAIL,
} from './contactConstants';
import { db, handleFirestoreError, OperationType } from './firebase';

export type { InquiryKind, InquiryStatus };
export { EMAIL_PATTERN, INQUIRY_LIMITS, OWNER_EMAIL, PUBLIC_CONTACT_EMAIL };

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
