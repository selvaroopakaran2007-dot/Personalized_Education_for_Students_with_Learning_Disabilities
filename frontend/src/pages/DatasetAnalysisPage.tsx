import { Database, Table, BarChart3, FileText, Download, Search, Filter } from 'lucide-react';
import { PageHeader, StatCard } from '@/components/ui/Cards';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useState } from 'react';

const datasetStats = [
  { label: 'Total Records', value: '5,000', icon: Database, color: 'navy' as const },
  { label: 'Features', value: '12', icon: Table, color: 'accent' as const },
  { label: 'Classes', value: '2', icon: BarChart3, color: 'success' as const },
  { label: 'Missing Values', value: '0.3%', icon: FileText, color: 'warning' as const },
];

const featureDistribution = [
  { feature: 'Focus Duration', min: 5, max: 60, mean: 25, std: 10 },
  { feature: 'Response Time', min: 3, max: 40, mean: 15, std: 5 },
  { feature: 'Quiz Accuracy', min: 30, max: 100, mean: 75, std: 15 },
  { feature: 'Session Freq.', min: 1, max: 10, mean: 4, std: 2 },
  { feature: 'Error Rate', min: 0, max: 0.5, mean: 0.2, std: 0.1 },
];

const classDistribution = [
  { name: 'On Track', value: 3200, color: '#22c55e' },
  { name: 'Needs Support', value: 1800, color: '#ef4444' },
];

const dataSplit = [
  { split: 'Training', percentage: 70, records: 3500 },
  { split: 'Validation', percentage: 15, records: 750 },
  { split: 'Testing', percentage: 15, records: 750 },
];

const sampleRows = [
  { id: 1, focus: 28, response: 14, quiz: 82, session: 5, error: 0.15, label: 'On Track' },
  { id: 2, focus: 12, response: 32, quiz: 45, session: 2, error: 0.38, label: 'Needs Support' },
  { id: 3, focus: 35, response: 10, quiz: 91, session: 6, error: 0.08, label: 'On Track' },
  { id: 4, focus: 18, response: 22, quiz: 62, session: 3, error: 0.25, label: 'Needs Support' },
  { id: 5, focus: 42, response: 8, quiz: 95, session: 7, error: 0.05, label: 'On Track' },
  { id: 6, focus: 15, response: 28, quiz: 52, session: 2, error: 0.32, label: 'Needs Support' },
  { id: 7, focus: 30, response: 12, quiz: 78, session: 4, error: 0.18, label: 'On Track' },
  { id: 8, focus: 22, response: 18, quiz: 68, session: 3, error: 0.22, label: 'On Track' },
];

export function DatasetAnalysisPage() {
  const [search, setSearch] = useState('');
  const [filterLabel, setFilterLabel] = useState('all');

  const filteredRows = sampleRows.filter((r) => {
    const matchesSearch = !search || r.focus.toString().includes(search) || r.quiz.toString().includes(search);
    const matchesFilter = filterLabel === 'all' || r.label === filterLabel;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="pt-20">
      <section className="section-pad">
        <div className="container-max">
          <PageHeader
            title="Dataset Analysis"
            subtitle="Comprehensive analysis of the student learning dataset used for ML and DL training."
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {datasetStats.map((s) => (
              <StatCard key={s.label} icon={s.icon} label={s.label} value={s.value} color={s.color} />
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Class Distribution</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Target variable balance</p>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={classDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                    {classDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Data Split</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Train / Validation / Test distribution</p>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={dataSplit}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
                  <XAxis dataKey="split" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Bar dataKey="records" fill="#6366f1" radius={[6, 6, 0, 0]} name="Records" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card p-6 mb-6">
            <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Feature Statistics</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Statistical summary of each feature</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-navy-700">
                    <th className="text-left py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Feature</th>
                    <th className="text-right py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Min</th>
                    <th className="text-right py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Max</th>
                    <th className="text-right py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Mean</th>
                    <th className="text-right py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Std Dev</th>
                  </tr>
                </thead>
                <tbody>
                  {featureDistribution.map((f) => (
                    <tr key={f.feature} className="border-b border-slate-100 dark:border-navy-800">
                      <td className="py-3 px-4 font-medium text-navy-950 dark:text-white">{f.feature}</td>
                      <td className="text-right py-3 px-4 text-slate-600 dark:text-slate-300">{f.min}</td>
                      <td className="text-right py-3 px-4 text-slate-600 dark:text-slate-300">{f.max}</td>
                      <td className="text-right py-3 px-4 text-slate-600 dark:text-slate-300">{f.mean}</td>
                      <td className="text-right py-3 px-4 text-slate-600 dark:text-slate-300">{f.std}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-navy-950 dark:text-white">Sample Data Preview</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">First 8 rows of the processed dataset</p>
              </div>
              <button className="btn-secondary text-sm">
                <Download className="w-4 h-4" /> Export CSV
              </button>
            </div>

            <div className="flex gap-3 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  className="input pl-10"
                  placeholder="Search records..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select
                  className="input pl-10 pr-8 appearance-none"
                  value={filterLabel}
                  onChange={(e) => setFilterLabel(e.target.value)}
                >
                  <option value="all">All Labels</option>
                  <option value="On Track">On Track</option>
                  <option value="Needs Support">Needs Support</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-navy-700">
                    <th className="text-left py-3 px-4 font-medium text-slate-500 dark:text-slate-400">#</th>
                    <th className="text-right py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Focus (min)</th>
                    <th className="text-right py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Response (s)</th>
                    <th className="text-right py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Quiz (%)</th>
                    <th className="text-right py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Sessions</th>
                    <th className="text-right py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Error Rate</th>
                    <th className="text-center py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Label</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.map((r) => (
                    <tr key={r.id} className="border-b border-slate-100 dark:border-navy-800">
                      <td className="py-3 px-4 text-slate-400">{r.id}</td>
                      <td className="text-right py-3 px-4 text-slate-600 dark:text-slate-300">{r.focus}</td>
                      <td className="text-right py-3 px-4 text-slate-600 dark:text-slate-300">{r.response}</td>
                      <td className="text-right py-3 px-4 text-slate-600 dark:text-slate-300">{r.quiz}</td>
                      <td className="text-right py-3 px-4 text-slate-600 dark:text-slate-300">{r.session}</td>
                      <td className="text-right py-3 px-4 text-slate-600 dark:text-slate-300">{r.error}</td>
                      <td className="text-center py-3 px-4">
                        <span className={r.label === 'On Track' ? 'badge-success' : 'badge-error'}>{r.label}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Feature Correlation with Target</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">How each feature correlates with the learning outcome</p>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={featureDistribution} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="feature" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={120} />
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="mean" fill="#6366f1" radius={[0, 6, 6, 0]} name="Mean Value" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}