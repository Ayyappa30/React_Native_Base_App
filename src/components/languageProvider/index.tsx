import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import {useTranslation} from 'react-i18next';

// Define Context Type
interface LanguageContextType {
  language: string;
  changeLanguage: (lng: string) => Promise<void>;
}

// Create Context
const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  children,
}) => {
  const {i18n} = useTranslation();
  const [language, setLanguage] = useState<string>(i18n.language);

  // Load stored language preference
  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const storedLang = await AsyncStorage.getItem('appLanguage');
        if (storedLang) {
          i18n.changeLanguage(storedLang);
          setLanguage(storedLang);
        }
      } catch (error) {
        console.error('Failed to load language:', error);
      }
    };
    loadLanguage();
  }, []);

  // Function to change language
  const changeLanguage = async (lng: string) => {
    try {
      await i18n.changeLanguage(lng);
      setLanguage(lng);
      await AsyncStorage.setItem('appLanguage', lng);
    } catch (error) {
      console.error('Failed to change language:', error);
    }
  };

  const contextValue = React.useMemo(
    () => ({language, changeLanguage}),
    [language, changeLanguage],
  );

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom Hook to use Language Context
export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
