import { Award, TrendingUp, BarChart3 } from 'lucide-react';
import { PageHeader, StatCard } from '@/components/ui/Cards';
import { BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { mlModels, dlModels } from '@/data/mockData';

const comparisonData = mlModels.map((ml, i) => ({
  name: ml.name,
  ML: ml.rocAuc,
  DL: dlModels[i]?.rocAuc || 0,
}));

const bestML = [...mlModels].sort((a, b) => b.rocAuc - a.rocAuc)[0];
const bestDL = [...dlModels].sort((a, b) => b.rocAuc - a.rocAuc)[0];

const radarData = [
  { metric: 'Accuracy', ML: bestML.accuracy, DL: bestDL.accuracy },
  { metric: 'Precision', ML: bestML.precision, DL: bestDL.precision },
  { metric: 'Recall', ML: bestML.recall, DL: bestDL.recall },
  { metric: 'F1', ML: bestML.f1, DL: bestDL.f1 },
  { metric: 'ROC-AUC', ML: bestML.rocAuc, DL: bestDL.rocAuc },
];

export function ModelLabPage() {
  return (
    <div className="pt-20">
      <section className="section-pad">
        <div className="container-max">
          <PageHeader title="AI Model Lab" subtitle="Compare Machine Learning and Deep Learning models side by side. See which performs best and why." />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatCard icon={Award} label="Best ML Model" value={bestML.name} color="navy" />
            <StatCard icon={Award} label="Best DL Model" value={bestDL.name} color="accent" />
            <StatCard icon={TrendingUp} label="Best Accuracy" value={`${bestDL.accuracy}%`} color="success" />
            <StatCard icon={BarChart3} label="Best ROC-AUC" value={bestDL.rocAuc} color="warning" />
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-1">ROC-AUC: ML vs DL</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Comparison across all model pairs</p>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="ML" fill="#6366f1" radius={[6, 6, 0, 0]} name="ML ROC-AUC" />
                  <Bar dataKey="DL" fill="#a78bfa" radius={[6, 6, 0, 0]} name="DL ROC-AUC" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Best Model Comparison</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">{bestML.name} vs {bestDL.name}</p>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e2e8f0" className="dark:opacity-20" />
                  <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <PolarRadiusAxis tick={{ fontSize: 10, fill: '#cbd5e1' }} domain={[0, 100]} />
                  <Radar dataKey="ML" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} name={bestML.name} />
                  <Radar dataKey="DL" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.2} name={bestDL.name} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card p-6 mb-6">
            <h3 className="font-semibold text-navy-950 dark:text-white mb-4">Full Metrics Comparison</h3>
            <div className="overflow-x-auto scrollbar-thin">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-navy-800 text-left text-xs text-slate-500">
                    <th className="pb-3 font-medium">Model</th>
                    <th className="pb-3 font-medium">Type</th>
                    <th className="pb-3 font-medium">Accuracy</th>
                    <th className="pb-3 font-medium">Precision</th>
                    <th className="pb-3 font-medium">Recall</th>
                    <th className="pb-3 font-medium">F1</th>
                    <th className="pb-3 font-medium">ROC-AUC</th>
                    <th className="pb-3 font-medium">Train Time</th>
                  </tr>
                </thead>
                <tbody>
                  {[...mlModels.map(m => ({ ...m, type: 'ML' })), ...dlModels.map(m => ({ ...m, type: 'DL' }))].sort((a, b) => b.rocAuc - a.rocAuc).map((m) => (
                    <tr key={m.name} className={`border-b border-slate-100 dark:border-navy-800 ${m.name === bestDL.name ? 'bg-success-50 dark:bg-success-900/20' : ''}`}>
                      <td className="py-3 font-medium text-navy-950 dark:text-white">{m.name}</td>
                      <td className="py-3"><span className={`badge ${m.type === 'ML' ? 'badge-navy' : 'badge-accent'}`}>{m.type}</span></td>
                      <td className="py-3 text-slate-600 dark:text-slate-400">{m.accuracy}%</td>
                      <td className="py-3 text-slate-600 dark:text-slate-400">{m.precision}%</td>
                      <td className="py-3 text-slate-600 dark:text-slate-400">{m.recall}%</td>
                      <td className="py-3 text-slate-600 dark:text-slate-400">{m.f1}%</td>
                      <td className="py-3 text-slate-600 dark:text-slate-400">{m.rocAuc}%</td>
                      <td className="py-3 text-slate-600 dark:text-slate-400">{m.trainingTime}s</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card p-6 bg-navy-50 dark:bg-navy-800 border-navy-100 dark:border-navy-700">
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-5 h-5 text-success-500" />
              <h3 className="font-semibold text-navy-950 dark:text-white">Best Performing Model: {bestDL.name}</h3>
            </div>
            <p className="text-sm text-navy-800 dark:text-slate-200 leading-relaxed">
              The <strong>{bestDL.name}</strong> achieves the highest ROC-AUC ({bestDL.rocAuc}%) and accuracy ({bestDL.accuracy}%). Deep learning models outperform traditional ML because they can capture complex, temporal dependencies in student learning behavior — such as how focus changes over a session or how learning patterns evolve over time. While ML models train faster, the {bestDL.name}'s superior predictive power makes it the best choice for personalized learning recommendations.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
