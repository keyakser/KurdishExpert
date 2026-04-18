import React from 'react';
import { useAppContext } from '../contexts/AppContext';

export const About: React.FC = () => {
  const { t } = useAppContext();

  return (
    <div className="animate-fade-in max-w-[800px] mx-auto py-20 px-6">
      <div className="text-center mb-20">
        <h2 className="text-5xl font-semibold text-black dark:text-white mb-6 tracking-tight">
          {t('navAbout')}
        </h2>
      </div>

      <div className="mb-20">
        <h3 className="text-2xl font-semibold text-black dark:text-white mb-6">
          {t('aboutTitle')}
        </h3>
        <p className="text-xl text-zinc-600 dark:text-zinc-300 leading-relaxed mb-8 font-light">
          {t('aboutText')}
        </p>
        <p className="text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
           {t('aboutDetailedText')}
        </p>
      </div>

      <div className="bg-zinc-100 dark:bg-[#1c1c1e] rounded-3xl p-10 md:p-16 text-center">
          <h3 className="text-2xl font-semibold mb-4 text-black dark:text-white">{t('aboutTeam')}</h3>
          <p className="text-zinc-500 dark:text-zinc-400 text-lg mb-10 max-w-lg mx-auto">
            {t('aboutTeamDesc')}
          </p>
          <div className="flex justify-center -space-x-4">
            <div className="w-14 h-14 rounded-full border-4 border-zinc-100 dark:border-[#1c1c1e] bg-zinc-300 flex items-center justify-center text-zinc-600 font-bold">A</div>
            <div className="w-14 h-14 rounded-full border-4 border-zinc-100 dark:border-[#1c1c1e] bg-zinc-400 flex items-center justify-center text-zinc-700 font-bold">B</div>
            <div className="w-14 h-14 rounded-full border-4 border-zinc-100 dark:border-[#1c1c1e] bg-zinc-500 flex items-center justify-center text-zinc-800 font-bold">C</div>
          </div>
      </div>
    </div>
  );
};