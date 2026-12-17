import { useState } from 'react';
import { Zap, BookOpen, FileText, HelpCircle, Lightbulb, Eye, Send, Sparkles, Volume2 } from 'lucide-react';
import { PageHeader } from '@/components/ui/Cards';
import { useToast } from '@/context/ToastContext';

const features = [
  { icon: BookOpen, label: 'Simplify complex text' },
  { icon: FileText, label: 'Summarize lessons' },
  { icon: HelpCircle, label: 'Answer questions' },
  { icon: Lightbulb, label: 'Alternative explanations' },
  { icon: Eye, label: 'Generate quick revision notes' },
  { icon: Sparkles, label: 'Short, concise responses' },
];

const responses: Record<string, string> = {
  photosynthesis: 'Photosynthesis is the process plants use to make their own food using sunlight, water and carbon dioxide.',
  gravity: 'Gravity is the force that pulls objects toward each other. On Earth, it pulls everything toward the ground.',
  fractions: 'Fractions show parts of a whole. The bottom number is how many parts the whole is divided into. The top number is how many of those parts you have.',
  default: 'Here is a simple, clear explanation tailored to your learning style. This concept can be broken down into easy steps that build on what you already know.',
};

export function SLMPage() {
  const [question, setQuestion] = useState('What is photosynthesis?');
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const ask = () => {
    if (!question.trim()) { showToast('Please enter a question', 'error'); return; }
    setLoading(true);
    setAnswer(null);
    setTimeout(() => {
      const lower = question.toLowerCase();
      let res = responses.default;
      if (lower.includes('photo')) res = responses.photosynthesis;
      else if (lower.includes('gravity')) res = responses.gravity;
      else if (lower.includes('fraction')) res = responses.fractions;
      setAnswer(res);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="pt-20">
      <section className="section-pad">
        <div className="container-max">
          <PageHeader title="EduAdapt SLM" subtitle="A Small Language Model designed for fast, concise, personalized responses — perfect for real-time learning support." />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {features.map((f) => (
              <div key={f.label} className="card-hover p-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-navy-50 dark:bg-navy-800 flex items-center justify-center flex-shrink-0"><f.icon className="w-5 h-5 text-navy-600 dark:text-accent-400" /></div>
                <span className="text-sm font-medium text-navy-950 dark:text-white">{f.label}</span>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-navy-600 dark:text-accent-400" />
                <h3 className="font-semibold text-navy-950 dark:text-white">Ask the SLM</h3>
              </div>
              <label className="label">Student Question</label>
              <input className="input mb-4" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="What is photosynthesis?" onKeyDown={(e) => e.key === 'Enter' && ask()} />
              <button onClick={ask} disabled={loading} className="btn-primary w-full py-3">
                {loading ? 'Generating...' : 'Ask EduAdapt SLM'} {!loading && <Send className="w-4 h-4" />}
              </button>

              <div className="mt-6">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">Try these:</p>
                <div className="flex flex-wrap gap-2">
                  {['What is photosynthesis?', 'What is gravity?', 'What are fractions?'].map((q) => (
                    <button key={q} onClick={() => setQuestion(q)} className="text-xs px-3 py-1.5 rounded-lg bg-navy-50 dark:bg-navy-800 text-navy-700 dark:text-slate-300 hover:bg-navy-100 dark:hover:bg-navy-700 transition-colors">{q}</button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {loading && (
                <div className="card p-6 space-y-3">
                  <div className="skeleton h-4 w-3/4" />
                  <div className="skeleton h-4 w-full" />
                  <div className="skeleton h-4 w-5/6" />
                </div>
              )}
              {!loading && !answer && (
                <div className="card p-12 text-center">
                  <Zap className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm text-slate-400">The SLM response will appear here</p>
                </div>
              )}
              {!loading && answer && (
                <div className="animate-slide-up space-y-4">
                  <div className="card p-6 bg-navy-50 dark:bg-navy-800 border-navy-100 dark:border-navy-700">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-4 h-4 text-accent-500" />
                      <p className="text-xs font-semibold text-accent-600 dark:text-accent-400 uppercase">EduAdapt SLM Response</p>
                    </div>
                    <p className="text-navy-950 dark:text-white leading-relaxed">{answer}</p>
                    <button onClick={() => showToast('Reading aloud...', 'info')} className="mt-3 text-xs text-navy-600 dark:text-accent-400 flex items-center gap-1 hover:underline"><Volume2 className="w-3.5 h-3.5" /> Read aloud</button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {['Make it simpler', 'Explain with example', 'Explain visually', 'Give me a quiz'].map((a) => (
                      <button key={a} onClick={() => { setQuestion(a); showToast(`${a} — generating...`, 'info'); }} className="btn-secondary text-xs py-2.5">{a}</button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
