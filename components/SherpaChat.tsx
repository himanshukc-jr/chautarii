import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User as UserIcon } from 'lucide-react';
import { askSherpaBot } from '../services/geminiService';

const SherpaChat: React.FC = () => {
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([
    { role: 'model', text: 'नमस्ते! म शेर्पा हुँ, तपाईंको एआई साथी। मलाई नेपालको पर्यटन, संस्कृति वा अन्य कुनै पनि विषयमा सोध्न सक्नुहुन्छ।' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const response = await askSherpaBot(messages, userMsg);
    
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setLoading(false);
  };

  return (
    <div className="h-[calc(100vh-2rem)] flex flex-col bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 dark:bg-blue-800 p-4 flex items-center space-x-3 text-white">
            <div className="bg-white/20 p-2 rounded-full">
                <Bot className="w-6 h-6" />
            </div>
            <div>
                <h2 className="font-bold">शेर्पा एआई (Sherpa AI)</h2>
                <p className="text-xs text-blue-100">हिमालबाट सधैं अनलाइन</p>
            </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-950" ref={scrollRef}>
            {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`
                        max-w-[80%] rounded-2xl p-3 text-sm leading-relaxed
                        ${msg.role === 'user' 
                            ? 'bg-red-600 text-white rounded-br-none' 
                            : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-bl-none shadow-sm'}
                    `}>
                        {msg.text}
                    </div>
                </div>
            ))}
            {loading && (
                <div className="flex justify-start">
                    <div className="bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-700 rounded-2xl rounded-bl-none p-3 shadow-sm text-sm">
                        लेख्दै हुनुहुन्छ...
                    </div>
                </div>
            )}
        </div>

        {/* Input */}
        <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
            <form onSubmit={handleSend} className="flex space-x-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="सगरमाथा, मोमो वा जे पनि सोध्नुहोस्..."
                    className="flex-1 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-full px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm outline-none placeholder-gray-400 dark:placeholder-gray-500"
                />
                <button 
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full transition-colors disabled:opacity-50"
                >
                    <Send className="w-5 h-5" />
                </button>
            </form>
        </div>
    </div>
  );
};

export default SherpaChat;