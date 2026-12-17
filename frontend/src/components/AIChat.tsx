import { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Volume2 } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import type { ChatMessage } from '@/types';

const initialMessages: ChatMessage[] = [
  {
    id: 'm0',
    role: 'assistant',
    content: "Hi! I'm your EduAdapt AI Tutor. I'm here to help you learn in a way that works for you. What would you like to explore today?",
    timestamp: new Date().toISOString(),
    actions: [
      { label: 'Explain simply', type: 'simplify' },
      { label: 'Give example', type: 'example' },
      { label: 'Show visual', type: 'visual' },
      { label: 'Give practice', type: 'practice' },
    ],
  },
];

const aiResponses: Record<string, string> = {
  fractions: "No problem! Let's learn fractions step by step. A fraction like 3/4 means you have 3 parts out of 4 equal parts. Imagine a pizza cut into 4 slices — if you eat 3, you've eaten 3/4 of the pizza!",
  photosynthesis: "Photosynthesis is the process plants use to make their own food. They take in sunlight, water, and carbon dioxide, and produce sugar (food) and oxygen. Think of leaves as tiny solar-powered kitchens!",
  default: "Great question! Let me break this down for you. I'll explain it in a simple, step-by-step way that matches how you learn best. What specific part would you like me to focus on?",
};

export function AIChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { showToast } = useToast();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { id: Math.random().toString(36).slice(2), role: 'user', content: text, timestamp: new Date().toISOString() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const lower = text.toLowerCase();
      let response = aiResponses.default;
      if (lower.includes('fraction')) response = aiResponses.fractions;
      else if (lower.includes('photo')) response = aiResponses.photosynthesis;

      const aiMsg: ChatMessage = {
        id: Math.random().toString(36).slice(2),
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
        actions: [
          { label: 'Make it simpler', type: 'simplify' },
          { label: 'Explain with example', type: 'example' },
          { label: 'Explain visually', type: 'visual' },
          { label: 'Give me a quiz', type: 'quiz' },
        ],
      };
      setTyping(false);
      setMessages((prev) => [...prev, aiMsg]);
    }, 1200);
  };

  const handleAction = (action: string) => {
    const actionTexts: Record<string, string> = {
      simplify: 'Can you make this simpler?',
      example: 'Can you give me an example?',
      visual: 'Can you explain this visually?',
      practice: 'Can you give me some practice?',
      quiz: 'Can you give me a quiz on this?',
    };
    sendMessage(actionTexts[action] || 'Tell me more');
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-navy-900 text-white shadow-float hover:shadow-glow hover:scale-105 transition-all duration-200 group"
          aria-label="Ask EduAdapt AI"
        >
          <div className="relative">
            <Sparkles className="w-5 h-5 text-accent-400" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-success-400 rounded-full animate-pulse-soft" />
          </div>
          <span className="font-medium text-sm">Ask EduAdapt AI</span>
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] sm:w-96 h-[32rem] card shadow-float flex flex-col overflow-hidden animate-slide-up">
          <div className="flex items-center justify-between px-4 py-3.5 bg-navy-900 text-white">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center"><Sparkles className="w-4 h-4 text-accent-400" /></div>
              <div>
                <p className="font-semibold text-sm">EduAdapt AI Tutor</p>
                <p className="text-xs text-slate-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-success-400 rounded-full" /> Online</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin px-4 py-4 space-y-4 bg-slate-50 dark:bg-navy-950">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] ${msg.role === 'user' ? 'bg-navy-900 text-white' : 'card p-3'}`}>
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                  {msg.actions && (
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {msg.actions.map((a, i) => (
                        <button key={i} onClick={() => handleAction(a.type)} className="text-xs px-2.5 py-1.5 rounded-lg bg-navy-50 dark:bg-navy-800 text-navy-700 dark:text-slate-300 hover:bg-navy-100 dark:hover:bg-navy-700 transition-colors border border-navy-100 dark:border-navy-700">
                          {a.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="card p-3 flex gap-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse-soft" />
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse-soft" style={{ animationDelay: '0.2s' }} />
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse-soft" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            )}
          </div>

          <div className="px-4 py-3 border-t border-slate-200 dark:border-navy-800 bg-white dark:bg-navy-900">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                placeholder="Ask me anything..."
                className="input text-sm py-2"
                aria-label="Message input"
              />
              <button onClick={() => sendMessage(input)} className="btn-primary px-3 py-2" aria-label="Send message">
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="flex gap-1.5 mt-2">
              <button onClick={() => showToast('Reading aloud...', 'info')} className="text-xs text-slate-400 hover:text-navy-600 flex items-center gap-1"><Volume2 className="w-3 h-3" /> Read aloud</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
