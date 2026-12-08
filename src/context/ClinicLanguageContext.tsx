import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export type ClinicLanguage = 'en' | 'kn';

interface ClinicLanguageContextValue {
  lang: ClinicLanguage;
  setLang: (lang: ClinicLanguage) => void;
  toggleLang: () => void;
  t: <T>(en: T, kn: T) => T;
}

const STORAGE_KEY = 'sanmati_clinic_lang';

const ClinicLanguageContext = createContext<ClinicLanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  toggleLang: () => {},
  t: (en) => en,
});

export function ClinicLanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<ClinicLanguage>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'kn' ? 'kn' : 'en';
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'kn' ? 'kn' : 'en';
    }
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, lang);
    }
  }, [lang]);

  const setLang = (next: ClinicLanguage) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'en' ? 'kn' : 'en'));
  const t = <T,>(en: T, kn: T): T => (lang === 'kn' ? kn : en);

  return (
    <ClinicLanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </ClinicLanguageContext.Provider>
  );
}

export function useClinicLanguage() {
  return useContext(ClinicLanguageContext);
}
