
import React, { useState, useEffect } from 'react';

interface SettingsModalProps {
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const [webhookUrl, setWebhookUrl] = useState('');
  const [knowledgeBase, setKnowledgeBase] = useState('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved' | 'testing' | 'test-success' | 'test-error'>('idle');

  useEffect(() => {
    const savedUrl = localStorage.getItem('aleya_webhook_url');
    const savedKB = localStorage.getItem('aleya_knowledge_base');
    
    if (savedUrl) setWebhookUrl(savedUrl);
    else setWebhookUrl('https://primary-n8n.your-instance.com/webhook/uuid');

    if (savedKB) setKnowledgeBase(savedKB);
  }, []);

  const handleSave = () => {
    localStorage.setItem('aleya_webhook_url', webhookUrl);
    localStorage.setItem('aleya_knowledge_base', knowledgeBase);
    setSaveStatus('saved');
    setTimeout(() => setSaveStatus('idle'), 2000);
  };

  const handleTest = async () => {
    if (!webhookUrl) return;
    setSaveStatus('testing');
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'test_connection',
          source: 'Aleya AI',
          message: 'Hello n8n! Test connection successful.',
          timestamp: new Date().toISOString()
        }),
      });
      if (response.ok) setSaveStatus('test-success');
      else setSaveStatus('test-error');
    } catch (e) {
      setSaveStatus('test-error');
    }
    setTimeout(() => setSaveStatus('idle'), 3000);
  };

  const handleClear = () => {
    localStorage.removeItem('aleya_webhook_url');
    localStorage.removeItem('aleya_knowledge_base');
    setWebhookUrl('');
    setKnowledgeBase('');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300 overflow-y-auto">
      <div className="glass w-full max-w-lg p-8 rounded-3xl border-[#d6ad60]/30 relative my-8">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#d6ad60]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[#d6ad60]">সেটিংস ও কনফিগারেশন</h2>
          <button onClick={onClose} className="text-white/40 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="space-y-8">
          {/* Knowledge Base Section */}
          <div className="space-y-3">
            <label className="block text-xs uppercase tracking-widest text-[#d6ad60] font-bold flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
              <span>জ্ঞানভাণ্ডার (Knowledge Base)</span>
            </label>
            <textarea 
              value={knowledgeBase}
              onChange={(e) => setKnowledgeBase(e.target.value)}
              placeholder="এখানে আপনার ব্যবসার তথ্য, এফএকিউ বা আলেয়াকে যা শেখাতে চান তা লিখুন..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-[#d6ad60]/50 outline-none transition-all h-32 custom-scrollbar resize-none placeholder:text-white/10"
            />
            <p className="text-[10px] text-white/40 leading-relaxed italic">
              * আলেয়া এই তথ্যগুলো ব্যবহার করে ব্যবহারকারীর প্রশ্নের উত্তর দেবে। এটি অনেকটা আলেয়ার "স্মৃতি" হিসেবে কাজ করবে।
            </p>
          </div>

          {/* n8n Section */}
          <div className="space-y-3">
            <label className="block text-xs uppercase tracking-widest text-[#d6ad60] font-bold flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              <span>n8n Webhook URL</span>
            </label>
            <input 
              type="text" 
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              placeholder="https://n8n.example.com/webhook/..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-[#d6ad60]/50 outline-none transition-all placeholder:text-white/10"
            />
          </div>

          <div className="pt-4 space-y-3 border-t border-white/5">
            <div className="flex gap-3">
              <button 
                onClick={handleSave}
                className={`flex-1 py-4 rounded-xl font-bold transition-all ${
                  saveStatus === 'saved' ? 'bg-green-600 text-white' : 'bg-[#d6ad60] text-black hover:bg-[#c49a50]'
                }`}
              >
                {saveStatus === 'saved' ? 'সবকিছু সেভ হয়েছে!' : 'সবকিছু সেভ করুন'}
              </button>
              
              <button 
                onClick={handleTest}
                disabled={!webhookUrl || saveStatus === 'testing'}
                className="px-6 py-4 rounded-xl font-medium border border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
              >
                {saveStatus === 'testing' ? '...' : 'টেস্ট n8n'}
              </button>
            </div>
            
            <button 
              onClick={handleClear}
              className="w-full py-2 text-[10px] text-white/20 hover:text-red-400/50 transition-colors uppercase tracking-widest"
            >
              সব ডেটা রিসেট করুন
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
