
import React from 'react';

const LogsView: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-10">
        <h2 className="text-3xl font-black text-[#d6ad60] mb-2">কথোপকথন রেকর্ড</h2>
        <p className="text-white/40 text-sm">আলেয়া এবং ব্যবহারকারীদের মধ্যে হওয়া পূর্ববর্তী আলাপের হিস্ট্রি এখানে পাওয়া যাবে।</p>
      </div>

      <div className="glass overflow-hidden rounded-[2rem] border-white/5">
        <table className="w-full text-left">
          <thead className="bg-black/40 border-b border-white/5">
            <tr>
              <th className="px-6 py-4 text-[10px] uppercase tracking-widest font-black text-white/40">Timestamp</th>
              <th className="px-6 py-4 text-[10px] uppercase tracking-widest font-black text-white/40">Speaker</th>
              <th className="px-6 py-4 text-[10px] uppercase tracking-widest font-black text-white/40">Transcript</th>
              <th className="px-6 py-4 text-[10px] uppercase tracking-widest font-black text-white/40 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {[1, 2, 3, 4, 5].map((i) => (
              <tr key={i} className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4 text-[10px] text-white/30 font-mono">2025-05-24 14:32:{i}0</td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] px-2 py-1 rounded font-black uppercase tracking-tighter ${i % 2 === 0 ? 'bg-[#d6ad60]/10 text-[#d6ad60]' : 'bg-white/10 text-white/50'}`}>
                    {i % 2 === 0 ? 'ALEYA' : 'USER'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-white/70 max-w-md truncate">
                  {i % 2 === 0 ? 'আসসালামু আলাইকুম! আমি আজ আপনাকে কীভাবে সাহায্য করতে পারি?' : 'ঢাকার আজকের আবহাওয়া কেমন আমাকে একটু বলতে পারবেন?'}
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="w-2 h-2 rounded-full bg-green-500 inline-block shadow-[0_0_8px_rgba(34,197,94,0.3)]"></span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div className="p-10 text-center text-white/10 text-[10px] font-black uppercase tracking-[0.5em]">
          End of Logs
        </div>
      </div>
    </div>
  );
};

export default LogsView;
