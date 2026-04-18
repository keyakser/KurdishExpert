
import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { Pricing } from './Pricing';
import { Analyzer } from './Analyzer';

// Simple SVG Icons
const GlobeIcon = () => (
  <svg className="w-8 h-8 text-apple-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ExportIcon = () => (
  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

const HistoryIcon = () => (
  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const MoonIcon = () => (
  <svg className="w-8 h-8 text-slate-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

export const Landing: React.FC = () => {
  const { t } = useAppContext();

  const testimonials = [
    {
      name: "Dr. Serhat Y.",
      role: "Linguistics Professor",
      quote: "The only tool that correctly handles the complex ergativity of Northern Kurdish. It has become essential for my academic work.",
      initial: "S"
    },
    {
      name: "Dilan K.",
      role: "Journalist",
      quote: "Writing articles in standard Hawar used to take me hours of proofreading. Kurmancî Expert does it in seconds with incredible accuracy.",
      initial: "D"
    },
    {
      name: "Baran M.",
      role: "Student",
      quote: "I grew up in the diaspora and my grammar was weak. This tool doesn't just correct me; it teaches me why I was wrong.",
      initial: "B"
    }
  ];

  const features = [
    {
      icon: <GlobeIcon />,
      title: t('landingFeatMulti'),
      desc: t('landingFeatMultiDesc')
    },
    {
      icon: <ExportIcon />,
      title: t('landingFeatExport'),
      desc: t('landingFeatExportDesc')
    },
    {
      icon: <HistoryIcon />,
      title: t('landingFeatHistory'),
      desc: t('landingFeatHistoryDesc')
    },
    {
      icon: <MoonIcon />,
      title: t('landingFeatDark'),
      desc: t('landingFeatDarkDesc')
    }
  ];

  return (
    <div className="flex flex-col animate-fade-in bg-apple-bg dark:bg-apple-darkBg min-h-screen">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-start text-center pt-24 pb-20 px-4 md:px-6 w-full max-w-[1200px] mx-auto">
        <h1 className="text-6xl md:text-8xl font-semibold tracking-tighter text-apple-text dark:text-white mb-6 leading-[1.0]">
          {t('heroTitle')}
        </h1>
        
        <p className="text-xl md:text-2xl text-apple-gray font-light mb-12 max-w-2xl leading-relaxed tracking-tight">
          {t('heroSubtitle')}
        </p>
        
        {/* The Tool is Centrally Focused in the Hero */}
        <div className="w-full">
            <Analyzer />
        </div>
      </div>

      {/* Feature Highlights Section */}
      <div className="bg-white dark:bg-black py-20 border-t border-zinc-200 dark:border-zinc-900">
        <div className="max-w-[1100px] mx-auto px-6">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {features.map((feat, index) => (
                <div key={index} className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
                  <div className="mb-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded-full">
                    {feat.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-black dark:text-white mb-2">{feat.title}</h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">{feat.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Guide Section (Moved from Guide Page) */}
      <div className="bg-zinc-50 dark:bg-[#1c1c1e] py-24 border-t border-zinc-200 dark:border-zinc-900">
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-apple-text dark:text-white mb-4 tracking-tight">
              {t('guideTitle')}
            </h2>
            <p className="text-xl text-apple-gray font-light">
              {t('guideSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
                { title: t('step1Title'), desc: t('step1Desc'), num: '01' },
                { title: t('step2Title'), desc: t('step2Desc'), num: '02' },
                { title: t('step3Title'), desc: t('step3Desc'), num: '03' }
            ].map((step, idx) => (
                <div key={idx} className="bg-white dark:bg-black/50 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 relative overflow-hidden group shadow-sm">
                    <span className="text-6xl font-bold text-zinc-100 dark:text-zinc-800 absolute -top-4 -right-4 opacity-50">{step.num}</span>
                    <h3 className="text-xl font-semibold text-black dark:text-white mb-4 relative z-10 mt-4">{step.title}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed relative z-10">
                        {step.desc}
                    </p>
                </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-white dark:bg-black py-24 border-t border-zinc-200 dark:border-zinc-900">
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-apple-text dark:text-white mb-4 tracking-tight">
              {t('testimonialsTitle')}
            </h2>
            <p className="text-xl text-apple-gray font-light">
              {t('testimonialsSubtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((item, index) => (
              <div key={index} className="bg-zinc-50 dark:bg-[#1c1c1e] p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-apple-blue/10 dark:bg-apple-blue/20 flex items-center justify-center text-apple-blue font-bold text-lg">
                    {item.initial}
                  </div>
                  <div>
                    <h4 className="font-semibold text-apple-text dark:text-white">{item.name}</h4>
                    <p className="text-xs text-apple-gray uppercase tracking-wider font-medium">{item.role}</p>
                  </div>
                </div>
                <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="bg-zinc-50 dark:bg-[#1c1c1e] py-24 border-t border-zinc-200 dark:border-zinc-900">
        <Pricing />
      </div>
    </div>
  );
};
