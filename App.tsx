
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import VoiceAssistant from './components/VoiceAssistant';
import ChatBot from './components/ChatBot';
import KnowledgeView from './components/KnowledgeView';
import AutomationsView from './components/AutomationsView';
import LogsView from './components/LogsView';
import PublicHome from './components/PublicHome';
import LoginPage from './components/LoginPage';
import { ConnectionStatus } from './types';

type AppView = 'home' | 'login' | 'dashboard' | 'assistant' | 'chat' | 'knowledge' | 'automations' | 'logs';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [status, setStatus] = useState<ConnectionStatus>(ConnectionStatus.DISCONNECTED);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem('aleya_admin_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('aleya_admin_auth', 'true');
    setView('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('aleya_admin_auth');
    setView('home');
    setIsMobileMenuOpen(false);
  };

  const handleViewChange = (newView: string) => {
    setView(newView as AppView);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isDashboardView = ['dashboard', 'assistant', 'chat', 'knowledge', 'automations', 'logs'].includes(view);
  
  if (view === 'home') return <PublicHome onLoginClick={() => setView('login')} />;
  if (view === 'login') return <LoginPage onLoginSuccess={handleLogin} onBack={() => setView('home')} />;

  if (isDashboardView && !isAuthenticated) {
    setView('login');
    return null;
  }

  const renderDashboardContent = () => {
    switch (view) {
      case 'dashboard': return <DashboardView onStatusChange={setStatus} status={status} setActiveTab={handleViewChange} />;
      case 'assistant': return <VoiceAssistant onStatusChange={setStatus} />;
      case 'chat': return <ChatBot />;
      case 'knowledge': return <KnowledgeView />;
      case 'automations': return <AutomationsView />;
      case 'logs': return <LogsView />;
      default: return <DashboardView onStatusChange={setStatus} status={status} setActiveTab={handleViewChange} />;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#0d1b1b] text-white font-['Hind_Siliguri']">
      <Sidebar 
        activeTab={view} 
        setActiveTab={handleViewChange} 
        onLogout={handleLogout} 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <main className="flex-1 flex flex-col min-w-0 bg-[#0d1b1b] relative">
        <header className="h-16 flex items-center justify-between px-4 lg:px-8 border-b border-white/5 bg-black/40 backdrop-blur-xl sticky top-0 z-[40] shrink-0">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-[#d6ad60] hover:bg-white/5 rounded-lg"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-lg lg:text-xl font-bold tracking-tight text-[#d6ad60] capitalize truncate">
              {view === 'assistant' ? 'আলেয়া ভয়েস' : view === 'chat' ? 'আলেয়া চ্যাট' : view}
            </h1>
          </div>

          <div className="flex items-center space-x-2 md:space-x-6">
            <div className="flex items-center space-x-2 bg-black/40 px-3 py-1.5 rounded-full border border-white/5">
              <div className={`w-2 h-2 rounded-full ${status === ConnectionStatus.CONNECTED ? 'bg-green-500 animate-pulse' : status === ConnectionStatus.CONNECTING ? 'bg-yellow-500 animate-pulse' : 'bg-white/10'}`}></div>
              <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-tighter">
                {status}
              </span>
            </div>
          </div>
        </header>

        <div className="flex-1 p-4 lg:p-10">
          <div className="max-w-7xl mx-auto w-full h-full">
            {renderDashboardContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
