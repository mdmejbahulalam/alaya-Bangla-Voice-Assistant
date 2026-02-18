
import React, { useState, useEffect } from 'react';

const AutomationsView: React.FC = () => {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');

  useEffect(() => {
    const saved = localStorage.getItem('aleya_webhook_url');
    if (saved) setUrl(saved);
  }, []);

  const handleTest = async () => {
    if (!url) return;
    setStatus('testing');
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event: 'test', source: 'Aleya Dashboard', timestamp: new Date().toISOString() }),
      });
      if (response.ok) setStatus('success');
      else setStatus('error');
    } catch (e) {
      setStatus('error');
    }
    setTimeout(() => setStatus('idle'), 3000);
  };

  const handleSave = () => {
    localStorage.setItem('aleya_webhook_url', url);
    alert("অটোমেশন সেটিং সেভ হয়েছে!");
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl">
      <div className="mb-10">
        <h2 className="text-3xl font-black text-[#d6ad60] mb-2">অটোমেশন হাব</h2>
        <p className="text-white/40 text-sm">n8n বা অন্যান্য সার্ভিস ব্যবহার করে আলেয়াকে অ্যাকশন নিতে সক্ষম করুন।</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <div className="glass p-8 rounded-[2rem] border-white/5">
          <div className="flex items-center space-x-4 mb-8">
             <div className="w-12 h-12 bg-[#d6ad60]/10 rounded-2xl flex items-center justify-center">
                <svg className="w-6 h-6 text-[#d6ad60]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
             </div>
             <div>
               <h4 className="font-bold text-white">n8n Webhook কনফিগারেশন</h4>
               <p className="text-[10px] text-white/30 uppercase tracking-widest">External Tool Trigger</p>
             </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-white/40 uppercase tracking-widest">Webhook URL</label>
              <input 
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://primary-n8n.your-instance.com/webhook/..."
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-4 text-sm font-mono text-white/80 focus:border-[#d6ad60]/50 outline-none transition-all"
              />
            </div>

            <div className="flex items-center space-x-4 pt-4">
              <button 
                onClick={handleSave}
                className="px-8 py-3 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all"
              >
                সেভ করুন
              </button>
              <button 
                onClick={handleTest}
                disabled={status === 'testing' || !url}
                className={`flex-1 py-3 rounded-xl font-black transition-all shadow-lg ${
                  status === 'success' ? 'bg-green-600 text-white' : 
                  status === 'error' ? 'bg-red-600 text-white' : 
                  'bg-[#d6ad60] text-black hover:scale-[1.01]'
                }`}
              >
                {status === 'testing' ? 'টেস্ট হচ্ছে...' : 
                 status === 'success' ? 'টেস্ট সফল!' : 
                 status === 'error' ? 'টেস্ট ব্যর্থ' : 'কানেকশন টেস্ট করুন'}
              </button>
            </div>
          </div>
        </div>

        {/* Documentation Card */}
        <div className="bg-gradient-to-br from-[#d6ad60]/10 to-transparent p-8 rounded-[2rem] border border-[#d6ad60]/20">
           <h4 className="text-white font-bold mb-4">কিভাবে কাজ করে?</h4>
           <ul className="space-y-3 text-sm text-white/60 list-disc list-inside leading-relaxed">
             <li>আলেয়া তার টুল ব্যবহারের মাধ্যমে এই Webhook-এ ডাটা পাঠাবে।</li>
             <li>আপনি n8n-এ <code className="bg-black/40 px-2 py-1 rounded font-mono text-[#d6ad60]">trigger_webhook</code> রিসিভ করে ইমেইল, এসএমএস বা রিমাইন্ডার অটোমেশন সেট করতে পারেন।</li>
             <li>এটি রিয়েল-টাইম কনটেক্সট শেয়ার করে যাতে আলেয়া ব্যবহারকারীর অনুরোধ সাথে সাথে প্রসেস করতে পারে।</li>
           </ul>
        </div>
      </div>
    </div>
  );
};

export default AutomationsView;
