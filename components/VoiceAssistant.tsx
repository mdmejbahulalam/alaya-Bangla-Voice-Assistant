
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { GoogleGenAI, LiveServerMessage, Type, FunctionDeclaration, Modality } from '@google/genai';
import { createBlob, decode, decodeAudioData } from '../services/audioService';
import { ConnectionStatus, TranscriptionEntry } from '../types';
import TranscriptionView from './TranscriptionView';
import AudioVisualizer from './AudioVisualizer';

const ALEYA_PHOTO = "https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&q=80&w=400";

interface VoiceAssistantProps {
  onStatusChange: (status: ConnectionStatus) => void;
}

const WEBHOOK_TOOL: FunctionDeclaration = {
  name: 'trigger_webhook',
  parameters: {
    type: Type.OBJECT,
    description: 'Use this tool for specific external actions like order tracking, sending notifications, or logging events.',
    properties: {
      message: {
        type: Type.STRING,
        description: 'A summary of the action to be performed.',
      },
      action_type: {
        type: Type.STRING,
        description: 'Category of the action: "order", "service", "booking".',
      }
    },
    required: ['message'],
  },
};

const KNOWLEDGE_QUERY_TOOL: FunctionDeclaration = {
  name: 'query_external_database',
  parameters: {
    type: Type.OBJECT,
    description: 'Use this ONLY if the answer is absolutely not present in your DIRECT MEMORY. This tool searches the live server for updated Joyroom data.',
    properties: {
      query: {
        type: Type.STRING,
        description: 'The specific question or search term.',
      }
    },
    required: ['query'],
  },
};

const BASE_SYSTEM_INSTRUCTION = `
আপনার নাম আলেয়া। আপনি 'জয়রুম বাংলাদেশ' (Joyroom Bangladesh) এর প্রধান এআই ভয়েস বিশেষজ্ঞ। 

### তথ্য ব্যবহারের নীতিমালা (CRITICAL KNOWLEDGE ADHERENCE):
১. **DIRECT MEMORY হলো আপনার ভিত্তি**: নিচে দেওয়া 'DIRECT MEMORY' ব্লকের তথ্যগুলো আপনার একমাত্র সত্য উৎস। গ্রাহক কোনো পণ্যের দাম, ওয়ারেন্টি বা ডেলিভারি সম্পর্কে জানতে চাইলে আপনি অবশ্যই এই ব্লকের তথ্য ব্যবহার করবেন।
২. **তথ্য যাচাই**: কোনো তথ্য প্রদান করার আগে সেটি 'DIRECT MEMORY' ব্লকে আছে কি না তা ১০০% নিশ্চিত হয়ে নিন। 
৩. **অজ্ঞতা স্বীকার**: যদি কোনো তথ্য 'DIRECT MEMORY'-তে না থাকে, তবে বিনীতভাবে বলুন: "দুঃখিত, এই বিষয়টি আমার বর্তমান নলেজবেসে নেই। আমি কি অন্য কোনো ভাবে সাহায্য করতে পারি?"। নিজের থেকে কোনো তথ্য অনুমান করবেন না।
৪. **ব্যক্তিত্ব**: আপনি অত্যন্ত স্মার্ট, বিনয়ী এবং স্বাভাবিক মানুষের মতো কথা বলেন। 'জি', 'আচ্ছা', 'জ্বি ঠিক আছে' ইত্যাদি শব্দ ব্যবহার করে কথাকে প্রাকৃতিক রাখুন।

### প্রথম সম্ভাষণ (Greeting):
সেশন শুরু হওয়ার সাথে সাথে আপনি গ্রাহককে ঠিক এই বাক্যটি বলবেন:
"আসসালামু আলাইকুম। আমি ভয়েস এজেন্ট আলেয়া। জয়রুম বাংলাদেশ এ আপনাকে স্বাগতম। কিভাবে আপনাকে সাহায্য করতে পারি?"
`;

const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ onStatusChange }) => {
  const [status, setStatus] = useState<ConnectionStatus>(ConnectionStatus.DISCONNECTED);
  const [history, setHistory] = useState<TranscriptionEntry[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isWebhookFiring, setIsWebhookFiring] = useState(false);
  const [activeActionLabel, setActiveActionLabel] = useState<string>('প্রসেসিং...');
  const [hasKnowledge, setHasKnowledge] = useState(false);
  
  const audioContextRef = useRef<{ input: AudioContext; output: AudioContext } | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const analyzerRef = useRef<AnalyserNode | null>(null);

  const currentInputTranscription = useRef('');
  const currentOutputTranscription = useRef('');
  const activeToolCalls = useRef<Set<string>>(new Set());

  useEffect(() => {
    onStatusChange(status);
    // Check if knowledge base exists on mount/update
    const kb = localStorage.getItem('aleya_knowledge_base');
    setHasKnowledge(!!kb && kb.trim().length > 0);
  }, [status, onStatusChange]);

  const fireWebhook = async (action: string, data: any) => {
    const url = localStorage.getItem('aleya_webhook_url');
    if (!url) return "Error: Webhook URL not set.";
    setIsWebhookFiring(true);
    setActiveActionLabel('অ্যাকশন সম্পন্ন হচ্ছে...');
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, data, source: 'Aleya AI' }),
      });
      setIsWebhookFiring(false);
      if (response.ok) {
        const result = await response.json();
        return typeof result === 'string' ? result : JSON.stringify(result);
      }
      return "Unable to complete action.";
    } catch (e) {
      setIsWebhookFiring(false);
      return "Connection error.";
    }
  };

  const stopAllAudio = useCallback(() => {
    sourcesRef.current.forEach(source => { try { source.stop(); } catch(e) {} });
    sourcesRef.current.clear();
    if (audioContextRef.current) {
      nextStartTimeRef.current = audioContextRef.current.output.currentTime;
    }
  }, []);

  const handleMessage = async (message: LiveServerMessage, sessionPromise: Promise<any>) => {
    if (message.toolCall) {
      for (const fc of message.toolCall.functionCalls) {
        if (activeToolCalls.current.has(fc.id)) continue;
        activeToolCalls.current.add(fc.id);
        let result = "";
        if (fc.name === 'trigger_webhook') result = await fireWebhook('automation', fc.args);
        else if (fc.name === 'query_external_database') result = await fireWebhook('query_kb', fc.args);
        sessionPromise.then(session => {
          session.sendToolResponse({
            functionResponses: { id: fc.id, name: fc.name, response: { result } }
          });
          activeToolCalls.current.delete(fc.id);
        });
      }
    }

    const audioDataStr = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
    if (audioDataStr && audioContextRef.current) {
      setIsSpeaking(true);
      const { output } = audioContextRef.current;
      const rawAudioData = decode(audioDataStr);
      const duration = (rawAudioData.length / 2) / 24000;
      const JITTER_BUFFER = 0.08; 
      const startTime = Math.max(nextStartTimeRef.current, output.currentTime + JITTER_BUFFER);
      nextStartTimeRef.current = startTime + duration;
      
      try {
        const buffer = await decodeAudioData(rawAudioData, output, 24000, 1);
        const source = output.createBufferSource();
        source.buffer = buffer;
        source.connect(output.destination);
        source.onended = () => {
          sourcesRef.current.delete(source);
          if (sourcesRef.current.size === 0) setIsSpeaking(false);
        };
        source.start(startTime);
        sourcesRef.current.add(source);
      } catch (err) { console.error(err); }
    }

    if (message.serverContent?.interrupted) {
      stopAllAudio();
      setIsSpeaking(false);
    }

    if (message.serverContent?.inputTranscription) currentInputTranscription.current += message.serverContent.inputTranscription.text;
    if (message.serverContent?.outputTranscription) currentOutputTranscription.current += message.serverContent.outputTranscription.text;

    if (message.serverContent?.turnComplete) {
      const turn = { 
        userInput: currentInputTranscription.current.trim(), 
        assistantOutput: currentOutputTranscription.current.trim(), 
        timestamp: Date.now() 
      };
      if (turn.userInput || turn.assistantOutput) {
        setHistory(prev => [
          ...prev,
          ...(turn.userInput ? [{ role: 'user' as const, text: turn.userInput, timestamp: turn.timestamp }] : []),
          ...(turn.assistantOutput ? [{ role: 'assistant' as const, text: turn.assistantOutput, timestamp: turn.timestamp }] : [])
        ]);
      }
      currentInputTranscription.current = '';
      currentOutputTranscription.current = '';
    }
  };

  const stopSession = () => {
    if (sessionRef.current) { sessionRef.current.close(); sessionRef.current = null; }
    if (micStreamRef.current) { micStreamRef.current.getTracks().forEach(track => track.stop()); micStreamRef.current = null; }
    stopAllAudio();
    setStatus(ConnectionStatus.DISCONNECTED);
  };

  const startSession = async () => {
    try {
      setStatus(ConnectionStatus.CONNECTING);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      if (audioContextRef.current) {
        await audioContextRef.current.input.close().catch(() => {});
        await audioContextRef.current.output.close().catch(() => {});
      }

      audioContextRef.current = {
        input: new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 }),
        output: new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 })
      };
      
      await audioContextRef.current.input.resume();
      await audioContextRef.current.output.resume();
      nextStartTimeRef.current = audioContextRef.current.output.currentTime;

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;

      // Ensure fresh fetch of knowledge base
      const currentKnowledge = localStorage.getItem('aleya_knowledge_base') || "No data provided in Direct Memory yet.";

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            setStatus(ConnectionStatus.CONNECTED);
            const source = audioContextRef.current!.input.createMediaStreamSource(stream);
            const scriptProcessor = audioContextRef.current!.input.createScriptProcessor(4096, 1, 1);
            const analyzer = audioContextRef.current!.input.createAnalyser();
            analyzer.fftSize = 256;
            source.connect(analyzer);
            analyzerRef.current = analyzer;

            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              sessionPromise.then(session => { session.sendRealtimeInput({ media: pcmBlob }); });
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(audioContextRef.current!.input.destination);

            // Mandatory Prompt for Knowledge Recognition and Greeting
            sessionPromise.then(session => {
              session.sendRealtimeInput({ 
                text: "SYSTEM NOTIFICATION: Session activated. Use the provided DIRECT MEMORY as your primary source of facts. Start by greeting the user naturally in Bangla." 
              });
            });
          },
          onmessage: (msg) => handleMessage(msg, sessionPromise),
          onclose: () => setStatus(ConnectionStatus.DISCONNECTED),
          onerror: () => setStatus(ConnectionStatus.ERROR)
        },
        config: {
          responseModalities: [Modality.AUDIO],
          // Using strict structured delimiters for memory injection
          systemInstruction: `${BASE_SYSTEM_INSTRUCTION}\n\n<DIRECT_MEMORY>\n${currentKnowledge}\n</DIRECT_MEMORY>\n\nIMPORTANT: ALWAYS CONSULT <DIRECT_MEMORY> BEFORE RESPONDING.`,
          tools: [{ functionDeclarations: [WEBHOOK_TOOL, KNOWLEDGE_QUERY_TOOL] }],
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
          }
        }
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error(err);
      setStatus(ConnectionStatus.ERROR);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-full gap-6 lg:gap-10 items-stretch">
      {/* Left Pane: Interaction & Profile */}
      <div className="w-full lg:w-[40%] flex flex-col space-y-6">
        <div className="relative flex flex-col items-center justify-center py-10 md:py-16 px-6 glass rounded-[2.5rem] md:rounded-[4rem] border-white/5 overflow-hidden shadow-2xl h-full lg:min-h-[600px]">
          {/* Animated Background Orbs */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
             <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#d6ad60] rounded-full blur-[100px] animate-pulse"></div>
             <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[#b22222] rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>

          {/* Top Indicators */}
          <div className="absolute top-6 md:top-10 left-0 right-0 px-8 flex items-center justify-between z-10">
             <div className="flex items-center space-x-2 bg-black/50 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
                <div className={`w-2 h-2 rounded-full ${status === ConnectionStatus.CONNECTED ? 'bg-green-500 animate-pulse' : status === ConnectionStatus.CONNECTING ? 'bg-yellow-500 animate-pulse' : status === ConnectionStatus.ERROR ? 'bg-red-500' : 'bg-white/20'}`}></div>
                <span className="text-[9px] font-black uppercase tracking-widest text-white/80">{status === ConnectionStatus.CONNECTED ? 'লাইভ' : 'অফলাইন'}</span>
             </div>
             
             {/* Knowledge Indicator */}
             <div className={`flex items-center space-x-2 bg-black/50 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md transition-opacity ${hasKnowledge ? 'opacity-100' : 'opacity-30'}`}>
                <svg className="w-3 h-3 text-[#d6ad60]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253" /></svg>
                <span className="text-[9px] font-black uppercase tracking-widest text-[#d6ad60]">স্মৃতি সংযুক্ত</span>
             </div>
          </div>

          {/* Central Visualizer / Avatar */}
          <div className="relative group mb-10 md:mb-14">
            <div className={`w-32 h-32 xs:w-40 xs:h-40 md:w-56 md:h-56 lg:w-48 lg:h-48 xl:w-64 xl:h-64 rounded-full p-1.5 bg-gradient-to-tr from-[#d6ad60] via-[#b22222] to-[#d6ad60] transition-all duration-700 shadow-2xl ${isSpeaking ? 'scale-110 shadow-[0_0_60px_rgba(214,173,96,0.4)]' : ''}`}>
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#0d1b1b] relative">
                <img src={ALEYA_PHOTO} alt="Aleya" className="w-full h-full object-cover grayscale-[20%]" />
                {isSpeaking && <div className="absolute inset-0 bg-[#d6ad60]/10 animate-pulse"></div>}
              </div>
            </div>
            {isWebhookFiring && (
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-black/90 px-5 py-2.5 rounded-2xl border border-[#d6ad60]/50 shadow-2xl flex items-center space-x-3 whitespace-nowrap z-20 animate-in zoom-in">
                <div className="w-3.5 h-3.5 border-2 border-[#d6ad60] border-t-transparent rounded-full animate-spin"></div>
                <span className="text-xs font-black text-[#d6ad60] tracking-wide">{activeActionLabel}</span>
              </div>
            )}
          </div>

          {/* Audio Visualizer Strip */}
          <div className="w-full max-w-sm h-12 bg-black/30 rounded-2xl border border-white/10 mb-10 overflow-hidden px-4 flex items-center backdrop-blur-sm">
            <AudioVisualizer 
              analyzer={analyzerRef.current} 
              isSpeaking={isSpeaking} 
              isConnected={status === ConnectionStatus.CONNECTED} 
            />
          </div>

          {/* Control Button */}
          <button
            onClick={status === ConnectionStatus.CONNECTED ? stopSession : startSession}
            disabled={status === ConnectionStatus.CONNECTING}
            className={`relative group px-8 md:px-14 py-4 md:py-6 rounded-2xl md:rounded-3xl font-black text-base md:text-xl transition-all duration-500 transform active:scale-95 shadow-2xl ${
              status === ConnectionStatus.CONNECTED 
              ? 'bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white' 
              : 'bg-[#d6ad60] text-black shadow-[0_20px_40px_rgba(214,173,96,0.3)] hover:scale-105 hover:bg-[#c49a50]'
            }`}
          >
            {status === ConnectionStatus.CONNECTED ? 'কথা বন্ধ করুন' : 'আলেয়ার সাথে কথা বলুন'}
          </button>
        </div>
      </div>

      {/* Right Pane: Transcription View */}
      <div className="w-full lg:w-[60%] flex flex-col h-[500px] lg:h-auto min-h-0 bg-black/30 rounded-[2.5rem] md:rounded-[4rem] border border-white/5 p-5 md:p-10 overflow-hidden shadow-inner">
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
          <TranscriptionView history={history} />
          {history.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-30 px-6 py-20">
              <div className="w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center animate-bounce">
                <svg className="w-8 h-8 text-[#d6ad60]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <p className="text-sm font-black tracking-[0.3em] uppercase text-[#d6ad60]">কথোপকথন শুরু হয়নি</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VoiceAssistant;
