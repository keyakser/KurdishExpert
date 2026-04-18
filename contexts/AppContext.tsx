import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, Language } from '../translations';
import { HistoryItem } from '../types';

interface User {
  name: string;
  email: string;
}

export type ViewState = 'home' | 'tool' | 'pricing' | 'login' | 'signup' | 'profile' | 'about' | 'demo';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations['en']) => string;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  user: User | null;
  login: (name: string, email: string) => void;
  logout: () => void;
  currentView: ViewState;
  setView: (view: ViewState) => void;
  history: HistoryItem[];
  addToHistory: (item: HistoryItem) => void;
  clearHistory: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Language State
  const [language, setLanguageState] = useState<Language>('en');

  // Theme State
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Auth State
  const [user, setUser] = useState<User | null>(null);

  // View State
  const [currentView, setView] = useState<ViewState>('home');

  // History State
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Initialize
  useEffect(() => {
    // Load persisted state
    const savedLang = localStorage.getItem('app_lang') as Language;
    if (savedLang) setLanguageState(savedLang);

    const savedTheme = localStorage.getItem('app_theme') as 'light' | 'dark';
    if (savedTheme) setTheme(savedTheme);
    else if (window.matchMedia('(prefers-color-scheme: dark)').matches) setTheme('dark');

    const savedUser = localStorage.getItem('app_user');
    if (savedUser) setUser(JSON.parse(savedUser));

    const savedHistory = localStorage.getItem('app_history');
    if (savedHistory) setHistory(JSON.parse(savedHistory));
  }, []);

  // Effects
  useEffect(() => {
    localStorage.setItem('app_lang', language);
    // Handle RTL
    const isRtl = ['ar', 'fa'].includes(language);
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem('app_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Persist History when it changes
  useEffect(() => {
    localStorage.setItem('app_history', JSON.stringify(history));
  }, [history]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const login = (name: string, email: string) => {
    const newUser = { name, email };
    setUser(newUser);
    localStorage.setItem('app_user', JSON.stringify(newUser));
    setView('home');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('app_user');
    setView('home');
  };

  const addToHistory = (item: HistoryItem) => {
    setHistory(prev => [item, ...prev].slice(0, 50)); // Keep last 50 items
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const t = (key: keyof typeof translations['en']) => {
    // Fallback to English if key is missing in target language
    // Using any cast to bypass strict shape check during incremental updates
    return (translations[language] as any)[key] || translations['en'][key] || key;
  };

  return (
    <AppContext.Provider value={{ 
      language, setLanguage, t, 
      theme, toggleTheme, 
      user, login, logout,
      currentView, setView,
      history, addToHistory, clearHistory
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
