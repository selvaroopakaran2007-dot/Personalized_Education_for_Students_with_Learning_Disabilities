import { useState } from 'react';
import { MessageSquare, Tag, FileText, Smile, Brain, Sparkles, Send, BookOpen } from 'lucide-react';
import { PageHeader } from '@/components/ui/Cards';
import { useToast } from '@/context/ToastContext';

const features = [
  { icon: Tag, title: 'Text Classification', desc: 'Categorize student responses by topic and difficulty area.' },
  { icon: FileText, title: 'Keyword Extraction', desc: 'Identify key concepts and terms from learning text.' },
  { icon: BookOpen, title: 'Summarization', desc: 'Condense long educational text into digestible summaries.' },
  { icon: Smile, title: 'Sentiment Analysis', desc: 'Detect emotional signals and frustration in responses.' },
  { icon: Brain, title: 'Named Entity Recognition', desc: 'Extract subjects, concepts, and entities from text.' },
  { icon: Sparkles, title: 'Simplification', desc: 'Rewrite complex text into simpler, accessible language.' },
];

export function NLPPage() {
  const [input, setInput] = useState('I find it really hard to understand fractions. When I see numbers on top of each other I get confused and frustrated.');
  const [result, setResult] = useState<null | {
    difficulty: string; concepts: string[]; emotion: string; intervention: string; simplified: string;
  }>(null);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const analyze = () => {
    if (!input.trim()) { showToast('Please enter some text', 'error'); return; }
    setLoading(true);
    setTimeout(() => {
      setResult({
        difficulty: 'Fractions — mathematical notation confusion',
        concepts: ['Fractions', 'Numbers', 'Mathematical notation'],
        emotion: 'Frustration / Low confidence',
        intervention: 'Use visual representation of fractions (pizza model). Break into step-by-step with diagrams. Start with simple examples.',
        simplified: 'Fractions are just parts of a whole. Think of a pizza cut into slices. The bottom number tells you how many slices there are. The top number tells you how many you have.',
      });
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="pt-20">
      <section className="section-pad">
        <div className="container-max">
          <PageHeader title="AI Language Understanding" subtitle="NLP analyzes student responses, teacher observations, and diagnostic reports to understand learning needs." />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {features.map((f) => (
              <div key={f.title} className="card-hover p-5">
                <div className="w-10 h-10 rounded-xl bg-navy-50 dark:bg-navy-800 flex items-center justify-center mb-3"><f.icon className="w-5 h-5 text-navy-600 dark:text-accent-400" /></div>
                <h3 className="font-semibold text-navy-950 dark:text-white text-sm mb-1">{f.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare className="w-5 h-5 text-navy-600 dark:text-accent-400" />
                <h3 className="font-semibold text-navy-950 dark:text-white">Text Analysis Interface</h3>
              </div>
              <label className="label">Student Response / Teacher Observation</label>
              <textarea
                className="input min-h-[160px] resize-y mb-4"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter student response or teacher observation..."
              />
              <button onClick={analyze} disabled={loading} className="btn-primary w-full py-3">
                {loading ? 'Analyzing...' : 'Analyze with NLP'} {!loading && <Send className="w-4 h-4" />}
              </button>
            </div>

            <div className="space-y-4">
              {loading && (
                <div className="card p-6 space-y-3">
                  {[1,2,3,4].map(i => <div key={i} className="skeleton h-12" />)}
                </div>
              )}
              {!loading && !result && (
                <div className="card p-12 text-center">
                  <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm text-slate-400">Analysis results will appear here</p>
                </div>
              )}
              {!loading && result && (
                <div className="space-y-3 animate-slide-up">
                  <div className="card p-4">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Detected Difficulty</p>
                    <p className="text-sm text-navy-950 dark:text-white">{result.difficulty}</p>
                  </div>
                  <div className="card p-4">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Key Concepts</p>
                    <div className="flex flex-wrap gap-1.5">{result.concepts.map(c => <span key={c} className="badge-navy">{c}</span>)}</div>
                  </div>
                  <div className="card p-4">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Emotional Signal</p>
                    <p className="text-sm text-warning-600">{result.emotion}</p>
                  </div>
                  <div className="card p-4">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Suggested Intervention</p>
                    <p className="text-sm text-navy-800 dark:text-slate-200">{result.intervention}</p>
                  </div>
                  <div className="card p-4 bg-navy-50 dark:bg-navy-800 border-navy-100 dark:border-navy-700">
                    <p className="text-xs font-semibold text-accent-600 dark:text-accent-400 uppercase mb-1 flex items-center gap-1"><Sparkles className="w-3 h-3" /> Simplified Explanation</p>
                    <p className="text-sm text-navy-800 dark:text-slate-200">{result.simplified}</p>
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
