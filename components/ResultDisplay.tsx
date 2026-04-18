
import React from 'react';
import { AnalysisResult } from '../types';
import { useAppContext } from '../contexts/AppContext';

interface ResultDisplayProps {
  result: AnalysisResult;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  const { t } = useAppContext();

  if (!result.isValidKurdish) {
    return (
      <div className="bg-red-50/50 dark:bg-red-900/10 rounded-2xl p-6 border border-red-100 dark:border-red-900/30 backdrop-blur-sm">
        <h2 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-2">
          {t('inputIssue')}
        </h2>
        <p className="text-red-800 dark:text-red-200/80">{result.advice}</p>
      </div>
    );
  }

  const handleCopyAll = () => {
    const allContent = [
      `${t('correctionTitle')}:`,
      result.correctedText,
      `\n${t('changesTitle')}:`,
      result.changesMade.map(c => `- ${c}`).join('\n'),
      `\n${t('alternativesTitle')}:`,
      result.alternatives.map(a => `- ${a}`).join('\n'),
      result.advice ? `\n${t('adviceTitle')}:\n${result.advice}` : ''
    ].join('\n');

    navigator.clipboard.writeText(allContent);
  };

  const handleDownload = () => {
    const allContent = [
      `${t('correctionTitle')}:`,
      result.correctedText,
      `\n${t('changesTitle')}:`,
      result.changesMade.map(c => `- ${c}`).join('\n'),
      `\n${t('alternativesTitle')}:`,
      result.alternatives.map(a => `- ${a}`).join('\n'),
      result.advice ? `\n${t('adviceTitle')}:\n${result.advice}` : ''
    ].join('\n');

    const blob = new Blob([allContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kurmanci-result-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-4 animate-slide-up">
      {/* Header with Copy All and Download */}
      <div className="flex justify-end gap-2">
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 px-4 py-1.5 rounded-full shadow-sm transition-all text-xs font-medium border border-zinc-200 dark:border-zinc-700"
            title={t('downloadTxt')}
          >
             <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
             </svg>
             <span className="hidden sm:inline">{t('downloadTxt')}</span>
          </button>
          
          <button 
            onClick={handleCopyAll}
            className="flex items-center gap-2 bg-apple-blue hover:bg-apple-darkBlue text-white px-4 py-1.5 rounded-full shadow-sm hover:shadow-md transition-all text-xs font-medium"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
            </svg>
            {t('copyAll')}
          </button>
      </div>

      {/* Corrected Text Card */}
      <div className="bg-white dark:bg-[#1c1c1e] rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="bg-zinc-50 dark:bg-[#2c2c2e] px-5 py-3 flex justify-between items-center border-b border-zinc-100 dark:border-zinc-700/50">
          <h2 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">
            {t('correctionTitle')}
          </h2>
          <button 
            onClick={() => navigator.clipboard.writeText(result.correctedText)}
            className="text-apple-blue hover:text-apple-darkBlue text-xs font-medium"
          >
            {t('copy')}
          </button>
        </div>
        <div className="p-6">
          <p className="text-lg text-black dark:text-white leading-relaxed font-medium whitespace-pre-wrap font-serif">
            {result.correctedText}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {/* Changes Made */}
        <div className="bg-zinc-50 dark:bg-[#1c1c1e] rounded-2xl p-5 border border-zinc-100 dark:border-zinc-800">
          <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-3">
            {t('changesTitle')}
          </h3>
          <ul className="space-y-2">
            {result.changesMade.map((change, index) => (
              <li key={index} className="flex items-start text-sm text-zinc-700 dark:text-zinc-300">
                <span className="text-apple-blue mr-2 mt-1.5 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0"></span>
                {change}
              </li>
            ))}
          </ul>
        </div>

        {/* Alternatives */}
        <div className="bg-zinc-50 dark:bg-[#1c1c1e] rounded-2xl p-5 border border-zinc-100 dark:border-zinc-800">
          <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-3">
            {t('alternativesTitle')}
          </h3>
          <ul className="space-y-2">
            {result.alternatives.map((alt, index) => (
              <li key={index} className="text-sm p-2.5 bg-white dark:bg-[#2c2c2e] rounded-lg text-zinc-700 dark:text-zinc-300 italic border border-zinc-100 dark:border-black shadow-sm">
                "{alt}"
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Word of Advice */}
      {result.advice && (
        <div className="bg-amber-50 dark:bg-yellow-900/10 rounded-2xl p-5 border border-amber-100 dark:border-yellow-900/20">
          <h3 className="text-xs font-semibold text-amber-600 dark:text-amber-500 uppercase tracking-wide mb-2">
            {t('adviceTitle')}
          </h3>
          <p className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed">
            {result.advice}
          </p>
        </div>
      )}
    </div>
  );
};
