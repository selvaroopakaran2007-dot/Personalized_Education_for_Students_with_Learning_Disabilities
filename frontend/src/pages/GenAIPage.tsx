import { useState } from 'react';
import { Sparkles, Save, RefreshCw, BookOpen, Volume2, FileText, Image, ListChecks, BookA, Wand2 } from 'lucide-react';
import { PageHeader } from '@/components/ui/Cards';
import { useToast } from '@/context/ToastContext';

const preferences = ['Simple Text', 'Visual', 'Example Based', 'Story Based', 'Step-by-Step', 'Quiz'];
const difficulties = ['Beginner', 'Intermediate', 'Advanced'];

const generatedContent: Record<string, string> = {
  'Newton\'s Laws': `**Newton's First Law (Law of Inertia)**
An object at rest stays at rest, and an object in motion stays in motion unless acted upon by an outside force.

**Newton's Second Law**
Force equals mass times acceleration (F = ma). The heavier an object, the more force you need to move it.

**Newton's Third Law**
For every action, there is an equal and opposite reaction. When you push something, it pushes back with the same force.

**Real-world example:** When you jump, your legs push down on the ground. The ground pushes back up, launching you into the air!`,
  default: `**Lesson: Understanding the Topic**

This concept can be broken down into simple, manageable parts:

1. **What it is:** A clear definition in everyday language
2. **Why it matters:** How it connects to things you already know
3. **How it works:** Step-by-step breakdown
4. **Example:** A real-world example you can relate to
5. **Practice:** Try it yourself with a simple exercise

**Key takeaway:** This concept builds on fundamental principles you already understand.`,
};

export function GenAIPage() {
  const [topic, setTopic] = useState("Newton's Laws");
  const [pref, setPref] = useState('Step-by-Step');
  const [difficulty, setDifficulty] = useState('Beginner');
  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const generate = () => {
    if (!topic.trim()) { showToast('Please enter a topic', 'error'); return; }
    setLoading(true);
    setContent(null);
    setTimeout(() => {
      setContent(generatedContent[topic] || generatedContent.default);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="pt-20">
      <section className="section-pad">
        <div className="container-max">
          <PageHeader title="AI Content Studio" subtitle="Generate personalized, accessible educational content — lessons, flashcards, quizzes, visual aids, and more." />

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card p-6 space-y-5">
              <div className="flex items-center gap-2 mb-2">
                <Wand2 className="w-5 h-5 text-navy-600 dark:text-accent-400" />
                <h3 className="font-semibold text-navy-950 dark:text-white">Content Generator</h3>
              </div>

              <div>
                <label className="label">Topic</label>
                <input className="input" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Explain Newton's Laws" />
              </div>

              <div>
                <label className="label">Learning Preference</label>
                <div className="grid grid-cols-3 gap-2">
                  {preferences.map((p) => (
                    <button key={p} onClick={() => setPref(p)} className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${pref === p ? 'bg-navy-900 text-white' : 'bg-slate-100 dark:bg-navy-800 text-navy-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-navy-700'}`}>{p}</button>
                  ))}
                </div>
              </div>

              <div>
                <label className="label">Difficulty</label>
                <div className="grid grid-cols-3 gap-2">
                  {difficulties.map((d) => (
                    <button key={d} onClick={() => setDifficulty(d)} className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${difficulty === d ? 'bg-accent-600 text-white' : 'bg-slate-100 dark:bg-navy-800 text-navy-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-navy-700'}`}>{d}</button>
                  ))}
                </div>
              </div>

              <button onClick={generate} disabled={loading} className="btn-primary w-full py-3">
                {loading ? 'Generating...' : 'Generate Learning Content'} {!loading && <Sparkles className="w-4 h-4" />}
              </button>
            </div>

            <div className="space-y-4">
              {loading && (
                <div className="card p-6 space-y-3">
                  <div className="skeleton h-6 w-1/2" />
                  <div className="skeleton h-4 w-full" />
                  <div className="skeleton h-4 w-5/6" />
                  <div className="skeleton h-4 w-full" />
                  <div className="skeleton h-4 w-3/4" />
                </div>
              )}
              {!loading && !content && (
                <div className="card p-12 text-center">
                  <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm text-slate-400">Generated content will appear here</p>
                </div>
              )}
              {!loading && content && (
                <div className="animate-slide-up space-y-4">
                  <div className="card p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="badge-accent">{pref}</span>
                        <span className="badge-navy">{difficulty}</span>
                      </div>
                      <span className="text-xs text-slate-400">Generated just now</span>
                    </div>
                    <div className="prose prose-sm max-w-none dark:prose-invert">
                      <pre className="whitespace-pre-wrap text-sm text-navy-950 dark:text-slate-200 font-sans leading-relaxed">{content}</pre>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {[
                      { icon: Save, label: 'Save', action: 'Content saved!' },
                      { icon: RefreshCw, label: 'Regenerate', action: 'Regenerating...' },
                      { icon: BookOpen, label: 'Simplify', action: 'Simplifying...' },
                      { icon: ListChecks, label: 'Create Quiz', action: 'Creating quiz...' },
                      { icon: Volume2, label: 'Read Aloud', action: 'Reading aloud...' },
                    ].map((b) => (
                      <button key={b.label} onClick={() => showToast(b.action, 'success')} className="btn-secondary text-xs py-2.5 flex-col gap-1">
                        <b.icon className="w-4 h-4" /> {b.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: FileText, label: 'Simplified Lessons' },
              { icon: Image, label: 'Visual Learning Aids' },
              { icon: BookA, label: 'Flashcards' },
              { icon: ListChecks, label: 'Practice Questions' },
            ].map((c) => (
              <div key={c.label} className="card-hover p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-navy-50 dark:bg-navy-800 flex items-center justify-center"><c.icon className="w-5 h-5 text-navy-600 dark:text-accent-400" /></div>
                <span className="text-sm font-medium text-navy-950 dark:text-white">{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
