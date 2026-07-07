import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MessageSquare, User, Zap, Loader2, Sparkles } from 'lucide-react';
import { chatService } from '../services/api';
import { useLocation } from 'react-router-dom';

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const chatEndRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    loadChatHistory();
    if (location.state?.initialPrompt) {
      setInput(location.state.initialPrompt);
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadChatHistory = async () => {
    try {
      const response = await chatService.getHistory();
      const formatted = [];
      response.data.forEach(h => {
        formatted.push({ type: 'user', text: h.prompt });
        formatted.push({ type: 'bot', text: h.response });
      });
      setMessages(formatted);
    } catch (err) {
      console.error(err);
    } finally {
      setInitialLoading(false);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages([...messages, { type: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const response = await chatService.sendMessage(userMsg);
      setMessages(prev => [...prev, { type: 'bot', text: response.data.response }]);
    } catch (err) {
      setMessages(prev => [...prev, { type: 'bot', text: 'Sorry, the deep learning matrix is currently unreachable.' }]);
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh]">
        <Loader2 className="w-16 h-16 animate-spin text-primary mb-6" />
        <p className="text-[10px] uppercase font-black tracking-[0.2em] text-primary animate-pulse">Initializing Neural Link...</p>
      </div>
    );
  }

  return (
    <div className="container py-12 flex-1 flex flex-col max-w-5xl h-full">
      <div className="flex items-center gap-6 mb-10">
        <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center border-primary-glow/50 relative overflow-hidden shrink-0">
          <div className="absolute top-0 left-0 w-full h-[300%] bg-gradient-to-b from-primary/20 to-transparent animate-[scanning_3s_infinite] pointer-events-none"></div>
          <Sparkles className="w-8 h-8 text-primary animate-pulse" />
        </div>
        <div>
          <h1 className="text-4xl font-black tracking-tighter">Strategic Intelligence</h1>
          <p className="text-[10px] text-primary font-black uppercase tracking-[0.3em]">Gemini AI Core</p>
        </div>
      </div>

      <div className="card-pro flex-1 flex flex-col p-6 overflow-hidden h-[calc(100vh-280px)]">
        <div className="flex-1 overflow-y-auto pr-4 space-y-6 scroll-smooth">
          <AnimatePresence mode="popLayout">
            {messages.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-24 h-24 mb-6 rounded-full glass border-white/5 flex items-center justify-center">
                   <MessageSquare className="w-10 h-10 text-text-muted" />
                </div>
                <p className="text-2xl font-black mb-3 text-white/50">Awaiting Directive</p>
                <p className="text-sm text-text-muted italic max-w-md">"Analyze the historical price variance of the MacBook Pro M3."</p>
              </motion.div>
            ) : (
              messages.map((msg, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-end gap-3 ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center text-white relative ${
                    msg.type === 'user' ? 'bg-surface-elevated shadow-lg' : 'glass border-primary-glow shadow-[0_0_15px_var(--primary-glow)]'
                  }`}>
                    {msg.type === 'user' ? <User className="w-4 h-4" /> : (
                      <>
                        <div className="absolute inset-0 bg-primary/20 rounded-xl animate-pulse"></div>
                        <Zap className="w-5 h-5 text-primary relative z-10" />
                      </>
                    )}
                  </div>
                  <div className={`max-w-[75%] p-5 rounded-2xl text-sm leading-relaxed ${
                    msg.type === 'user' 
                      ? 'bg-surface-elevated text-white rounded-br-sm' 
                      : 'bg-primary/5 border border-primary/20 text-white shadow-lg rounded-bl-sm'
                  }`}>
                    <p style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</p>
                  </div>
                </motion.div>
              ))
            )}
            {loading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-end gap-3">
                <div className="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center text-primary glass border-primary-glow relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-xl animate-pulse"></div>
                  <Zap className="w-5 h-5 relative z-10 animate-spin" />
                </div>
                <div className="bg-primary/5 border border-primary/20 p-5 rounded-2xl rounded-bl-sm flex items-center gap-1.5 h-[58px]">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={chatEndRef} className="h-4" />
        </div>

        <form onSubmit={handleSend} className="mt-6 border-t border-white/5 pt-6 relative group">
          <div className="absolute -inset-1 blur-xl opacity-0 group-focus-within:opacity-20 bg-gradient-to-r from-primary to-secondary transition-opacity pointer-events-none rounded-2xl"></div>
          <div className="relative flex gap-3">
            <input 
              className="input-pro !bg-surface-elevated !border-transparent flex-1 focus:!border-primary !py-4 !px-6" 
              placeholder="Transmit inquiry to intelligence core..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button 
              type="submit" 
              className="btn-pro btn-pro-primary !py-0 !px-8 min-w-[120px]"
              disabled={loading || !input.trim()}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
