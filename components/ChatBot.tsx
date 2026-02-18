
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

interface Message {
  role: 'user' | 'assistant';
  text: string;
  timestamp: number;
}

const ChatBot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatInstance = useRef<Chat | null>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const initChat = () => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const knowledge = localStorage.getItem('aleya_knowledge_base') || "No information provided.";
    
    chatInstance.current = ai.chats.create({
      model: 'gemini-3-pro-preview',
      config: {
        systemInstruction: `আপনার নাম আলেয়া। আপনি 'জয়রুম বাংলাদেশ' (Joyroom Bangladesh) এর অফিসিয়াল চ্যাট অ্যাসিস্ট্যান্ট। 
আপনার প্রধান কাজ হলো নিচের 'DIRECT MEMORY' ব্লকের তথ্য ব্যবহার করে গ্রাহকদের সাহায্য করা। 
তথ্য না থাকলে বিনীতভাবে ক্ষমা চেয়ে নিন। আপনি সবসময় মার্জিত এবং প্রফেশনাল বাংলায় কথা বলবেন।

=== DIRECT MEMORY ===
${knowledge}
=== END OF DIRECT MEMORY ===`,
      },
    });
  };

  useEffect(() => {
    initChat();
  }, []);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage: Message = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      if (!chatInstance.current) initChat();
      
      const streamResponse = await chatInstance.current!.sendMessageStream({ message: input });
      
      let assistantText = "";
      const assistantMessageId = Date.now();
      
      // Add placeholder for assistant message
      setMessages(prev => [...prev, { role: 'assistant', text: '', timestamp: assistantMessageId }]);

      for await (const chunk of streamResponse) {
        const c = chunk as GenerateContentResponse;
        const chunkText = c.text || "";
        assistantText += chunkText;
        
        setMessages(prev => {
          const newMessages = [...prev];
          const lastIdx = newMessages.length - 1;
          if (newMessages[lastIdx].role === 'assistant') {
            newMessages[lastIdx] = { ...newMessages[lastIdx], text: assistantText };
          }
          return newMessages;
        });
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'assistant', text: "দুঃখিত, আমি এই মুহূর্তে উত্তর দিতে পারছি না। দয়া করে আবার চেষ্টা করুন।", timestamp: Date.now() }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full glass rounded-[2.5rem] md:rounded-[4rem] border-white/5 overflow-hidden shadow-2xl bg-black/20">
      {/* Chat Header */}
      <div className="px-8 py-6 border-b border-white/5 bg-black/40 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#d6ad60] to-[#b22222] p-[1px]">
            <div className="w-full h-full bg-[#0d1b1b] rounded-full flex items-center justify-center font-bold text-[#d6ad60]">অ</div>
          </div>
          <div>
            <h3 className="text-white font-bold text-sm">আলেয়া চ্যাটবট</h3>
            <p className="text-[10px] text-[#d6ad60] uppercase tracking-widest font-black">অনলাইন</p>
          </div>
        </div>
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-6 custom-scrollbar">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-30 space-y-4">
             <svg className="w-12 h-12 text-[#d6ad60]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
             <p className="text-sm font-bold tracking-widest uppercase">কিভাবে আপনাকে সাহায্য করতে পারি?</p>
          </div>
        )}
        
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2`}>
            <div className={`max-w-[85%] md:max-w-[70%] px-6 py-4 rounded-3xl text-sm md:text-base leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-white/10 text-white rounded-tr-none' 
                : 'bg-[#d6ad60]/10 border border-[#d6ad60]/20 text-[#d6ad60] rounded-tl-none'
            }`}>
              {msg.text || (isTyping && i === messages.length - 1 ? "..." : "")}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
             <div className="bg-[#d6ad60]/5 px-6 py-4 rounded-3xl rounded-tl-none flex space-x-1 items-center">
                <div className="w-1.5 h-1.5 bg-[#d6ad60] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-1.5 h-1.5 bg-[#d6ad60] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-1.5 h-1.5 bg-[#d6ad60] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
             </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} className="p-6 md:p-10 bg-black/40 border-t border-white/5">
        <div className="relative group">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="আপনার প্রশ্নটি এখানে লিখুন..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 pr-16 focus:outline-none focus:border-[#d6ad60]/50 transition-all text-white font-medium"
          />
          <button 
            type="submit"
            disabled={!input.trim() || isTyping}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#d6ad60] rounded-xl flex items-center justify-center text-black hover:scale-110 active:scale-95 transition-all disabled:opacity-30 disabled:hover:scale-100"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatBot;
