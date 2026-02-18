
import React, { useState, useEffect, useRef } from 'react';

const KnowledgeView: React.FC = () => {
  const [kb, setKb] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('aleya_knowledge_base');
    if (saved) setKb(saved);
  }, []);

  const handleSave = () => {
    localStorage.setItem('aleya_knowledge_base', kb);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      if (text) {
        setKb(prev => prev + (prev ? "\n\n" : "") + `--- ফাইল থেকে প্রাপ্ত তথ্য: ${file.name} ---\n` + text);
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2000);
      }
    };
    reader.readAsText(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      processFile(files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      processFile(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-[#d6ad60] mb-2">জ্ঞানভাণ্ডার (Knowledge Base)</h2>
          <p className="text-white/40 text-sm">আলেয়ার বুদ্ধিমত্তা এবং তথ্যের উৎস পরিচালনা করুন। ফাইল আপলোড বা সরাসরি লিখে ডেটা যোগ করুন।</p>
        </div>
        <div className="flex space-x-3">
           <button 
             onClick={() => fileInputRef.current?.click()}
             className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 transition-all flex items-center space-x-2"
           >
             <svg className="w-4 h-4 text-[#d6ad60]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
             <span>ডকুমেন্ট আপলোড</span>
           </button>
           <button 
             onClick={() => alert('গুগল ড্রাইভ ইন্টিগ্রেশনের জন্য আপনার প্রজেক্টে Google Cloud API কী এবং ক্লায়েন্ট আইডি প্রয়োজন। এটি বর্তমানে একটি প্রিমিয়াম ফিচার হিসেবে প্রক্রিয়াধীন।')}
             className="px-5 py-2.5 bg-[#4285F4]/10 border border-[#4285F4]/30 rounded-xl text-xs font-bold text-[#4285F4] hover:bg-[#4285F4]/20 transition-all flex items-center space-x-2"
           >
             <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M15.333 2H8.667L2 13.5h6.667L15.333 2zm-5.185 13.5l-3.348 5.797h13.2l3.348-5.797H10.148zM2.815 14.5L6.163 20.297l6.667-11.5L9.482 3 2.815 14.5z"/></svg>
             <span>গুগল ড্রাইভ</span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Editor Side */}
        <div className="lg:col-span-2 space-y-6">
          <div className={`glass p-1 rounded-[2rem] border-white/5 transition-all duration-300 ${isDragging ? 'border-[#d6ad60] scale-[1.01] bg-[#d6ad60]/5' : ''}`}
               onDrop={handleDrop}
               onDragOver={handleDragOver}
               onDragLeave={handleDragLeave}>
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

            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept=".txt,.md,.json" 
              className="hidden" 
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center space-x-2 text-[10px] text-white/20 italic">
               <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
               <span>টিপস: আপনি সরাসরি এই বক্সে ফাইল ড্র্যাগ এন্ড ড্রপ করতে পারেন।</span>
            </div>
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
                   <p className="text-xs text-white/60 leading-relaxed">আপনার ব্যবসার মূল তথ্য (যেমন: নাম, ঠিকানা, খোলার সময়) লিখুন।</p>
                </div>
                <div className="flex items-start space-x-3">
                   <div className="w-6 h-6 rounded-lg bg-[#d6ad60]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-[10px] font-bold text-[#d6ad60]">২</span>
                   </div>
                   <p className="text-xs text-white/60 leading-relaxed">বারবার জিজ্ঞাসিত প্রশ্ন (FAQ) এবং তাদের সঠিক উত্তরগুলো ফরম্যাটে লিখুন।</p>
                </div>
                <div className="flex items-start space-x-3">
                   <div className="w-6 h-6 rounded-lg bg-[#d6ad60]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-[10px] font-bold text-[#d6ad60]">৩</span>
                   </div>
                   <p className="text-xs text-white/60 leading-relaxed">পণ্য বা সেবার বিস্তারিত এবং বর্তমান অফারগুলো যুক্ত করুন।</p>
                </div>
             </div>
          </div>

          <div className="bg-gradient-to-br from-[#d6ad60]/10 to-transparent p-6 rounded-3xl border border-[#d6ad60]/20">
             <div className="flex items-center space-x-3 mb-4">
                <svg className="w-5 h-5 text-[#d6ad60]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <h4 className="text-white font-bold text-sm">ডকুমেন্ট গাইড</h4>
             </div>
             <p className="text-xs text-white/50 leading-relaxed mb-4">
                বর্তমানে আমরা <code className="text-[#d6ad60]">.txt</code> এবং <code className="text-[#d6ad60]">.md</code> ফাইল সাপোর্ট করছি। পিডিএফ এবং ওয়ার্ড ফাইল সাপোর্ট শীঘ্রই যুক্ত করা হবে।
             </p>
             <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-[#d6ad60] w-[40%] rounded-full animate-pulse"></div>
             </div>
             <p className="text-[9px] text-white/20 mt-2 uppercase tracking-widest text-center">Development in progress</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeView;
