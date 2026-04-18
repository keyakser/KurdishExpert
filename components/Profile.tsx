
import React, { useEffect, useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { Language } from '../translations';
import { HistoryItem } from '../types';

export const Profile: React.FC = () => {
  const { user, logout, t, language, setView, history, clearHistory } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const langLabels: Record<Language, string> = {
    en: 'English',
    ku: 'Kurmancî',
    tr: 'Türkçe',
    de: 'Deutsch',
    fr: 'Français',
    es: 'Español',
    it: 'Italiano',
    ru: 'Русский',
    ar: 'العربية',
    fa: 'فارسی'
  };

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      setView('login');
    }
  }, [user, setView]);

  if (!user) return null;

  const filteredHistory = history.filter(item => 
    item.originalText.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.result.correctedText.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString(language, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleClearHistory = () => {
    if (window.confirm(t('confirmClearHistory'))) {
      clearHistory();
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in py-8 space-y-8">
      {/* Profile Card */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-700 transition-colors">
        
        {/* Header / Banner */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 px-8 py-10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-white/5 opacity-30">
            {/* Abstract pattern overlay */}
            <svg className="w-full h-full opacity-20" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M0 40L40 0H20L0 20M40 40V20L20 40" stroke="white" strokeWidth="2" fill="none"/>
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white text-4xl font-bold border-4 border-white/30 shadow-2xl mb-4">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">{user.name}</h2>
            <p className="text-indigo-100 font-medium mt-1">{user.email}</p>
            <span className="mt-3 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold text-white border border-white/20 uppercase tracking-wider">
              {t('individual')} Plan
            </span>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-8">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-6 border-b border-slate-100 dark:border-slate-700 pb-2">
            Account Details
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-700">
              <span className="block text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">
                {t('language')}
              </span>
              <span className="text-slate-800 dark:text-white font-semibold">
                {langLabels[language]}
              </span>
            </div>
            
             <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-700">
              <span className="block text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">
                Status
              </span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Active
              </span>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 font-medium py-3 rounded-xl transition-colors border border-transparent hover:border-red-200 dark:hover:border-red-800"
          >
            {t('logout')}
          </button>
        </div>
      </div>

      {/* History Section */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-700 transition-colors">
        <div className="p-8 border-b border-slate-100 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
                {t('history')}
              </h3>
              {history.length > 0 && (
                <button 
                    onClick={handleClearHistory}
                    className="text-xs text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 font-medium px-3 py-1 bg-red-50 dark:bg-red-900/20 rounded-full transition-colors border border-red-100 dark:border-red-900/30"
                >
                    {t('clearHistory')}
                </button>
              )}
          </div>
          <div className="relative">
            <input 
              type="text" 
              placeholder={t('searchHistory')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-apple-blue dark:text-white w-full md:w-64 transition-all"
            />
            <svg className="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-700">
          {filteredHistory.length > 0 ? (
            filteredHistory.map((item) => (
              <div key={item.id} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                <div 
                  className="flex justify-between items-start cursor-pointer"
                  onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                >
                  <div className="flex-1 pr-4">
                    <p className="text-xs text-slate-400 mb-1">{formatDate(item.timestamp)}</p>
                    <p className="font-medium text-slate-800 dark:text-slate-200 line-clamp-1">{item.result.correctedText}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-1 italic">"{item.originalText}"</p>
                  </div>
                  <button className="text-slate-400 hover:text-apple-blue transition-colors">
                     <svg className={`w-5 h-5 transform transition-transform ${expandedId === item.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                     </svg>
                  </button>
                </div>

                {expandedId === item.id && (
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 animate-fade-in">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg">
                        <span className="text-xs font-bold text-slate-500 uppercase">{t('original')}</span>
                        <p className="text-sm mt-1 text-slate-700 dark:text-slate-300">{item.originalText}</p>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                        <span className="text-xs font-bold text-green-600 uppercase">{t('correctionTitle')}</span>
                        <p className="text-sm mt-1 text-slate-700 dark:text-slate-300 font-medium">{item.result.correctedText}</p>
                      </div>
                    </div>
                    {item.result.changesMade.length > 0 && (
                      <div className="mt-4">
                         <span className="text-xs font-bold text-slate-500 uppercase">{t('changesTitle')}</span>
                         <ul className="mt-2 space-y-1">
                           {item.result.changesMade.map((change, idx) => (
                             <li key={idx} className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2">
                               <span className="w-1.5 h-1.5 rounded-full bg-apple-blue mt-1.5 flex-shrink-0"></span>
                               {change}
                             </li>
                           ))}
                         </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))
          ) : (
             <div className="p-12 text-center text-slate-400">
               <svg className="w-12 h-12 mx-auto mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
               <p>{t('noHistory')}</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};