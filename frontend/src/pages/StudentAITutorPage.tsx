import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { PageHeader } from '@/components/ui/Cards';
import type { ChatMessage } from '@/types';

const responses = [
  "I can see from your recent activity that you're doing great with visual problems. Let's try a word problem that uses a real-world example.",
  "Based on your learning profile, you prefer step-by-step explanations. Let me break this down one step at a time.",
  "I've noticed your focus is highest in the first 15 minutes. Let's do a quick 10-minute session with a short break after.",
  "Great question! Let me explain that in a simple way. Think of it like building blocks — each piece connects to the next.",
];

export function StudentAITutorPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'm0', role: 'assistant', content: "Hi Alex! I noticed you did well on the fractions quiz yesterday. Today I think we should try some word problems. Ready to start?", timestamp: new Date().toISOString() },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' }); }, [messages, typing]);

  const send = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { id: Math.random().toString(36).slice(2), role: 'user', content: input, timestamp: new Date().toISOString() }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, { id: Math.random().toString(36).slice(2), role: 'assistant', content: responses[messages.length % responses.length], timestamp: new Date().toISOString() }]);
    }, 1200);
  };

  return (
    <DashboardLayout role="student">
      <PageHeader title="AI Tutor" subtitle="Your personal AI tutor that perceives, remembers, and adapts to how you learn." />

      <div className="card p-0 overflow-hidden max-w-3xl">
        <div className="flex items-center gap-2 px-5 py-4 bg-navy-900 text-white">
          <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center"><Sparkles className="w-4 h-4 text-accent-400" /></div>
          <div>
            <p className="font-semibold text-sm">EduAdapt AI Tutor</p>
            <p className="text-xs text-slate-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-success-400 rounded-full" /> Active · Adapting in real time</p>
          </div>
        </div>
        <div ref={scrollRef} className="h-96 overflow-y-auto scrollbar-thin p-5 space-y-4 bg-slate-50 dark:bg-navy-950">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3.5 rounded-2xl ${msg.role === 'user' ? 'bg-navy-900 text-white' : 'card'}`}>
                <p className="text-sm leading-relaxed">{msg.content}</p>
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start"><div className="card p-3.5 flex gap-1">
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse-soft" />
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse-soft" style={{ animationDelay: '0.2s' }} />
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse-soft" style={{ animationDelay: '0.4s' }} />
            </div></div>
          )}
        </div>
        <div className="flex gap-2 p-4 border-t border-slate-200 dark:border-navy-800">
          <input className="input text-sm" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Talk to your AI tutor..." />
          <button onClick={send} className="btn-primary px-3"><Send className="w-4 h-4" /></button>
        </div>
      </div>
    </DashboardLayout>
  );
}
