import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Smartphone, Coffee, Mic, Copy, Check, Info, Trash2, Sparkles } from 'lucide-react';
import { askAIChat } from '../services/geminiService';
import { AIPersona, User } from '../types';

interface AIChatProps {
    currentUser?: User | null;
}

const PERSONAS: { id: AIPersona; name: string; icon: React.ElementType; color: string; desc: string; fullDesc: string }[] = [
  { 
      id: 'himmu', 
      name: 'हिम्मु (Himmu)', 
      icon: Bot, 
      color: 'bg-blue-600', 
      desc: 'तपाईंको सहयोगी साथी',
      fullDesc: 'म हिम्मु हुँ, चौतारी एपको स्मार्ट एआई। मलाई नेपालको भूगोल, राजनीति, र सामान्य ज्ञानको बारेमा सोध्न सक्नुहुन्छ।'
  },
  { 
      id: 'sunita_didi', 
      name: 'सुनिता दिदी', 
      icon: Coffee, 
      color: 'bg-pink-600', 
      desc: 'खाना र संस्कृति विशेषज्ञ',
      fullDesc: 'नमस्ते! म सुनिता दिदी। मलाई नेपाली खाना पकाउने तरिका, चाडपर्वका विधि, र घरायसी सल्लाह माग्न सक्नुहुन्छ।'
  },
  { 
      id: 'tech_bhatija', 
      name: 'टेक भतिज', 
      icon: Smartphone, 
      color: 'bg-purple-600', 
      desc: 'ग्याजेट गुरु',
      fullDesc: 'यो! म टेक भतिज। मोबाइल ह्याङ भयो? नयाँ ल्यापटप किन्नु छ? वाइफाइ चलेन? मलाई सोध, म मिलाइदिन्छु।'
  },
];

const AIChat: React.FC<AIChatProps> = ({ currentUser }) => {
  const [activePersona, setActivePersona] = useState<AIPersona>('himmu');
  // Store history for ALL personas
  const [histories, setHistories] = useState<Record<AIPersona, {role: 'user' | 'model', text: string}[]>>({
      himmu: [{ role: 'model', text: 'नमस्ते! म हिम्मु हुँ। म तपाइँलाई कसरी सहयोग गर्न सक्छु?' }],
      sunita_didi: [{ role: 'model', text: 'नमस्ते बाबु/नानी! आज भान्सामा के पाक्दै छ? मलाई सोध्न सक्नुहुन्छ।' }],
      tech_bhatija: [{ role: 'model', text: 'हेलो! मोबाइल, ल्यापटप वा इन्टरनेटको के समस्या छ? म छु नि!' }]
  });

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load history from local storage on mount
  useEffect(() => {
      if (currentUser) {
          const savedHistory = localStorage.getItem(`chautari_chat_${currentUser.id}`);
          if (savedHistory) {
              try {
                  const parsed = JSON.parse(savedHistory);
                  // Merge with defaults to ensure all personas exist
                  setHistories(prev => ({ ...prev, ...parsed }));
              } catch (e) {
                  console.error("Failed to parse chat history", e);
              }
          }
      }
  }, [currentUser]);

  // Save history to local storage whenever it changes
  useEffect(() => {
      if (currentUser) {
          localStorage.setItem(`chautari_chat_${currentUser.id}`, JSON.stringify(histories));
      }
  }, [histories, currentUser]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [histories, activePersona, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    
    // Update UI immediately
    setHistories(prev => ({
        ...prev,
        [activePersona]: [...prev[activePersona], { role: 'user', text: userMsg }]
    }));
    
    setLoading(true);

    const currentHistory = histories[activePersona];
    const historyPayload = [...currentHistory, { role: 'user', text: userMsg }] as {role: 'user' | 'model', text: string}[];

    const response = await askAIChat(activePersona, historyPayload, userMsg);
    
    setHistories(prev => ({
        ...prev,
        [activePersona]: [...prev[activePersona], { role: 'model', text: response }]
    }));
    setLoading(false);
  };

  const handleVoiceInput = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.lang = 'ne-NP'; // Nepali
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onerror = () => setIsListening(false);

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            setInput(transcript);
            setIsListening(false);
        };
        recognition.start();
    } else {
        alert("तपाईंको ब्राउजरले आवाज इनपुट समर्थन गर्दैन (Your browser does not support voice input).");
    }
  };

  const handleCopy = (text: string, index: number) => {
      navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleClearHistory = () => {
      if(window.confirm('के तपाईं यो कुराकानी मेटाउन चाहनुहुन्छ? (Delete history?)')) {
          setHistories(prev => ({
              ...prev,
              [activePersona]: []
          }));
      }
  };

  const activePersonaData = PERSONAS.find(p => p.id === activePersona)!;

  return (
    <div className="h-[calc(100vh-2rem)] flex flex-col md:flex-row bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
        
        {/* Sidebar / Persona Selector */}
        <div className="w-full md:w-64 bg-gray-50 dark:bg-gray-900 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-800 p-2 overflow-x-auto md:overflow-y-auto flex md:flex-col space-x-2 md:space-x-0 md:space-y-2 no-scrollbar">
            {PERSONAS.map(p => (
                <button
                    key={p.id}
                    onClick={() => setActivePersona(p.id)}
                    className={`flex items-center p-3 rounded-xl transition-all min-w-[200px] md:min-w-0 ${activePersona === p.id ? 'bg-white dark:bg-gray-800 shadow-sm ring-1 ring-gray-200 dark:ring-gray-700' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
                >
                    <div className={`${p.color} p-2 rounded-full text-white mr-3`}>
                        <p.icon className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                        <div className="font-bold text-gray-900 dark:text-white text-sm">{p.name}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{p.desc}</div>
                    </div>
                </button>
            ))}
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col min-h-0">
            {/* Header */}
            <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-white dark:bg-gray-900">
                <div className="flex items-center space-x-3">
                    <div className={`${activePersonaData.color} p-2 rounded-full text-white`}>
                        <activePersonaData.icon className="w-5 h-5" />
                    </div>
                    <div>
                        <h2 className="font-bold text-gray-900 dark:text-white">{activePersonaData.name}</h2>
                        <div className="flex items-center text-xs text-green-600 dark:text-green-500">
                             <span className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse"></span>
                             अनलाइन
                        </div>
                    </div>
                </div>
                <div className="flex items-center space-x-2">
                     <div className="group relative">
                        <Info className="w-5 h-5 text-gray-400 hover:text-blue-500 cursor-help" />
                        <div className="absolute right-0 top-8 w-64 p-3 bg-gray-800 text-white text-xs rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none">
                            {activePersonaData.fullDesc}
                        </div>
                     </div>
                     <button onClick={handleClearHistory} title="Clear Chat" className="text-gray-400 hover:text-red-500">
                         <Trash2 className="w-5 h-5" />
                     </button>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-950" ref={scrollRef}>
                {histories[activePersona].length === 0 && (
                    <div className="text-center text-gray-400 my-10 text-sm">
                        कुराकानी सुरु गर्नुहोस्...
                    </div>
                )}
                {histories[activePersona].map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`
                            max-w-[85%] rounded-2xl p-3 text-sm leading-relaxed relative group
                            ${msg.role === 'user' 
                                ? 'bg-red-600 text-white rounded-br-none' 
                                : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-bl-none shadow-sm'}
                        `}>
                            {msg.text}
                            
                            {/* Copy Button for Model */}
                            {msg.role === 'model' && (
                                <button 
                                    onClick={() => handleCopy(msg.text, idx)}
                                    className="absolute -right-8 top-1 opacity-0 group-hover:opacity-100 transition-opacity p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                                    title="Copy text"
                                >
                                    {copiedIndex === idx ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                                </button>
                            )}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-700 rounded-2xl rounded-bl-none p-3 shadow-sm text-sm flex items-center space-x-2">
                            <Sparkles className="w-4 h-4 animate-spin text-blue-500" />
                            <span>सोच्दै छु...</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Input */}
            <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
                <form onSubmit={handleSend} className="flex space-x-2">
                    <button
                        type="button"
                        onClick={handleVoiceInput}
                        className={`p-2 rounded-full transition-colors ${isListening ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-red-600'}`}
                        title="बोलेर लेख्नुहोस् (Voice Input)"
                    >
                        <Mic className="w-5 h-5" />
                    </button>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={`${activePersonaData.name.split(' ')[0]}लाई सोध्नुहोस्...`}
                        className="flex-1 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-full px-4 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm outline-none placeholder-gray-400 dark:placeholder-gray-500"
                    />
                    <button 
                        type="submit"
                        disabled={loading || !input.trim()}
                        className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition-colors disabled:opacity-50"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </form>
            </div>
        </div>
    </div>
  );
};

export default AIChat;