import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Network, MessageSquare, Zap, Sparkles, Bot, Database } from 'lucide-react';
import { SectionHeader } from '@/components/ui/Cards';
import { architectureComponents, apiEndpoints } from '@/data/mockData';

const stack = [
  { id: 'data', name: 'Student Data', desc: 'Raw learning behavior, performance, and interaction data collected from the platform.', icon: Database, color: 'from-slate-500 to-slate-700' },
  { id: 'ml', name: 'Machine Learning', desc: 'Logistic Regression, Random Forest, SVM, Decision Tree, Gradient Boosting. Creates baseline student profiles and predictions.', icon: BarChart3, color: 'from-navy-500 to-navy-700', link: '/ml' },
  { id: 'dl', name: 'Deep Learning', desc: 'MLP, CNN, RNN, LSTM, Transformer. Captures complex patterns and temporal dependencies in learning behavior.', icon: Network, color: 'from-accent-500 to-accent-700', link: '/dl' },
  { id: 'nlp', name: 'NLP', desc: 'Text classification, NER, summarization, keyword extraction, sentiment analysis of student and teacher text.', icon: MessageSquare, color: 'from-success-500 to-success-700', link: '/nlp' },
  { id: 'slm', name: 'Small Language Model', desc: 'Fast, concise explanations, summaries, and alternative explanations tailored to each student.', icon: Zap, color: 'from-warning-500 to-warning-700', link: '/slm' },
  { id: 'genai', name: 'Generative AI', desc: 'Creates simplified lessons, visual aids, flashcards, quizzes, and story-based explanations.', icon: Sparkles, color: 'from-navy-600 to-accent-600', link: '/genai' },
  { id: 'agent', name: 'Agentic AI Tutor', desc: 'Perceives, remembers, reasons, plans, acts, and adapts. The flagship orchestrator of the platform.', icon: Bot, color: 'from-accent-600 to-navy-700', link: '/agent' },
  { id: 'output', name: 'Personalized Learning', desc: 'The result: a continuously adapting learning experience for every student.', icon: Sparkles, color: 'from-slate-500 to-slate-700' },
];

export function AITechnologyPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedComp = architectureComponents.find((c) => c.id === selected);

  return (
    <div className="pt-20">
      <section className="section-pad">
        <div className="container-max">
          <SectionHeader eyebrow="AI Technology" title="The full AI pipeline" subtitle="Six AI technologies that transform raw student data into a continuously adapting personalized learning experience." />

          <div className="space-y-3 max-w-3xl mx-auto">
            {stack.map((layer, i) => (
              <div key={layer.id}>
                <div
                  className={`card-hover p-5 cursor-pointer ${layer.link ? 'hover:ring-2 hover:ring-navy-100 dark:hover:ring-navy-700' : ''}`}
                  onClick={() => setSelected(selected === layer.id ? null : layer.id)}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${layer.color} flex items-center justify-center flex-shrink-0`}>
                      <layer.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-navy-950 dark:text-white">{layer.name}</h3>
                        {layer.link && <span className="text-xs text-accent-500">→ Explore</span>}
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{layer.desc}</p>
                    </div>
                    <span className="text-2xl font-bold text-slate-200 dark:text-navy-700 hidden sm:block">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  {selected === layer.id && layer.link && (
                    <div className="mt-4 pl-16 animate-slide-up">
                      <Link to={layer.link} className="btn-secondary text-sm">Open {layer.name} module <ArrowRight className="w-4 h-4" /></Link>
                    </div>
                  )}
                </div>
                {i < stack.length - 1 && (
                  <div className="flex justify-center py-1"><div className="w-0.5 h-6 bg-gradient-to-b from-navy-200 to-transparent dark:from-navy-700" /></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white dark:bg-navy-900/50">
        <div className="container-max">
          <SectionHeader eyebrow="System Architecture" title="How the components connect" subtitle="Click any component to see its purpose, inputs, outputs, and technology." />
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-2">
              {architectureComponents.map((comp, i) => (
                <div key={comp.id}>
                  <div
                    className={`card p-4 cursor-pointer transition-all ${selected === comp.id ? 'ring-2 ring-navy-400 dark:ring-accent-500' : 'hover:shadow-card'}`}
                    onClick={() => setSelected(selected === comp.id ? null : comp.id)}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-navy-50 dark:bg-navy-800 flex items-center justify-center text-xs font-bold text-navy-600 dark:text-accent-400">{i + 1}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-navy-950 dark:text-white">{comp.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{comp.tech}</p>
                      </div>
                    </div>
                  </div>
                  {i < architectureComponents.length - 1 && <div className="flex justify-center py-0.5"><div className="w-0.5 h-3 bg-slate-200 dark:bg-navy-700" /></div>}
                </div>
              ))}
            </div>
            <div className="card p-6 sticky top-24 h-fit">
              {selectedComp ? (
                <div className="animate-fade-in">
                  <h3 className="text-lg font-bold text-navy-950 dark:text-white mb-1">{selectedComp.name}</h3>
                  <p className="text-xs text-accent-500 font-medium mb-4">{selectedComp.tech}</p>
                  <div className="space-y-3 text-sm">
                    <div><p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Purpose</p><p className="text-navy-800 dark:text-slate-200">{selectedComp.purpose}</p></div>
                    <div><p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Inputs</p><p className="text-navy-800 dark:text-slate-200">{selectedComp.inputs}</p></div>
                    <div><p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">Outputs</p><p className="text-navy-800 dark:text-slate-200">{selectedComp.outputs}</p></div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-slate-400">
                  <p className="text-sm">Click a component to see details</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-max">
          <SectionHeader eyebrow="API Design" title="Service endpoints" subtitle="Frontend services are structured for seamless backend integration." />
          <div className="card p-2 max-w-3xl mx-auto">
            {apiEndpoints.map((api, i) => (
              <div key={i} className="flex items-center gap-3 p-3 hover:bg-slate-50 dark:hover:bg-navy-800 rounded-lg">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${api.method === 'GET' ? 'bg-success-100 text-success-700' : 'bg-navy-100 text-navy-700 dark:bg-navy-800 dark:text-navy-200'}`}>{api.method}</span>
                <code className="text-sm text-navy-900 dark:text-slate-200 font-mono flex-1">{api.path}</code>
                <span className="text-xs text-slate-500 dark:text-slate-400 hidden md:block">{api.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
