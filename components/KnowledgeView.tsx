
import React, { useState, useEffect } from 'react';

const KnowledgeView: React.FC = () => {
  const [kb, setKb] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('aleya_knowledge_base');
    if (saved) setKb(saved);
  }, []);

  const handleSave = () => {
    localStorage.setItem('aleya_knowledge_base', kb);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-[#d6ad60] mb-2">জ্ঞানভাণ্ডার (Knowledge Base)</h2>
          <p className="text-white/40 text-sm">আলেয়ার বুদ্ধিমত্তা এবং তথ্যের উৎস পরিচালনা করুন। সরাসরি লিখে ডেটা যোগ করুন যা আলেয়ার 'DIRECT MEMORY' হিসেবে কাজ করবে।</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Editor Side */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass p-1 rounded-[2rem] border-white/5 transition-all duration-300">
            <div className="flex items-center justify-between px-6 pt-6 pb-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">ম্যানুয়াল এডিটর</label>
              {isSaved && <span className="text-[10px] text-green-400 font-bold uppercase animate-pulse">সবকিছু সেভ হয়েছে!</span>}
            </div>
            
            <textarea 
              value={kb}
              onChange={(e) => setKb(e.target.value)}
              placeholder="এখানে আপনার প্রতিষ্ঠানের তথ্য, সেবার বিবরণ, অথবা আলেয়াকে যে বিশেষ জ্ঞান দিতে চান তা টাইপ করুন..."
              className="w-full h-[500px] bg-transparent p-6 text-lg text-white/90 focus:outline-none transition-all custom-scrollbar resize-none font-medium leading-relaxed"
              style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
            />
          </div>

          <div className="flex items-center justify-end pt-2">
            <button 
              onClick={handleSave}
              className="px-10 py-4 bg-[#d6ad60] text-black font-black rounded-xl hover:bg-[#c49a50] active:scale-95 transition-all shadow-xl shadow-[#d6ad60]/10"
            >
              পরিবর্তনগুলো সেভ করুন
            </button>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="glass p-6 rounded-3xl border-white/5 space-y-4">
             <h4 className="text-sm font-bold text-[#d6ad60] uppercase tracking-widest">কিভাবে তথ্য যোগ করবেন?</h4>
             <div className="space-y-4">
                <div className="flex items-start space-x-3">
                   <div className="w-6 h-6 rounded-lg bg-[#d6ad60]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-[10px] font-bold text-[#d6ad60]">১</span>
                   </div>
                   <p className="text-xs text-white/60 leading-relaxed">আপনার ব্যবসার মূল তথ্য (যেমন: নাম, ঠিকানা, খোলার সময়) স্পষ্টভাবে লিখুন।</p>
                </div>
                <div className="flex items-start space-x-3">
                   <div className="w-6 h-6 rounded-lg bg-[#d6ad60]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-[10px] font-bold text-[#d6ad60]">২</span>
                   </div>
                   <p className="text-xs text-white/60 leading-relaxed">বারবার জিজ্ঞাসিত প্রশ্ন (FAQ) এবং তাদের সঠিক উত্তরগুলো প্রশ্ন-উত্তর আকারে লিখুন।</p>
                </div>
                <div className="flex items-start space-x-3">
                   <div className="w-6 h-6 rounded-lg bg-[#d6ad60]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-[10px] font-bold text-[#d6ad60]">৩</span>
                   </div>
                   <p className="text-xs text-white/60 leading-relaxed">পণ্য বা সেবার বিস্তারিত প্রাইসিং এবং বর্তমান অফারগুলো যুক্ত করুন।</p>
                </div>
             </div>
          </div>

          <div className="bg-gradient-to-br from-[#d6ad60]/10 to-transparent p-6 rounded-3xl border border-[#d6ad60]/20">
             <div className="flex items-center space-x-3 mb-4">
                <svg className="w-5 h-5 text-[#d6ad60]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <h4 className="text-white font-bold text-sm">সতর্কতা</h4>
             </div>
             <p className="text-xs text-white/50 leading-relaxed">
                আলেয়া তার কথোপকথনের সময় এই বক্সের তথ্যগুলোকেই সবথেকে বেশি প্রাধান্য দেয়। তাই এখানে ভুল তথ্য প্রদান করা থেকে বিরত থাকুন।
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeView;
