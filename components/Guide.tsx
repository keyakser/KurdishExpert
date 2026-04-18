import React from 'react';
import { useAppContext } from '../contexts/AppContext';

export const Guide: React.FC = () => {
  const { t, setView } = useAppContext();

  return (
    <div className="animate-fade-in max-w-[980px] mx-auto py-20 px-6">
      {/* Hero */}
      <div className="text-center mb-24">
        <h2 className="text-5xl font-semibold text-black dark:text-white mb-6 tracking-tight">
          {t('guideTitle')}
        </h2>
        <p className="text-2xl text-apple-gray font-light">
          {t('guideSubtitle')}
        </p>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {[
            { title: t('step1Title'), desc: t('step1Desc'), num: '01' },
            { title: t('step2Title'), desc: t('step2Desc'), num: '02' },
            { title: t('step3Title'), desc: t('step3Desc'), num: '03' }
        ].map((step, idx) => (
            <div key={idx} className="bg-zinc-50 dark:bg-[#1c1c1e] rounded-3xl p-8 border border-zinc-100 dark:border-zinc-800 relative overflow-hidden group">
                <span className="text-6xl font-bold text-zinc-200 dark:text-zinc-800 absolute -top-4 -right-4 opacity-50">{step.num}</span>
                <h3 className="text-xl font-semibold text-black dark:text-white mb-4 relative z-10 mt-4">{step.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed relative z-10">
                    {step.desc}
                </p>
            </div>
        ))}
      </div>

      {/* Pro Tip Section */}
      <div className="bg-black dark:bg-[#1c1c1e] rounded-3xl p-10 md:p-16 text-white text-center shadow-2xl">
        <h3 className="text-2xl font-semibold mb-4 flex items-center justify-center gap-2">
            {t('adviceTitle')}
        </h3>
        <p className="text-zinc-400 text-lg mb-8 max-w-xl mx-auto">
            {t('guideTip')}
        </p>
        <button 
        onClick={() => setView('tool')}
        className="px-8 py-3 bg-white text-black hover:bg-zinc-200 font-medium rounded-full transition-colors"
        >
        {t('startNow')}
        </button>
      </div>
    </div>
  );
};