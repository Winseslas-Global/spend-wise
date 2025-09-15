import { ContactInfo, ContactMethod, ContactFormData, ContactFormValidationError, ContactSubmissionResult, ContactNeed, ContactPriority } from '../entities/Contact';

export interface ContactRepository {
  getContactInfo(): Promise<ContactInfo[]>;
  getById(id: string): Promise<ContactInfo | null>;
  getAvailableContactMethods(): Promise<ContactMethod[]>;
  getEstimatedResponseTime(category: ContactNeed, priority: ContactPriority): string;
  
  update(id: string, contact: Partial<ContactInfo>): Promise<ContactInfo>;
  validateContactForm(data: ContactFormData): ContactFormValidationError[];
  submitContactForm(data: ContactFormData): Promise<ContactSubmissionResult>;
}