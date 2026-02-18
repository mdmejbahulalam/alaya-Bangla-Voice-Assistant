
import React, { useState } from 'react';

interface LoginPageProps {
  onLoginSuccess: () => void;
  onBack: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onBack }) => {
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Credentials: 
    // ID: aleya_admin
    // Password: pass@aleya2025
    setTimeout(() => {
      if (adminId === 'aleya_admin' && password === 'pass@aleya2025') {
        onLoginSuccess();
      } else {
        setError(true);
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0d1b1b] flex items-center justify-center p-6 relative overflow-hidden font-['Hind_Siliguri']">
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#d6ad60]/10 rounded-full blur-[100px]"></div>
      
      <div className="w-full max-w-md animate-in zoom-in-95 duration-500">
        <div className="glass p-10 rounded-[2.5rem] border-[#d6ad60]/20 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d6ad60] to-transparent"></div>
          
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-gradient-to-tr from-[#d6ad60] to-[#b22222] rounded-2xl mx-auto mb-6 flex items-center justify-center font-bold text-black text-3xl shadow-xl">
              অ
            </div>
            <h2 className="text-3xl font-black text-white mb-2 tracking-tight">অ্যাডমিন প্রবেশদ্বার</h2>
            <p className="text-white/40 text-sm font-bold uppercase tracking-widest">Aleya Security Gate</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[#d6ad60]">অ্যাডমিন আইডি</label>
              <input 
                type="text"
                required
                value={adminId}
                onChange={(e) => { setAdminId(e.target.value); setError(false); }}
                placeholder="Admin ID টাইপ করুন"
                className={`w-full bg-black/40 border ${error ? 'border-red-500/50' : 'border-white/10'} rounded-2xl px-5 py-4 text-white focus:border-[#d6ad60]/50 outline-none transition-all placeholder:text-white/10 font-bold`}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[#d6ad60]">পাসওয়ার্ড</label>
              <input 
                type="password"
                required
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(false); }}
                placeholder="••••••••"
                className={`w-full bg-black/40 border ${error ? 'border-red-500/50' : 'border-white/10'} rounded-2xl px-5 py-4 text-white focus:border-[#d6ad60]/50 outline-none transition-all placeholder:text-white/10 font-bold`}
              />
            </div>

            {error && (
              <p className="text-red-400 text-xs font-bold text-center animate-bounce">ভুল আইডি অথবা পাসওয়ার্ড দিয়েছেন!</p>
            )}

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-[#d6ad60] text-black font-black rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-[#d6ad60]/10 flex items-center justify-center space-x-3 disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  <span>লগইন করুন</span>
                </>
              )}
            </button>
          </form>

          <button 
            onClick={onBack}
            className="w-full mt-6 py-2 text-[10px] text-white/20 uppercase tracking-[0.2em] font-black hover:text-[#d6ad60] transition-colors"
          >
            ফিরে যান
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
