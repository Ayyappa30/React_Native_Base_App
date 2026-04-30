import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './en.json';
import ms from './ms.json';

// Function to get the stored language preference
const getStoredLanguage = async () => {
  try {
    const storedLang = await AsyncStorage.getItem('appLanguage');
    return storedLang ?? 'en'; // Default to English
  } catch (error) {
    console.error('Error loading language:', error);
    return 'en';
  }
};

// Initialize i18next
i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ms: { translation: ms },
    },
    lng: 'en', // Default language
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

// Load stored language on app start
getStoredLanguage().then((lang) => i18n.changeLanguage(lang));

export default i18n;
