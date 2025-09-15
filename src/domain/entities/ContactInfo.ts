export interface ContactInfo {
  id: number;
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
    weekends: string;
  };
  emergencyContact: string;
}
