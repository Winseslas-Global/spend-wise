import { ContactInfo } from '../../domain/entities/ContactInfo';
import { ContactInfoRepository } from '../../domain/repositories/ContactInfoRepository';
import { apiClient } from '../api/apiClient';

export class ApiContactInfoRepository implements ContactInfoRepository {
  async get(): Promise<ContactInfo> {
    return apiClient.getContactInfo();
  }

  async update(contactInfo: Partial<ContactInfo>): Promise<ContactInfo> {
    return apiClient.updateContactInfo(contactInfo);
  }
}
