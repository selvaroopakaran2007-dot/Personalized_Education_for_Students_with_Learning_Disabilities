import { TrendingUp, Target, Brain, Award } from 'lucide-react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { PageHeader, StatCard } from '@/components/ui/Cards';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { weeklyActivity, subjectPerformance, focusTrend, learningImprovement, demoStudent } from '@/data/mockData';

export function ProgressPage() {
  return (
    <DashboardLayout role="student">
      <PageHeader title="Progress Tracking" subtitle="Your learning journey over time, across subjects and skills." />

      <div className="flex gap-2 mb-6">
        {['Today', 'This Week', 'This Month', 'Custom'].map((f, i) => (
          <button key={f} className={`text-xs px-3 py-1.5 rounded-lg font-medium ${i === 1 ? 'bg-navy-900 text-white' : 'bg-slate-100 dark:bg-navy-800 text-navy-700 dark:text-slate-300'}`}>{f}</button>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={TrendingUp} label="Learning Score" value={`${demoStudent.learningScore}%`} change="+5%" color="navy" />
        <StatCard icon={Target} label="Quiz Accuracy" value={`${demoStudent.quizAccuracy}%`} change="+12%" color="success" />
        <StatCard icon={Brain} label="Focus Level" value={`${demoStudent.focusLevel}%`} color="accent" />
        <StatCard icon={Award} label="Lessons Completed" value={demoStudent.completedLessons} color="warning" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-6">
          <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Performance Over Time</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Monthly score progression</p>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={learningImprovement}>
              <defs><linearGradient id="grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} /><stop offset="100%" stopColor="#6366f1" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[50, 100]} />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2} fill="url(#grad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Subject-wise Progress</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Scores by subject vs target</p>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={subjectPerformance}>
              <PolarGrid stroke="#e2e8f0" className="dark:opacity-20" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <PolarRadiusAxis tick={{ fontSize: 10, fill: '#cbd5e1' }} domain={[0, 100]} />
              <Radar dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} name="Score" />
              <Radar dataKey="target" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.1} name="Target" />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Weekly Learning Activity</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Minutes per day</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
              <Bar dataKey="minutes" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Focus Trend</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Focus and attention over weeks</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={focusTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line type="monotone" dataKey="focus" stroke="#6366f1" strokeWidth={2} name="Focus" />
              <Line type="monotone" dataKey="attention" stroke="#a78bfa" strokeWidth={2} name="Attention" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
}
