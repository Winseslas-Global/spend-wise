import { ContactInfo } from '../entities/ContactInfo';

export interface ContactInfoRepository {
  get(): Promise<ContactInfo>;
  update(contactInfo: Partial<ContactInfo>): Promise<ContactInfo>;
}
