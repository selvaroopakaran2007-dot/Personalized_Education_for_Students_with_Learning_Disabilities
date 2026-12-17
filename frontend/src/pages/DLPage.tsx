import { Network, Cpu, Layers, TrendingUp, Award } from 'lucide-react';
import { PageHeader, StatCard } from '@/components/ui/Cards';
import { LineChart, Line, BarChart, Bar, RadialBarChart, RadialBar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PolarAngleAxis } from 'recharts';
import { dlModels, trainingHistory } from '@/data/mockData';

const pipeline = ['Student Learning Data', 'Data Preprocessing', 'Tensor / Embedding Representation', 'Neural Network', 'Hidden Layers', 'Pattern Learning', 'Prediction', 'Personalized Intervention'];
const architectures = ['MLP', 'CNN', 'RNN', 'LSTM', 'Transformer'];

export function DLPage() {
  const bestModel = [...dlModels].sort((a, b) => b.rocAuc - a.rocAuc)[0];
  const confidenceData = [{ name: 'Confidence', value: 91, fill: '#6366f1' }];

  return (
    <div className="pt-20">
      <section className="section-pad">
        <div className="container-max">
          <PageHeader title="Deep Learning Intelligence" subtitle="Neural networks for complex patterns, temporal dependencies, and high-dimensional student learning data." />

          <div className="card p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Layers className="w-5 h-5 text-navy-600 dark:text-accent-400" />
              <h3 className="font-semibold text-navy-950 dark:text-white">DL Pipeline</h3>
            </div>
            <div className="flex flex-col items-center gap-1">
              {pipeline.map((step, i) => (
                <div key={step} className="flex flex-col items-center">
                  <span className="px-4 py-2 rounded-lg bg-navy-50 dark:bg-navy-800 text-sm font-medium text-navy-700 dark:text-slate-300">{step}</span>
                  {i < pipeline.length - 1 && <span className="text-slate-300 dark:text-navy-600 text-lg">↓</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatCard icon={Award} label="Best Architecture" value={bestModel.name} color="success" />
            <StatCard icon={TrendingUp} label="Best Accuracy" value={`${bestModel.accuracy}%`} color="navy" />
            <StatCard icon={Network} label="ROC-AUC" value={bestModel.rocAuc} color="accent" />
            <StatCard icon={Cpu} label="Architectures" value={architectures.length} color="warning" />
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Training vs Validation Accuracy</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Accuracy across training epochs</p>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={trainingHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
                  <XAxis dataKey="epoch" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[40, 100]} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line type="monotone" dataKey="trainAcc" stroke="#6366f1" strokeWidth={2} name="Training Acc" dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="valAcc" stroke="#a78bfa" strokeWidth={2} name="Validation Acc" dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Loss Curve</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Training loss reduction over epochs</p>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={trainingHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
                  <XAxis dataKey="epoch" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Line type="monotone" dataKey="loss" stroke="#ef4444" strokeWidth={2} name="Loss" dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            <div className="card p-6 lg:col-span-2">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Model Comparison</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">All DL architectures compared</p>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dlModels}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="accuracy" fill="#6366f1" radius={[6, 6, 0, 0]} name="Accuracy" />
                  <Bar dataKey="f1" fill="#a78bfa" radius={[6, 6, 0, 0]} name="F1" />
                  <Bar dataKey="rocAuc" fill="#c4b5fd" radius={[6, 6, 0, 0]} name="ROC-AUC" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-6 flex flex-col items-center justify-center">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-1 text-center">Prediction Confidence</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 text-center">LSTM model</p>
              <ResponsiveContainer width="100%" height={200}>
                <RadialBarChart innerRadius="60%" outerRadius="100%" data={confidenceData} startAngle={90} endAngle={-270}>
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar background dataKey="value" cornerRadius={10} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                </RadialBarChart>
              </ResponsiveContainer>
              <p className="text-3xl font-bold text-navy-950 dark:text-white -mt-32">91%</p>
              <p className="text-xs text-slate-400 mt-20">High confidence</p>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-navy-950 dark:text-white mb-4">DL Architectures</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {dlModels.map((m) => (
                <div key={m.name} className={`p-4 rounded-xl border transition-all ${m.name === bestModel.name ? 'border-success-400 bg-success-50 dark:bg-success-900/20' : 'border-slate-200 dark:border-navy-700'}`}>
                  <p className="text-sm font-semibold text-navy-950 dark:text-white">{m.name}</p>
                  <p className="text-xs text-slate-500 mt-1">Acc: {m.accuracy}%</p>
                  <p className="text-xs text-slate-500">Train: {m.trainingTime}s</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
