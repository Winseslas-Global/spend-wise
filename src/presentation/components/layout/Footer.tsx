import { useEffect, useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LanguageSelector from '../common/LanguageSelector';
import { useNavigate } from 'react-router-dom';
import { ContactInfo } from '../../../domain/entities/ContactInfo';
import { ContactInfoUseCases } from '../../../domain/usecases/ContactInfoUseCases';
import { ApiContactInfoRepository } from '../../../infrastructure/repositories/ApiContactInfoRepository';

export const Footer = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const startYear = 2025;
  const currentYear: number = new Date().getFullYear();
  const displayYear: string = startYear < currentYear ? `${startYear} - ${currentYear}` : `${currentYear}`;

  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);

  useEffect(() => {
    const contactInfoRepository = new ApiContactInfoRepository();
    const contactInfoUseCases = new ContactInfoUseCases(contactInfoRepository);

    contactInfoUseCases.getContactInfo().then(setContactInfo);
  }, []);

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold mb-4">
              <span className="text-green-600">Spend</span>
              <span className="text-orange-500">Wise</span>
            </div>
            <p className="text-gray-400 mb-4">
              {t('presentation.components.layout.Footer.description', 'Take control of your finances with SpendWise. A complete solution to manage your expenses and optimize your budget.')}
            </p>
            <div className="mt-4">
              <LanguageSelector
                formClassName="flex items-center space-x-2"
                labelClassName="text-sm text-gray-400"
                selectClassName="relative"
              />
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t('presentation.components.layout.Footer.features.title', 'Features')}</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">{t('presentation.components.layout.Footer.features.expenseTracking', 'Expense tracking')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('presentation.components.layout.Footer.features.budgeting', 'Budgeting')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('presentation.components.layout.Footer.features.advancedAnalytics', 'Advanced analytics')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t('presentation.components.layout.Footer.support.title', 'Support')}</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors" onClick={() => navigate('/help-center')}>{t('presentation.components.layout.Footer.support.helpCenter', 'Help Center')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors" onClick={() => navigate('/documentation')}>{t('presentation.components.layout.Footer.support.documentation', 'Documentation')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors" onClick={() => navigate('/contact')}>{t('presentation.components.layout.Footer.support.contactUs', 'Contact Us')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t('presentation.components.layout.Footer.contact.title', 'Contact')}</h4>
            {contactInfo && (
              <div className="space-y-3 text-gray-400">
                <div className="flex items-center">
                  <Phone className="h-5 w-5 mr-3" />
                  <span>{contactInfo.phone}</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 mr-3" />
                  <span>{contactInfo.email}</span>
                </div>
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 mr-3 mt-0.5" />
                  <span>{contactInfo.address.street}<br />{contactInfo.address.city}, {contactInfo.address.country}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
          {t('presentation.components.layout.Footer.copyright', { displayYear: displayYear })}
          </p>
        </div>
      </div>
    </footer>
  );
};