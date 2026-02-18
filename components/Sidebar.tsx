
import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout, isOpen, onClose }) => {
  const menuItems = [
    { id: 'dashboard', label: 'ওভারভিউ', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
    { id: 'assistant', label: 'আলেয়া ভয়েস', icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z' },
    { id: 'chat', label: 'আলেয়া চ্যাট', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' },
    { id: 'knowledge', label: 'জ্ঞানভাণ্ডার', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.247 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
    { id: 'automations', label: 'অটোমেশন', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { id: 'logs', label: 'রেকর্ড', icon: 'M9 17v-2a2 2 0 00-2-2H5a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2zm3 2h10a2 2 0 002-2v-2a2 2 0 00-2-2H12a2 2 0 00-2 2v2a2 2 0 002 2zM9 7V5a2 2 0 00-2-2H5a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2zm3 2h10a2 2 0 002-2V5a2 2 0 00-2-2H12a2 2 0 00-2 2v2a2 2 0 002 2z' },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full w-full">
      <div className="p-8 border-b border-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#d6ad60] to-[#b22222] p-[1px]">
               <div className="w-full h-full bg-[#0d1b1b] rounded-[11px] flex items-center justify-center font-bold text-[#d6ad60] text-xl">অ</div>
            </div>
            <div>
              <h1 className="text-xl font-black text-[#d6ad60] tracking-tighter">আলেয়া</h1>
              <p className="text-[8px] uppercase tracking-[0.3em] text-white/40 font-bold">Admin Suite</p>
            </div>
          </div>
          {onClose && (
            <button onClick={onClose} className="lg:hidden p-2 text-white/40">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          )}
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveTab(item.id);
              if (onClose) onClose();
            }}
            className={`w-full flex items-center space-x-3 px-4 py-4 lg:py-3 rounded-xl transition-all duration-300 group ${
              activeTab === item.id 
                ? 'bg-[#d6ad60] text-black shadow-lg shadow-[#d6ad60]/10' 
                : 'text-white/50 hover:bg-white/5 hover:text-white'
            }`}
          >
            <svg className={`w-5 h-5 ${activeTab === item.id ? 'text-black' : 'text-[#d6ad60] group-hover:scale-110 transition-transform'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
            </svg>
            <span className="text-sm font-bold tracking-tight">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5 mt-auto space-y-2 pb-10 lg:pb-4">
        <button 
          onClick={onLogout}
          className="w-full flex items-center space-x-3 px-4 py-4 lg:py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all font-bold text-sm"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
          <span>লগআউট করুন</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex w-64 flex-col border-r border-white/5 bg-black/40 backdrop-blur-2xl shrink-0 sticky top-0 h-screen overflow-hidden">
        {sidebarContent}
      </aside>
      <div className={`lg:hidden fixed inset-0 z-[100] transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
        <aside className={`absolute left-0 top-0 bottom-0 w-[280px] bg-[#0d1b1b] border-r border-white/10 transition-transform duration-300 ease-out transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          {sidebarContent}
        </aside>
      </div>
    </>
  );
};

export default Sidebar;
