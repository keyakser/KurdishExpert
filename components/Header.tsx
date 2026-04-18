import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { Language } from '../translations';

export const Header: React.FC = () => {
  const { t, theme, toggleTheme, language, setLanguage, user, setView, currentView } = useAppContext();
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  const navLinkClass = (viewName: string) => `
    text-[13px] tracking-wide transition-all cursor-pointer font-medium focus:outline-none focus:underline
    ${currentView === viewName 
      ? 'text-apple-text dark:text-white opacity-100' 
      : 'text-apple-gray hover:text-apple-text dark:hover:text-white opacity-80 hover:opacity-100'}
  `;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'ku', label: 'Kurmancî', flag: '☀️' },
    { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
    { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'it', label: 'Italiano', flag: '🇮🇹' },
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
    { code: 'ar', label: 'العربية', flag: '🇸🇦' },
    { code: 'fa', label: 'فارسی', flag: '🇮🇷' },
  ];

  const currentLangObj = languages.find(l => l.code === language) || languages[0];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/80 dark:bg-black/90 backdrop-blur-xl border-b border-zinc-200/50 dark:border-zinc-800 transition-colors duration-300 supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-black/80">
      <div className="max-w-[1200px] mx-auto px-6 h-[52px] flex items-center justify-between">
        
        {/* Logo */}
        <button 
          className="flex items-center group focus:outline-none focus:ring-2 focus:ring-apple-blue rounded-lg px-1" 
          onClick={() => setView('home')}
          aria-label="Kurmancî Expert Home"
        >
          <h1 className="text-lg font-semibold tracking-tight text-apple-text dark:text-white group-hover:opacity-80 transition-opacity">
            Kurmancî<span className="font-light text-apple-gray">Expert</span>
          </h1>
        </button>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
          <button 
            onClick={() => setView('home')} 
            className={navLinkClass('home')}
            aria-current={currentView === 'home' ? 'page' : undefined}
          >
            {t('navHome')}
          </button>
          <button 
            onClick={() => setView('pricing')} 
            className={navLinkClass('pricing')}
            aria-current={currentView === 'pricing' ? 'page' : undefined}
          >
            {t('navPricing')}
          </button>
           <button 
            onClick={() => setView('about')} 
            className={navLinkClass('about')}
            aria-current={currentView === 'about' ? 'page' : undefined}
          >
            {t('navAbout')}
          </button>
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-4">
          
          {/* Language Dropdown */}
          <div className="relative" ref={langMenuRef}>
            <button 
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              className="flex items-center gap-1 text-[11px] font-medium opacity-80 hover:opacity-100 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-apple-blue rounded-md px-2 py-1"
              aria-label="Select Language"
              aria-haspopup="true"
              aria-expanded={isLangMenuOpen}
            >
              <span aria-hidden="true">{currentLangObj.flag}</span>
              <span className="uppercase tracking-wider">{currentLangObj.code}</span>
            </button>
            
            {isLangMenuOpen && (
              <ul 
                className="absolute right-0 rtl:left-0 rtl:right-auto mt-3 w-40 bg-white/90 dark:bg-[#1c1c1e]/90 backdrop-blur-xl rounded-xl shadow-2xl border border-zinc-200 dark:border-zinc-700 overflow-hidden z-50 animate-fade-in py-1"
                role="menu"
                aria-label="Language options"
              >
                <div>
                  {languages.map((lang) => (
                    <li key={lang.code} role="none">
                      <button
                        onClick={() => {
                          setLanguage(lang.code);
                          setIsLangMenuOpen(false);
                        }}
                        className={`w-full text-left rtl:text-right px-4 py-2 text-[12px] flex items-center gap-3 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors focus:outline-none focus:bg-zinc-100 dark:focus:bg-zinc-800
                          ${language === lang.code ? 'text-apple-blue' : 'text-zinc-700 dark:text-zinc-300'}
                        `}
                        role="menuitem"
                        aria-current={language === lang.code ? 'true' : undefined}
                      >
                        <span className="text-sm" aria-hidden="true">{lang.flag}</span>
                        <span>{lang.label}</span>
                      </button>
                    </li>
                  ))}
                </div>
              </ul>
            )}
          </div>

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="opacity-70 hover:opacity-100 transition-all duration-200 hover:scale-110 p-1 focus:outline-none focus:ring-2 focus:ring-apple-blue rounded-full"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* Auth Controls - Minimalist */}
          {user ? (
             <button
              onClick={() => setView('profile')}
              className="w-7 h-7 rounded-full bg-apple-gray text-white flex items-center justify-center text-[10px] font-bold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-apple-gray"
              aria-label="User Profile"
            >
              {user.name.charAt(0).toUpperCase()}
            </button>
          ) : (
            <button 
              onClick={() => setView('login')}
              className="bg-apple-blue hover:bg-apple-blueHover text-white text-[12px] font-medium px-4 py-1.5 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-apple-blue"
              aria-label="Log in"
            >
              {t('login')}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};