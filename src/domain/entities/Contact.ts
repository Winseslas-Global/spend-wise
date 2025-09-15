import { ReactNode } from "react";

export type ContactNeed = 'freeDemo' | 'general' | 'support' | 'sales' | 'partnership' | 'technical' | 'billing' | 'other';
export type ContactPriority = 'low' | 'medium' | 'high' | 'urgent';
export type ContactFormStatus = 'idle' | 'submitting' | 'success' | 'error';

export interface ContactFormData {
    firstName: string;
    lastName: string;
    business: string;
    email: string;
    phone?: string;
    company?: string;
    subject: string;
    message: string;
    need: ContactNeed;
    priority: ContactPriority;
    consent: boolean;
}

export interface ContactFormValidationError {
    field: keyof ContactFormData;
    message: string;
}

export interface ContactSubmissionResult {
    success: boolean;
    message: string;
    ticketId?: string;
    estimatedResponseTime?: string;
}

export interface ContactInfo {
    id: string;
    address: {
        street: string;
        city: string;
        postalCode: string;
        country: string;
    };
    phone: string;
    email: string;
    businessHours: {
        weekdays: string;
        weekends?: string;
    };
    emergencyContact?: string;
}

export interface ContactMethod {
    id: string;
    name: string;
    icon: ReactNode;
    description: string;
    availability: string;
    responseTime: string;
    isActive: boolean;
}

// export const getContactNeedOptions = (t: (key: string) => string) => CONTACT_NEEDS.map(need => ({ value: need, label: getContactNeedLabel(need, t) }));
// export const getContactPriorityOptions = (t: (key: string) => string) => CONTACT_PRIORITIES.map(priority => ({ value: priority, label: getContactPriorityLabel(priority, t) }));
// export const getContactFormStatusOptions = (t: (key: string) => string) => CONTACT_FORM_STATUSES.map(status => ({ value: status, label: getContactFormStatusLabel(status, t) }));
// export const isValidContactNeed = (value: string): value is ContactNeed => CONTACT_NEEDS.includes(value as ContactNeed);
// export const isValidContactPriority = (value: string): value is ContactPriority => CONTACT_PRIORITIES.includes(value as ContactPriority);
// export const isValidContactFormStatus = (value: string): value is ContactFormStatus => CONTACT_FORM_STATUSES.includes(value as ContactFormStatus);