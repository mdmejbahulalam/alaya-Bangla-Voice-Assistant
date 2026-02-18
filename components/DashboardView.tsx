
import React from 'react';
import { ConnectionStatus } from '../types';

interface DashboardViewProps {
  status: ConnectionStatus;
  setActiveTab: (tab: string) => void;
  onStatusChange: (status: ConnectionStatus) => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({ status, setActiveTab }) => {
  const stats = [
    { label: 'মোট সেশন', value: '১২৪', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', color: 'text-blue-400' },
    { label: 'অটোমেশন ফায়ার', value: '৪৫', icon: 'M13 10V3L4 14h7v7l9-11h-7z', color: 'text-yellow-400' },
    { label: 'জ্ঞানভাণ্ডার সাইজ', value: '২.৫ কেবি', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253', color: 'text-[#d6ad60]' },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6 lg:space-y-8">
      {/* Welcome Section */}
      <div className="glass p-6 md:p-10 rounded-[2rem] lg:rounded-[2.5rem] border-[#d6ad60]/10 flex flex-col md:flex-row items-center justify-between overflow-hidden relative min-h-[300px] md:min-h-0">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#d6ad60]/5 rounded-full blur-[80px]"></div>
        <div className="relative z-10 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-2 leading-tight">স্বাগতম, অ্যাডমিন!</h2>
          <p className="text-white/40 text-sm max-w-md mx-auto md:mx-0">আলেয়া আপনার নির্দেশের অপেক্ষায় আছে। আপনার অটোমেশন এবং কনফিগারেশন এখান থেকে পরিচালনা করুন।</p>
          <button 
            onClick={() => setActiveTab('assistant')}
            className="mt-6 px-6 lg:px-8 py-4 bg-[#d6ad60] text-black font-black rounded-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#d6ad60]/10 flex items-center space-x-3 mx-auto md:mx-0"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
            <span>অ্যাসিস্ট্যান্ট শুরু করুন</span>
          </button>
        </div>
        <div className="mt-8 md:mt-0 relative hidden md:block">
          <div className="w-40 h-40 lg:w-48 lg:h-48 bg-gradient-to-tr from-[#d6ad60] to-black rounded-3xl rotate-12 shadow-2xl relative overflow-hidden flex items-center justify-center border border-[#d6ad60]/20">
             <div className="text-8xl font-black text-[#d6ad60]/20">অ</div>
             <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"></div>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid - 1 col on mobile, 3 on tablet+ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass p-5 lg:p-6 rounded-2xl lg:rounded-3xl border-white/5 hover:border-[#d6ad60]/20 transition-all group">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl lg:rounded-2xl bg-white/5 ${stat.color} group-hover:scale-110 transition-transform`}>
                <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={stat.icon} /></svg>
              </div>
              <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">Real-time</span>
            </div>
            <p className="text-white/40 text-[10px] lg:text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-2xl lg:text-3xl font-black text-white">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Recent Activity Mini-List */}
      <div className="glass p-6 lg:p-8 rounded-[2rem] border-white/5">
        <h3 className="text-lg font-black text-[#d6ad60] mb-6 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          সাম্প্রতিক অ্যাক্টিভিটি
        </h3>
        <div className="space-y-1">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
              <div className="flex items-center space-x-3 md:space-x-4 min-w-0">
                <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                   <svg className="w-4 h-4 lg:w-5 lg:h-5 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                </div>
                <div className="min-w-0">
                  <p className="text-xs lg:text-sm font-bold text-white/80 truncate">সেশন #{item}৫৩ সম্পন্ন হয়েছে</p>
                  <p className="text-[9px] text-white/30 uppercase tracking-widest">২ মিনিট আগে</p>
                </div>
              </div>
              <button className="text-[9px] lg:text-[10px] text-[#d6ad60] font-black uppercase tracking-widest hover:underline shrink-0">বিস্তারিত</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
