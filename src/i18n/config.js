import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Simple translations
const resources = {
  en: {
    translation: {
      welcome: 'Welcome to our Barber Shop',
      bookNow: 'Book Now',
      loyaltyProgram: 'Loyalty Program'
    }
  },
  am: {
    translation: {
      welcome: 'ወደ ፀጉር ቤታችን እንኳን በደህና መጡ',
      bookNow: 'አሁን ቀጠሮ ያስይዙ',
      loyaltyProgram: 'የታማኝነት ፕሮግራም'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;