import { ContactInfo } from '../entities/ContactInfo';
import { ContactInfoRepository } from '../repositories/ContactInfoRepository';

export class ContactInfoUseCases {
  constructor(private contactInfoRepository: ContactInfoRepository) {}

  async getContactInfo(): Promise<ContactInfo> {
    return this.contactInfoRepository.get();
  }

  async updateContactInfo(contactInfo: Partial<ContactInfo>): Promise<ContactInfo> {
    return this.contactInfoRepository.update(contactInfo);
  }
}
