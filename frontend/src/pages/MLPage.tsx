import { BarChart3, TrendingUp, CheckCircle2, GitBranch, Cpu, Award } from 'lucide-react';
import { PageHeader, StatCard } from '@/components/ui/Cards';
import { BarChart, Bar, BarChart as BChart, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { mlModels, featureImportance, confusionMatrix } from '@/data/mockData';

const pipeline = ['Student Data', 'Data Cleaning', 'Missing Value Handling', 'Feature Engineering', 'Feature Scaling', 'Model Training', 'Evaluation', 'Learning Pattern Prediction'];

export function MLPage() {
  const bestModel = [...mlModels].sort((a, b) => b.rocAuc - a.rocAuc)[0];
  const cmTotal = confusionMatrix.truePositives + confusionMatrix.trueNegatives + confusionMatrix.falsePositives + confusionMatrix.falseNegatives;

  return (
    <div className="pt-20">
      <section className="section-pad">
        <div className="container-max">
          <PageHeader title="Machine Learning Intelligence" subtitle="Traditional ML models for foundational student profiling and learning pattern prediction." />

          <div className="card p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <GitBranch className="w-5 h-5 text-navy-600 dark:text-accent-400" />
              <h3 className="font-semibold text-navy-950 dark:text-white">ML Pipeline</h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {pipeline.map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="px-3 py-2 rounded-lg bg-navy-50 dark:bg-navy-800 text-sm font-medium text-navy-700 dark:text-slate-300">{step}</span>
                  {i < pipeline.length - 1 && <span className="text-slate-300 dark:text-navy-600">→</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatCard icon={Award} label="Best Model" value={bestModel.name} color="success" />
            <StatCard icon={TrendingUp} label="Best Accuracy" value={`${bestModel.accuracy}%`} color="navy" />
            <StatCard icon={BarChart3} label="ROC-AUC" value={bestModel.rocAuc} color="accent" />
            <StatCard icon={Cpu} label="Models Trained" value={mlModels.length} color="warning" />
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Model Comparison</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Accuracy and F1 scores across all ML models</p>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mlModels} layout="vertical" barGap={2}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={120} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="accuracy" fill="#6366f1" radius={[0, 6, 6, 0]} name="Accuracy" />
                  <Bar dataKey="f1" fill="#a78bfa" radius={[0, 6, 6, 0]} name="F1 Score" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Feature Importance</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Which features most influence predictions</p>
              <ResponsiveContainer width="100%" height={300}>
                <BChart data={featureImportance} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" horizontal={false} />
                  <XAxis type="number" domain={[0, 0.3]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} />
                  <YAxis type="category" dataKey="feature" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={120} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} formatter={(v) => `${(Number(v ?? 0) * 100).toFixed(1)}%`} />
                  <Bar dataKey="importance" radius={[0, 6, 6, 0]} name="Importance">
                    {featureImportance.map((_, i) => <Cell key={i} fill={['#6366f1', '#7c3aed', '#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe'][i]} />)}
                  </Bar>
                </BChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Confusion Matrix</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Prediction results breakdown</p>
              <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
                <div className="rounded-xl bg-success-50 dark:bg-success-900/20 p-4 text-center">
                  <p className="text-3xl font-bold text-success-600">{confusionMatrix.truePositives}</p>
                  <p className="text-xs text-slate-500 mt-1">True Positives</p>
                </div>
                <div className="rounded-xl bg-error-50 dark:bg-error-900/20 p-4 text-center">
                  <p className="text-3xl font-bold text-error-500">{confusionMatrix.falsePositives}</p>
                  <p className="text-xs text-slate-500 mt-1">False Positives</p>
                </div>
                <div className="rounded-xl bg-error-50 dark:bg-error-900/20 p-4 text-center">
                  <p className="text-3xl font-bold text-error-500">{confusionMatrix.falseNegatives}</p>
                  <p className="text-xs text-slate-500 mt-1">False Negatives</p>
                </div>
                <div className="rounded-xl bg-success-50 dark:bg-success-900/20 p-4 text-center">
                  <p className="text-3xl font-bold text-success-600">{confusionMatrix.trueNegatives}</p>
                  <p className="text-xs text-slate-500 mt-1">True Negatives</p>
                </div>
              </div>
              <p className="text-center text-xs text-slate-400 mt-4">Overall accuracy: {(((confusionMatrix.truePositives + confusionMatrix.trueNegatives) / cmTotal) * 100).toFixed(1)}%</p>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Prediction Result</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Live ML prediction for Alex Johnson</p>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-xl bg-navy-50 dark:bg-navy-800">
                  <span className="text-sm text-navy-700 dark:text-slate-300">Predicted Learning Pattern</span>
                  <span className="badge-navy">Visual + Step-by-Step</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-accent-50 dark:bg-accent-900/20">
                  <span className="text-sm text-navy-700 dark:text-slate-300">Confidence Score</span>
                  <span className="badge-accent">88%</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-success-50 dark:bg-success-900/20">
                  <span className="text-sm text-navy-700 dark:text-slate-300">Risk Level</span>
                  <span className="badge-success">Low</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-warning-50 dark:bg-warning-900/20">
                  <span className="text-sm text-navy-700 dark:text-slate-300">Recommended Action</span>
                  <span className="badge-warning">Continue visual content</span>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-navy-950 dark:text-white mb-4">Supported ML Models</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {mlModels.map((m) => (
                <div key={m.name} className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-navy-700">
                  <div>
                    <p className="text-sm font-medium text-navy-950 dark:text-white">{m.name}</p>
                    <p className="text-xs text-slate-500">Acc: {m.accuracy}% · F1: {m.f1}</p>
                  </div>
                  {m.name === bestModel.name && <CheckCircle2 className="w-5 h-5 text-success-500" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
