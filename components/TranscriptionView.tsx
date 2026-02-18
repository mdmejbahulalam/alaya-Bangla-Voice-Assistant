
import React, { useEffect, useRef } from 'react';
import { TranscriptionEntry } from '../types';

interface TranscriptionViewProps {
  history: TranscriptionEntry[];
}

const TranscriptionView: React.FC<TranscriptionViewProps> = ({ history }) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Smoother scroll to bottom with a slight delay to ensure content is rendered
    const timeoutId = setTimeout(() => {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
    return () => clearTimeout(timeoutId);
  }, [history]);

  if (history.length === 0) return null;

  return (
    <div className="flex flex-col space-y-10 pb-16 px-1 md:px-4 max-w-4xl mx-auto">
      {history.map((entry, idx) => {
        const isLast = idx === history.length - 1;
        const isAssistant = entry.role === 'assistant';

        return (
          <div 
            key={`${idx}-${entry.timestamp}`} 
            className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'} transition-all duration-700 animate-in fade-in slide-in-from-bottom-8`}
          >
            {/* Speaker Indicator with enhanced Bengali labels */}
            <div className={`flex items-center space-x-3 mb-3 px-3 ${isAssistant ? 'flex-row' : 'flex-row-reverse space-x-reverse'}`}>
              <div className={`relative flex items-center justify-center`}>
                <div className={`w-2 h-2 rounded-full ${isAssistant ? 'bg-[#d6ad60]' : 'bg-white/40'}`}></div>
                {isAssistant && isLast && (
                  <div className="absolute inset-0 w-2 h-2 bg-[#d6ad60] rounded-full animate-ping opacity-75"></div>
                )}
              </div>
              <span className={`text-[11px] font-bold uppercase tracking-[0.25em] ${isAssistant ? 'text-[#d6ad60]' : 'text-white/50'}`}>
                {isAssistant ? 'আলেয়া' : 'আপনি'}
              </span>
            </div>

            {/* Message Bubble - Specially tuned for Bengali Typography */}
            <div className={`relative group max-w-[92%] md:max-w-[85%] lg:max-w-[80%]`}>
              <div className={`
                relative px-6 py-5 rounded-[2rem] shadow-2xl border backdrop-blur-md
                ${isAssistant 
                  ? 'bg-gradient-to-br from-[#1a3636]/90 to-[#0d1b1b]/95 border-[#d6ad60]/20 text-[#d6ad60] rounded-tl-none ring-1 ring-[#d6ad60]/5' 
                  : 'bg-gradient-to-br from-white/15 to-white/5 border-white/10 text-white rounded-tr-none'
                }
              `}>
                {/* Glow effects for active assistant interaction */}
                {isAssistant && (
                  <div className="absolute -inset-2 bg-gradient-to-r from-[#d6ad60]/10 via-transparent to-transparent blur-2xl opacity-40 pointer-events-none rounded-[2rem]"></div>
                )}
                
                {/* Bengali Text: Optimized font size and line-height for Hind Siliguri script */}
                <p className={`
                  relative z-10 font-medium whitespace-pre-wrap leading-[1.8] tracking-normal
                  text-[17px] md:text-[19px] lg:text-[21px]
                  ${isAssistant ? 'text-[#d6ad60] drop-shadow-sm' : 'text-white/95'}
                `} style={{ fontFamily: "'Hind Siliguri', sans-serif" }}>
                  {entry.text}
                </p>

                {/* Speaker-specific ornaments */}
                {isAssistant && (
                   <div className="absolute top-2 right-4 opacity-10 pointer-events-none select-none text-2xl">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-[#d6ad60]">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                     </svg>
                   </div>
                )}
              </div>

              {/* Precise Timestamp in Bengali Localized Style */}
              <div className={`mt-2.5 flex ${isAssistant ? 'justify-start' : 'justify-end'} px-4`}>
                <span className="text-[10px] font-medium text-white/30 tracking-widest flex items-center space-x-1">
                  <svg className="w-2.5 h-2.5 mr-1 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {new Date(entry.timestamp).toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </div>
        );
      })}
      <div ref={endRef} className="h-8" />
    </div>
  );
};

export default TranscriptionView;
