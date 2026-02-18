
import React, { useState } from 'react';
import VoiceAssistant from './VoiceAssistant';
import ChatBot from './ChatBot';
import { ConnectionStatus } from '../types';

interface PublicHomeProps {
  onLoginClick: () => void;
}

const PublicHome: React.FC<PublicHomeProps> = ({ onLoginClick }) => {
  const [status, setStatus] = useState<ConnectionStatus>(ConnectionStatus.DISCONNECTED);
  const [interactionMode, setInteractionMode] = useState<'voice' | 'chat'>('voice');

  return (
    <div className="min-h-screen bg-[#0d1b1b] relative overflow-x-hidden flex flex-col font-['Hind_Siliguri']">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[80%] md:w-[60%] h-[50%] bg-[#d6ad60]/5 rounded-full blur-[80px] md:blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[80%] md:w-[60%] h-[50%] bg-[#b22222]/5 rounded-full blur-[80px] md:blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-5 md:px-10 py-6 max-w-7xl mx-auto w-full shrink-0">
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-gradient-to-tr from-[#d6ad60] to-[#b22222] p-[1px] shadow-[0_10px_20px_rgba(214,173,96,0.2)] transition-transform group-hover:scale-110">
             <div className="w-full h-full bg-[#0d1b1b] rounded-[11px] flex items-center justify-center font-bold text-[#d6ad60] text-xl md:text-2xl">অ</div>
          </div>
          <span className="text-xl md:text-2xl font-black text-[#d6ad60] tracking-tighter">আলেয়া</span>
        </div>
        
        <button 
          onClick={onLoginClick}
          className="px-4 md:px-6 py-2.5 text-[10px] md:text-xs font-black uppercase tracking-[0.15em] text-white/50 hover:text-[#d6ad60] transition-all border border-white/5 hover:border-[#d6ad60]/30 rounded-full glass hover:scale-105 active:scale-95"
        >
          লগইন
        </button>
      </nav>

      {/* Main Experience Wrapper */}
      <main className="relative z-10 flex-1 max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-10 w-full flex flex-col">
        {/* Hero Section */}
        <div className="text-center mb-8 md:mb-12 space-y-4 md:space-y-6 animate-in fade-in slide-in-from-top-6 duration-1000">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] md:leading-[1.2] tracking-tight">
            আপনার বুদ্ধিমতী সঙ্গী <span className="text-[#d6ad60] block sm:inline">আলেয়া</span>
          </h2>
          <p className="text-white/50 text-base md:text-xl max-w-2xl mx-auto font-medium leading-relaxed px-4">
            কথা বলুন মন খুলে অথবা চ্যাট করুন, আলেয়া সবসময় আপনার সাথে।
          </p>

          {/* Mode Switcher */}
          <div className="flex items-center justify-center pt-4">
            <div className="inline-flex items-center bg-black/40 border border-white/5 p-1.5 rounded-2xl backdrop-blur-md">
              <button 
                onClick={() => setInteractionMode('voice')}
                className={`px-6 py-2 rounded-xl text-xs font-black transition-all flex items-center space-x-2 ${interactionMode === 'voice' ? 'bg-[#d6ad60] text-black shadow-lg shadow-[#d6ad60]/20' : 'text-white/40 hover:text-white'}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
                <span>ভয়েস মোড</span>
              </button>
              <button 
                onClick={() => setInteractionMode('chat')}
                className={`px-6 py-2 rounded-xl text-xs font-black transition-all flex items-center space-x-2 ${interactionMode === 'chat' ? 'bg-[#d6ad60] text-black shadow-lg shadow-[#d6ad60]/20' : 'text-white/40 hover:text-white'}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                <span>চ্যাট মোড</span>
              </button>
            </div>
          </div>
        </div>

        {/* Central Assistant Container */}
        <div className="w-full max-w-5xl mx-auto flex-1 h-full min-h-[500px]">
          {interactionMode === 'voice' ? (
            <VoiceAssistant onStatusChange={setStatus} />
          ) : (
            <ChatBot />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-8 border-t border-white/5 mt-12 text-center shrink-0">
        <p className="text-[10px] text-white/20 uppercase tracking-[0.4em] font-black">
          Crafted for Bangladesh &copy; 2025 Aleya AI
        </p>
      </footer>
    </div>
  );
};

export default PublicHome;
