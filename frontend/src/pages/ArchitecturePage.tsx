import { useState } from 'react';
import { Database } from 'lucide-react';
import { PageHeader, SectionHeader } from '@/components/ui/Cards';
import { architectureComponents, dbEntities, apiEndpoints } from '@/data/mockData';

export function ArchitecturePage() {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedComp = architectureComponents.find(c => c.id === selected);

  return (
    <div className="pt-20">
      <section className="section-pad">
        <div className="container-max">
          <PageHeader title="System Architecture" subtitle="A full-stack, AI-first architecture designed for personalized education with security and accessibility at its core." />

          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <div className="space-y-2">
              {architectureComponents.map((comp, i) => (
                <div key={comp.id}>
                  <div className={`card p-4 cursor-pointer transition-all ${selected === comp.id ? 'ring-2 ring-navy-400 dark:ring-accent-500' : 'hover:shadow-card'}`} onClick={() => setSelected(selected === comp.id ? null : comp.id)}>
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
                <div className="animate-fade-in space-y-3">
                  <h3 className="text-lg font-bold text-navy-950 dark:text-white">{selectedComp.name}</h3>
                  <p className="text-xs text-accent-500 font-medium">{selectedComp.tech}</p>
                  <div><p className="text-xs font-semibold text-slate-500 uppercase mb-1">Purpose</p><p className="text-sm text-navy-800 dark:text-slate-200">{selectedComp.purpose}</p></div>
                  <div><p className="text-xs font-semibold text-slate-500 uppercase mb-1">Inputs</p><p className="text-sm text-navy-800 dark:text-slate-200">{selectedComp.inputs}</p></div>
                  <div><p className="text-xs font-semibold text-slate-500 uppercase mb-1">Outputs</p><p className="text-sm text-navy-800 dark:text-slate-200">{selectedComp.outputs}</p></div>
                </div>
              ) : (
                <div className="text-center py-12 text-slate-400"><p className="text-sm">Click a component to see details</p></div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white dark:bg-navy-900/50">
        <div className="container-max">
          <SectionHeader eyebrow="Database Design" title="Entity Relationship Overview" subtitle="14 entities supporting users, learning activities, AI interactions, and analytics." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dbEntities.map((entity) => (
              <div key={entity.name} className="card-hover p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Database className="w-4 h-4 text-navy-600 dark:text-accent-400" />
                  <h3 className="font-semibold text-navy-950 dark:text-white text-sm">{entity.name}</h3>
                </div>
                <div className="space-y-1 mb-3">
                  {entity.fields.map(f => <p key={f} className="text-xs text-slate-500 dark:text-slate-400 font-mono">{f}</p>)}
                </div>
                <div className="pt-2 border-t border-slate-100 dark:border-navy-800">
                  <p className="text-xs text-slate-400 mb-1">Relations:</p>
                  <div className="flex flex-wrap gap-1">{entity.relations.map(r => <span key={r} className="badge-navy text-xs">{r}</span>)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-max">
          <SectionHeader eyebrow="API Design" title="Service Endpoints" subtitle="Frontend services structured for seamless backend integration." />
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
