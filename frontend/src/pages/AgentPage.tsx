import { useState } from 'react';
import { Bot, Eye, Brain, Lightbulb, Calendar, Play, RefreshCw, Send, Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/ui/Cards';
import type { ChatMessage } from '@/types';

const architecture = [
  { icon: Eye, name: 'Perception', desc: 'Understand student activity and performance in real time.' },
  { icon: Brain, name: 'Memory', desc: 'Remember learning preferences and previous progress.' },
  { icon: Lightbulb, name: 'Reasoning', desc: 'Identify what the student is struggling with.' },
  { icon: Calendar, name: 'Planning', desc: 'Choose the next best learning activity.' },
  { icon: Play, name: 'Action', desc: 'Provide lessons, questions, hints, and interventions.' },
  { icon: RefreshCw, name: 'Feedback Loop', desc: 'Observe the student\'s response and adapt.' },
];

const flow = ['Student', 'AI Tutor', 'Perception', 'Memory', 'Reasoning', 'Planning', 'Action', 'Student Feedback', 'Continuous Adaptation'];

const initialMessages: ChatMessage[] = [
  { id: 'm0', role: 'assistant', content: "Hi Alex! I noticed you did well on the fractions quiz yesterday. Today I think we should try some word problems. Ready to start?", timestamp: new Date().toISOString() },
];

export function AgentPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);

  const agentResponses: string[] = [
    "I can see from your recent activity that you're doing great with visual problems. Let's try a word problem that uses a real-world example. Imagine you have a pizza cut into 8 slices...",
    "Based on your learning profile, you prefer step-by-step explanations. Let me break this down: First, let's understand what the question is asking. Then we'll solve it together one step at a time.",
    "I've noticed your focus is highest in the first 15 minutes. Let's do a quick 10-minute session with a short break after. I'll adjust the difficulty based on how you're doing.",
  ];

  const send = () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = { id: Math.random().toString(36).slice(2), role: 'user', content: input, timestamp: new Date().toISOString() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const res = agentResponses[messages.length % agentResponses.length];
      setMessages((prev) => [...prev, { id: Math.random().toString(36).slice(2), role: 'assistant', content: res, timestamp: new Date().toISOString() }]);
      setTyping(false);
    }, 1500);
  };

  return (
    <div className="pt-20">
      <section className="section-pad">
        <div className="container-max">
          <PageHeader title="EduAdapt AI Tutor" subtitle="The flagship Agentic AI — it perceives, remembers, reasons, plans, acts, and continuously adapts to each student." />

          <div className="card p-6 mb-8 bg-gradient-to-br from-navy-900 to-navy-950 text-white border-0">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center"><Bot className="w-6 h-6 text-accent-400" /></div>
              <div>
                <h3 className="text-lg font-semibold">Agent Architecture</h3>
                <p className="text-sm text-slate-300">Six capabilities working in a continuous loop</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {architecture.map((a, i) => (
                <div key={a.name} className="rounded-xl bg-white/5 p-4 hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-accent-500/20 flex items-center justify-center"><a.icon className="w-4 h-4 text-accent-400" /></div>
                    <span className="text-xs font-bold text-accent-400">0{i + 1}</span>
                  </div>
                  <p className="font-semibold text-sm">{a.name}</p>
                  <p className="text-xs text-slate-300 mt-1">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6 mb-8">
            <h3 className="font-semibold text-navy-950 dark:text-white mb-4">Agent Flow</h3>
            <div className="flex flex-col items-center gap-1">
              {flow.map((step, i) => (
                <div key={step} className="flex flex-col items-center">
                  <span className={`px-4 py-2 rounded-lg text-sm font-medium ${step === 'AI Tutor' ? 'bg-navy-900 text-white' : 'bg-navy-50 dark:bg-navy-800 text-navy-700 dark:text-slate-300'}`}>{step}</span>
                  {i < flow.length - 1 && <span className="text-slate-300 dark:text-navy-600">↓</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="card p-0 overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-4 bg-navy-900 text-white">
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center"><Sparkles className="w-4 h-4 text-accent-400" /></div>
              <div>
                <p className="font-semibold text-sm">EduAdapt AI Tutor</p>
                <p className="text-xs text-slate-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-success-400 rounded-full" /> Active · Adapting in real time</p>
              </div>
            </div>
            <div className="h-96 overflow-y-auto scrollbar-thin p-5 space-y-4 bg-slate-50 dark:bg-navy-950">
              {messages.map((msg) => (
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
              <input className="input text-sm" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="Talk to your AI tutor..." />
              <button onClick={send} className="btn-primary px-3"><Send className="w-4 h-4" /></button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
