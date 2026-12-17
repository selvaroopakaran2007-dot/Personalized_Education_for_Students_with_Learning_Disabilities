import { FileText, Download, Calendar, TrendingUp, Award, Target } from 'lucide-react';
import { PageHeader, StatCard } from '@/components/ui/Cards';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useState } from 'react';

const reportStats = [
  { label: 'Reports Generated', value: '24', icon: FileText, color: 'navy' as const },
  { label: 'Avg Progress', value: '76%', icon: TrendingUp, color: 'success' as const },
  { label: 'Goals Met', value: '18/24', icon: Target, color: 'accent' as const },
  { label: 'Top Performers', value: '12', icon: Award, color: 'warning' as const },
];

const progressOverTime = [
  { month: 'Jan', math: 72, science: 68, english: 65, history: 70 },
  { month: 'Feb', math: 75, science: 70, english: 67, history: 72 },
  { month: 'Mar', math: 78, science: 73, english: 70, history: 74 },
  { month: 'Apr', math: 82, science: 76, english: 72, history: 76 },
  { month: 'May', math: 85, science: 78, english: 75, history: 78 },
  { month: 'Jun', math: 86, science: 78, english: 72, history: 80 },
];

const weeklyReports = [
  { id: 'rpt-001', title: 'Weekly Progress — Week 26', student: 'Alex Johnson', period: 'Jun 24 - Jun 30', score: 82, focus: 76, status: 'Generated', date: '2024-06-30' },
  { id: 'rpt-002', title: 'Weekly Progress — Week 26', student: 'Maya Patel', period: 'Jun 24 - Jun 30', score: 74, focus: 68, status: 'Generated', date: '2024-06-30' },
  { id: 'rpt-003', title: 'Weekly Progress — Week 26', student: 'Jordan Lee', period: 'Jun 24 - Jun 30', score: 65, focus: 58, status: 'Review Needed', date: '2024-06-30' },
  { id: 'rpt-004', title: 'Weekly Progress — Week 25', student: 'Alex Johnson', period: 'Jun 17 - Jun 23', score: 79, focus: 74, status: 'Generated', date: '2024-06-23' },
  { id: 'rpt-005', title: 'Monthly Summary — June', student: 'Sam Rivera', period: 'Jun 1 - Jun 30', score: 88, focus: 82, status: 'Generated', date: '2024-06-30' },
  { id: 'rpt-006', title: 'Weekly Progress — Week 25', student: 'Taylor Kim', period: 'Jun 17 - Jun 23', score: 71, focus: 64, status: 'Review Needed', date: '2024-06-23' },
];

const engagementData = [
  { week: 'W1', sessions: 12, minutes: 180 },
  { week: 'W2', sessions: 15, minutes: 220 },
  { week: 'W3', sessions: 14, minutes: 210 },
  { week: 'W4', sessions: 18, minutes: 280 },
  { week: 'W5', sessions: 16, minutes: 250 },
  { week: 'W6', sessions: 20, minutes: 320 },
];

export function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  return (
    <div className="pt-20">
      <section className="section-pad">
        <div className="container-max">
          <PageHeader
            title="Reports & Analytics"
            subtitle="Comprehensive progress reports and learning analytics for students."
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {reportStats.map((s) => (
              <StatCard key={s.label} icon={s.icon} label={s.label} value={s.value} color={s.color} />
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Subject Progress Over Time</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Monthly scores by subject</p>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={progressOverTime}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[50, 100]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line type="monotone" dataKey="math" stroke="#6366f1" strokeWidth={2} dot={{ r: 3 }} name="Math" />
                  <Line type="monotone" dataKey="science" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 3 }} name="Science" />
                  <Line type="monotone" dataKey="english" stroke="#22c55e" strokeWidth={2} dot={{ r: 3 }} name="English" />
                  <Line type="monotone" dataKey="history" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} name="History" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Engagement Trend</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Sessions and total learning minutes per week</p>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={engagementData}>
                  <defs>
                    <linearGradient id="minGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
                  <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area type="monotone" dataKey="minutes" stroke="#6366f1" strokeWidth={2} fill="url(#minGrad)" name="Minutes" />
                  <Line type="monotone" dataKey="sessions" stroke="#a78bfa" strokeWidth={2} dot={{ r: 3 }} name="Sessions" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-navy-950 dark:text-white">Generated Reports</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">All student progress reports</p>
              </div>
              <button className="btn-primary text-sm">
                <Download className="w-4 h-4" /> Export All
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-navy-700">
                    <th className="text-left py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Report</th>
                    <th className="text-left py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Student</th>
                    <th className="text-left py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Period</th>
                    <th className="text-right py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Score</th>
                    <th className="text-right py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Focus</th>
                    <th className="text-center py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Status</th>
                    <th className="text-center py-3 px-4 font-medium text-slate-500 dark:text-slate-400">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {weeklyReports.map((r) => (
                    <tr
                      key={r.id}
                      className={`border-b border-slate-100 dark:border-navy-800 cursor-pointer transition-colors ${selectedReport === r.id ? 'bg-navy-50 dark:bg-navy-800' : 'hover:bg-slate-50 dark:hover:bg-navy-800/50'}`}
                      onClick={() => setSelectedReport(r.id)}
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-slate-400" />
                          <span className="font-medium text-navy-950 dark:text-white">{r.title}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{r.student}</td>
                      <td className="py-3 px-4 text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {r.period}</span>
                      </td>
                      <td className="text-right py-3 px-4">
                        <span className="font-semibold text-navy-950 dark:text-white">{r.score}%</span>
                      </td>
                      <td className="text-right py-3 px-4 text-slate-600 dark:text-slate-300">{r.focus}%</td>
                      <td className="text-center py-3 px-4">
                        <span className={r.status === 'Generated' ? 'badge-success' : 'badge-warning'}>{r.status}</span>
                      </td>
                      <td className="text-center py-3 px-4">
                        <button className="text-navy-600 dark:text-accent-400 hover:underline text-xs font-medium">
                          <Download className="w-3.5 h-3.5 inline" /> PDF
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}