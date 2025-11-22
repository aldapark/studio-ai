import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Menu, Loader2, Sparkles } from 'lucide-react';

interface HomeViewProps {
  onMenuClick: () => void;
}

interface Message {
  id: number;
  text: string;
  sender: 'assistant' | 'user';
  timestamp: string;
}

const HomeView: React.FC<HomeViewProps> = ({ onMenuClick }) => {
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [currentDate, setCurrentDate] = useState('');

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hai! Selamat datang di AlDA Studio v3.0 by Alda Park. Mau berkreasi dengan foto apa hari ini?",
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    },
    {
      id: 2,
      text: "Pilih menu di samping untuk mulai, atau ketik 'bantuan' jika bingung.",
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  useEffect(() => {
    // Set formatted date in Indonesian
    const date = new Date();
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(date.toLocaleDateString('id-ID', options));
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate response
    setTimeout(() => {
      setIsTyping(false);
      const replyMessage: Message = {
        id: Date.now() + 1,
        text: "Maaf, saya hanya simulasi chat saat ini! Silakan gunakan menu 'Fashion' di samping untuk fitur utama kami.",
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, replyMessage]);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto relative">
      {/* Header */}
      <header className="flex items-center justify-between pb-6 mb-2 border-b border-stone-100">
        <div className="flex items-center gap-4">
          <button 
            onClick={onMenuClick}
            className="md:hidden p-2 bg-white rounded-xl shadow-sm border border-rose-100 text-gray-600 hover:bg-rose-50"
          >
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center border-2 border-white shadow-sm">
              <Sparkles className="w-6 h-6 text-rose-500" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">AlDA Assistant</h2>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
                <span className="text-xs text-gray-400">Online</span>
              </div>
            </div>
          </div>
        </div>
        <div className="text-xs text-gray-400 font-medium hidden sm:block bg-white px-3 py-1 rounded-full shadow-sm border border-stone-100">
          {currentDate}
        </div>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto pr-2 -mr-2 space-y-6 pb-24">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
             <div className={`w-8 h-8 rounded-full flex shrink-0 items-center justify-center shadow-sm mt-1
               ${msg.sender === 'assistant' ? 'bg-rose-100 text-rose-500' : 'bg-stone-200 text-gray-500'}
             `}>
               {msg.sender === 'assistant' ? <Bot size={16} /> : <User size={16} />}
             </div>
             <div className={`flex flex-col max-w-[80%] ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`
                  py-3 px-5 rounded-2xl shadow-sm text-sm leading-relaxed
                  ${msg.sender === 'assistant' 
                    ? 'bg-rose-50 text-gray-700 rounded-tl-none border border-rose-100' 
                    : 'bg-white text-gray-700 rounded-tr-none border border-stone-100'
                  }
                `}>
                  {msg.text}
                </div>
                <span className="text-[10px] text-gray-400 mt-1 px-1">
                  {msg.timestamp}
                </span>
             </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-rose-100 flex shrink-0 items-center justify-center shadow-sm text-rose-500 mt-1">
              <Bot size={16} />
            </div>
            <div className="bg-rose-50 py-3 px-5 rounded-2xl rounded-tl-none border border-rose-100 flex items-center gap-1">
               <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
               <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
               <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-bounce"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 right-0 bg-stone-50 pt-4 pb-2">
        <form onSubmit={handleSend} className="relative flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ketik pesan untuk AlDA..."
            className="w-full py-4 pl-6 pr-14 rounded-full bg-white border border-gray-200 shadow-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-100 focus:border-teal-300 transition-all"
          />
          <button 
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="absolute right-2 p-2.5 rounded-full bg-teal-300 text-teal-900 shadow-md hover:bg-teal-400 disabled:opacity-50 disabled:hover:bg-teal-300 transition-colors"
          >
            <Send size={18} />
          </button>
        </form>
        <div className="mt-3 text-center text-xs text-gray-400 font-medium">
          © 2025. AlDA Studio v3.0 by Alda Park
        </div>
      </div>
    </div>
  );
};

export default HomeView;