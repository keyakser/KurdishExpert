
import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';

export const Pricing: React.FC = () => {
  const { t, setView } = useAppContext();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly' | 'lifetime'>('monthly');

  const CheckIcon = () => (
    <svg className="w-4 h-4 text-apple-blue flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
    </svg>
  );

  return (
    <div className="animate-fade-in py-16 px-6 max-w-[1100px] mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-5xl font-semibold text-apple-text dark:text-white mb-6 tracking-tight">
          {t('pricingTitle')}
        </h2>
        <p className="text-xl text-apple-gray mb-10 leading-relaxed font-light">
          {t('pricingSubtitle')}
        </p>

        {/* 3-Way Segmented Control */}
        <div className="inline-flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl relative">
          {/* Sliding background */}
          <div className="absolute inset-1 p-0.5 pointer-events-none">
             <div 
               className={`h-full w-1/3 bg-white dark:bg-zinc-600 rounded-lg shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)]
                    ${billingCycle === 'monthly' ? 'translate-x-0' : billingCycle === 'yearly' ? 'translate-x-[100%]' : 'translate-x-[200%]' }
               `}
             />
          </div>
          
          <button 
            onClick={() => setBillingCycle('monthly')}
            className={`relative z-10 w-28 py-2 rounded-lg text-sm font-medium transition-colors ${billingCycle === 'monthly' ? 'text-black dark:text-white' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
          >
            {t('monthly')}
          </button>
          <button 
             onClick={() => setBillingCycle('yearly')}
             className={`relative z-10 w-28 py-2 rounded-lg text-sm font-medium transition-colors ${billingCycle === 'yearly' ? 'text-black dark:text-white' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
          >
            {t('yearly')}
          </button>
          <button 
             onClick={() => setBillingCycle('lifetime')}
             className={`relative z-10 w-28 py-2 rounded-lg text-sm font-medium transition-colors ${billingCycle === 'lifetime' ? 'text-black dark:text-white' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
          >
            {t('lifetime')}
          </button>
        </div>
      </div>

      <div className="space-y-16">
        {/* Individual Plans - Grid Layout */}
        <section>
            <h3 className="text-2xl font-semibold text-apple-text dark:text-white mb-8 px-2">{t('individualPlans')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* FREE */}
                <div className="bg-white dark:bg-apple-darkCard rounded-3xl p-8 shadow-sm border border-zinc-100 dark:border-zinc-800 flex flex-col h-full hover:shadow-md transition-shadow">
                    <div className="mb-4">
                        <h4 className="text-lg font-semibold text-apple-text dark:text-white">{t('tierFree')}</h4>
                        <div className="flex items-baseline mt-4">
                            <span className="text-4xl font-bold text-apple-text dark:text-white">$0</span>
                        </div>
                    </div>
                    <div className="flex-grow space-y-4 mb-8">
                        <p className="text-sm font-medium text-apple-gray border-b border-zinc-100 dark:border-zinc-800 pb-2">{t('limitFree')}</p>
                        <div className="flex items-start gap-3 text-sm text-apple-text dark:text-zinc-300">
                             <CheckIcon />
                             <span>{t('featBasic')}</span>
                        </div>
                    </div>
                    <button className="w-full py-3 rounded-full bg-zinc-100 dark:bg-zinc-800 text-apple-text dark:text-white font-medium text-sm hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
                        {t('currentPlan')}
                    </button>
                </div>

                {/* PRO */}
                <div className="bg-white dark:bg-apple-darkCard rounded-3xl p-8 shadow-sm border border-apple-blue relative flex flex-col h-full hover:shadow-md transition-shadow transform md:-translate-y-2">
                    {billingCycle === 'yearly' && (
                        <div className="absolute top-4 right-4 bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-full">
                            {t('savePercent')} 33%
                        </div>
                    )}
                    {billingCycle === 'lifetime' && (
                        <div className="absolute top-4 right-4 bg-purple-100 text-purple-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                            {t('bestValue')}
                        </div>
                    )}
                    <div className="mb-4">
                        <h4 className="text-lg font-semibold text-apple-text dark:text-white">{t('tierPro')}</h4>
                        <div className="flex items-baseline mt-4">
                            <span className="text-4xl font-bold text-apple-text dark:text-white">
                                {billingCycle === 'monthly' ? '$4' : billingCycle === 'yearly' ? '$32' : '$99'}
                            </span>
                            <span className="text-apple-gray text-sm ml-1 font-normal">
                                {billingCycle === 'monthly' ? '/mo' : billingCycle === 'yearly' ? '/yr' : t('oneTime')}
                            </span>
                        </div>
                    </div>
                    <div className="flex-grow space-y-4 mb-8">
                         <p className="text-sm font-medium text-apple-gray border-b border-zinc-100 dark:border-zinc-800 pb-2">{t('limitPro')}</p>
                        <div className="flex items-start gap-3 text-sm text-apple-text dark:text-zinc-300">
                             <CheckIcon />
                             <span>{t('featBasic')}</span>
                        </div>
                        <div className="flex items-start gap-3 text-sm text-apple-text dark:text-zinc-300">
                             <CheckIcon />
                             <span>{t('featSynonyms')}</span>
                        </div>
                    </div>
                    <button className="w-full py-3 rounded-full bg-apple-blue hover:bg-apple-blueHover text-white font-medium text-sm transition-colors shadow-lg shadow-blue-500/30">
                        {billingCycle === 'lifetime' ? t('payOnce') : t('selectPlan')}
                    </button>
                </div>

                {/* PREMIUM */}
                <div className="bg-white dark:bg-apple-darkCard rounded-3xl p-8 shadow-sm border border-zinc-100 dark:border-zinc-800 flex flex-col h-full hover:shadow-md transition-shadow">
                    {billingCycle === 'yearly' && (
                        <div className="absolute top-4 right-4 bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-full">
                            {t('savePercent')} 17%
                        </div>
                    )}
                    <div className="mb-4">
                        <h4 className="text-lg font-semibold text-apple-text dark:text-white">{t('tierPremium')}</h4>
                        <div className="flex items-baseline mt-4">
                            <span className="text-4xl font-bold text-apple-text dark:text-white">
                                {billingCycle === 'monthly' ? '$10' : billingCycle === 'yearly' ? '$100' : '$249'}
                            </span>
                             <span className="text-apple-gray text-sm ml-1 font-normal">
                                {billingCycle === 'monthly' ? '/mo' : billingCycle === 'yearly' ? '/yr' : t('oneTime')}
                            </span>
                        </div>
                    </div>
                    <div className="flex-grow space-y-4 mb-8">
                         <p className="text-sm font-medium text-apple-gray border-b border-zinc-100 dark:border-zinc-800 pb-2">{t('limitPremium')}</p>
                         <div className="flex items-start gap-3 text-sm text-apple-text dark:text-zinc-300">
                             <CheckIcon />
                             <span>{t('featSynonyms')}</span>
                        </div>
                         <div className="flex items-start gap-3 text-sm text-apple-text dark:text-zinc-300">
                             <CheckIcon />
                             <span>{t('featTone')}</span>
                        </div>
                         <div className="flex items-start gap-3 text-sm text-apple-text dark:text-zinc-300">
                             <CheckIcon />
                             <span>{t('featFile')}</span>
                        </div>
                    </div>
                    <button className="w-full py-3 rounded-full bg-zinc-100 dark:bg-zinc-800 text-apple-text dark:text-white font-medium text-sm hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
                        {billingCycle === 'lifetime' ? t('payOnce') : t('selectPlan')}
                    </button>
                </div>
            </div>
        </section>

        {/* Corporate Plans - Bento/Grid Layout */}
        <section>
             <h3 className="text-2xl font-semibold text-apple-text dark:text-white mb-8 px-2">{t('corporatePlans')}</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 
                 {/* TEAM */}
                 <div className="bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h4 className="text-lg font-semibold text-apple-text dark:text-white mb-1">{t('tierTeam')}</h4>
                        <div className="flex items-baseline mb-3">
                             <span className="text-3xl font-bold text-apple-text dark:text-white">
                                {billingCycle === 'monthly' ? '$49' : billingCycle === 'yearly' ? '$499' : '$1,499'}
                            </span>
                             <span className="text-apple-gray text-xs ml-1 font-normal">
                                {billingCycle === 'monthly' ? '/mo' : billingCycle === 'yearly' ? '/yr' : t('oneTime')}
                            </span>
                        </div>
                        <p className="text-xs font-medium text-apple-gray mb-3">{t('limitTeam')}</p>
                         <div className="flex items-start gap-3 text-sm text-apple-text dark:text-zinc-300">
                             <CheckIcon />
                             <span>{t('featGlossary')}</span>
                        </div>
                    </div>
                    <button className="w-full md:w-auto py-2 px-6 rounded-full bg-white dark:bg-zinc-700 text-apple-text dark:text-white font-medium text-sm border border-zinc-200 dark:border-zinc-600 hover:bg-zinc-50 dark:hover:bg-zinc-600 transition-colors whitespace-nowrap">
                        {billingCycle === 'lifetime' ? t('payOnce') : t('selectPlan')}
                    </button>
                 </div>

                 {/* ENTERPRISE */}
                 <div className="bg-black dark:bg-white rounded-3xl p-8 border border-transparent flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-white dark:text-black shadow-xl">
                    <div>
                        <h4 className="text-lg font-semibold mb-1">{t('tierEnterprise')}</h4>
                         <div className="flex items-baseline mb-3">
                             <span className="text-3xl font-bold">
                                {billingCycle === 'lifetime' ? '' : (billingCycle === 'monthly' ? '$199' : '$1999')}
                            </span>
                            {billingCycle === 'lifetime' ? (
                                <span className="text-xl font-bold text-white/90 dark:text-black/90">
                                    {t('customLicense')}
                                </span>
                            ) : (
                                <span className="text-white/60 dark:text-black/60 text-xs ml-1 font-normal">
                                   /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                               </span>
                            )}
                        </div>
                        <p className="text-xs font-medium text-white/60 dark:text-black/60 mb-3">{t('limitEnterprise')}</p>
                         <div className="flex items-start gap-3 text-sm">
                             <svg className="w-4 h-4 text-white dark:text-apple-blue flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                             </svg>
                             <span>{t('featApi')} & {t('featFineTune')}</span>
                        </div>
                    </div>
                    <button 
                        onClick={() => setView('demo')}
                        className="w-full md:w-auto py-2 px-6 rounded-full bg-white dark:bg-apple-blue text-black dark:text-white font-medium text-sm hover:bg-zinc-100 dark:hover:bg-apple-blueHover transition-colors whitespace-nowrap"
                    >
                        {t('requestDemo')}
                    </button>
                 </div>

             </div>
        </section>
      </div>
    </div>
  );
};
