
import React, { useState, useRef } from 'react';
import { useAppContext } from '../contexts/AppContext';
import mammoth from "mammoth";

interface InputAreaProps {
  onAnalyze: (text: string) => void;
  loading: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ onAnalyze, loading }) => {
  const [text, setText] = useState('');
  const [isReading, setIsReading] = useState(false);
  const { t } = useAppContext();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAnalyze(text);
    }
  };

  const handleScroll = () => {
    if (textareaRef.current && backdropRef.current) {
      backdropRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsReading(true);
    const reader = new FileReader();

    reader.onload = async (event) => {
      try {
        const arrayBuffer = event.target?.result as ArrayBuffer;
        if (arrayBuffer) {
           const result = await mammoth.extractRawText({ arrayBuffer });
           setText(result.value);
        }
      } catch (error) {
        console.error("Error reading .docx file:", error);
        alert("Failed to read the .docx file.");
      } finally {
        setIsReading(false);
        // Reset file input so same file can be selected again
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };

    reader.readAsArrayBuffer(file);
  };

  const generateHighlights = (text: string) => {
    if (!text) return ' ';

    let escaped = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    const pronounsRegex = /\b(Ez|Min|Tu|Te|Ew|Wî|Wê|Em|Me|Hûn|We|Wan)\b/gi;
    const prepositionsRegex = /\b(li|ji|bi|bo|ser|bin|nav|ber|pişt|da|de|ra|re|ve)\b/gi;
    const suffixRegex = /([\wçşığüö]+)(ê|î|a|ên|an)\b/g;

    escaped = escaped.replace(suffixRegex, '$1<span class="text-green-600 dark:text-green-400 font-medium">$2</span>');
    escaped = escaped.replace(pronounsRegex, '<span class="text-blue-600 dark:text-blue-400 font-medium">$&</span>');
    escaped = escaped.replace(prepositionsRegex, '<span class="text-orange-600 dark:text-orange-400 font-medium">$&</span>');

    return escaped + '<br/>'; 
  };

  return (
    <div className="bg-white dark:bg-[#1c1c1e] rounded-2xl shadow-sm p-1 border border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
      <div className="p-4 border-b border-zinc-100 dark:border-zinc-800/50 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-black dark:text-white flex items-center gap-2">
          {t('inputLabel')}
        </h2>
        
        <div className="flex items-center gap-4">
            <div className="flex gap-3 text-[10px] uppercase font-semibold tracking-wider opacity-70">
                <span className="text-blue-600 dark:text-blue-400 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-current"></span>Pronoun</span>
                <span className="text-green-600 dark:text-green-400 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-current"></span>Suffix</span>
            </div>
            
             <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept=".docx"
                className="hidden"
            />
            <button
                onClick={() => fileInputRef.current?.click()}
                disabled={loading || isReading}
                className="flex items-center gap-2 px-3 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors text-xs font-medium text-zinc-700 dark:text-zinc-300"
                title={t('uploadDoc')}
            >
                {isReading ? (
                     <svg className="animate-spin h-3 w-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                )}
                <span className="hidden sm:inline">{isReading ? t('readingFile') : t('uploadDoc')}</span>
            </button>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="flex flex-col">
        
        <div className="relative w-full h-32 p-2">
            <div 
                ref={backdropRef}
                className="absolute inset-2 p-2 pointer-events-none whitespace-pre-wrap break-words font-mono text-[16px] leading-relaxed overflow-hidden"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: generateHighlights(text) }}
            />

            <textarea
                ref={textareaRef}
                className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] p-2 text-zinc-800 dark:text-zinc-200 bg-transparent border-none outline-none resize-none font-mono text-[16px] leading-relaxed overflow-auto"
                style={{
                    color: 'transparent',
                    caretColor: 'var(--caret-color, #0071e3)',
                }}
                placeholder={t('placeholder')}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onScroll={handleScroll}
                disabled={loading || isReading}
                spellCheck="false"
            />
        </div>
        
        <div className="p-3 bg-zinc-50 dark:bg-black/20 rounded-b-xl flex justify-between items-center">
          <span className="text-xs text-zinc-400 dark:text-zinc-500 font-medium ml-2">
            {text.length} {t('chars')}
          </span>
          <button
            type="submit"
            disabled={loading || isReading || !text.trim()}
            className={`
              px-6 py-2 rounded-full font-medium text-white text-sm transition-all
              ${loading || isReading || !text.trim() 
                ? 'bg-zinc-300 dark:bg-zinc-700 cursor-not-allowed' 
                : 'bg-apple-blue hover:bg-apple-darkBlue shadow-md hover:shadow-lg'}
            `}
          >
            {loading ? t('analyzing') : t('analyze')}
          </button>
        </div>
      </form>
    </div>
  );
};
