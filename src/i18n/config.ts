import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import amharicTranslation from './locales/am.json';
import oromiffaTranslation from './locales/om.json';
import tigrignaTranslation from './locales/ti.json';
import englishTranslation from './locales/en.json';

const resources = {
  am: {
    translation: amharicTranslation
  },
  om: {
    translation: oromiffaTranslation
  },
  ti: {
    translation: tigrignaTranslation
  },
  en: {
    translation: englishTranslation
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // Default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // React already escapes values
    },
    react: {
      useSuspense: false
    }
  });

export default i18n;