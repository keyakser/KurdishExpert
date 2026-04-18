
import React, { useState } from 'react';
import { InputArea } from './InputArea';
import { ResultDisplay } from './ResultDisplay';
import { analyzeText } from '../services/geminiService';
import { AnalysisResult } from '../types';
import { useAppContext } from '../contexts/AppContext';

export const Analyzer: React.FC = () => {
  const { t, addToHistory, user } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (text: string) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeText(text);
      setResult(data);
      
      // Save to history if valid
      if (data.isValidKurdish) {
        addToHistory({
          id: Date.now().toString(),
          timestamp: Date.now(),
          originalText: text,
          result: data
        });
      }

    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto animate-slide-up">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left Column: Input */}
        <div className="space-y-4 w-full">
          <InputArea onAnalyze={handleAnalyze} loading={loading} />
          
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-300 p-4 rounded-xl shadow-sm transition-colors text-center" role="alert">
              <p className="font-semibold">{t('error')}</p>
              <p className="text-sm">{error}</p>
            </div>
          )}
        </div>

        {/* Right Column: Results */}
        <div className="w-full">
          {result ? (
            <ResultDisplay result={result} />
          ) : (
            <div className="hidden lg:flex h-full min-h-[240px] border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl items-center justify-center text-zinc-400 dark:text-zinc-600 bg-zinc-50/50 dark:bg-black/20">
              <div className="text-center">
                <svg className="w-10 h-10 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                <p className="text-sm font-medium">{t('resultsPlaceholder')}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
