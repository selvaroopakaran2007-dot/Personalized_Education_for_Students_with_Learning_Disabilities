import { Heart, TrendingUp, Clock, BookOpen, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { PageHeader, StatCard } from '@/components/ui/Cards';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { subjectPerformance, demoStudent } from '@/data/mockData';
import { Link } from 'react-router-dom';

export function ParentDashboard() {
  return (
    <DashboardLayout role="parent">
      <PageHeader title="Your Child's Progress" subtitle="Alex is doing great! Here's a supportive overview of their learning journey." />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={TrendingUp} label="Overall Progress" value={`${demoStudent.learningScore}%`} change="+5%" color="success" />
        <StatCard icon={Clock} label="Learning Time This Week" value="3h 20m" color="navy" />
        <StatCard icon={BookOpen} label="Completed Lessons" value={demoStudent.completedLessons} color="accent" />
        <StatCard icon={Heart} label="Engagement" value="High" color="warning" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-6">
          <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Subject Performance</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">How Alex is doing in each subject</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={subjectPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
              <XAxis dataKey="subject" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
              <Bar dataKey="score" fill="#6366f1" radius={[6, 6, 0, 0]} name="Score" />
              <Bar dataKey="target" fill="#c4b5fd" radius={[6, 6, 0, 0]} name="Target" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-navy-950 dark:text-white mb-4">Strengths & Support Areas</h3>
          <div className="mb-4">
            <p className="text-xs text-success-600 font-semibold mb-2">STRENGTHS</p>
            <div className="space-y-2">
              {['Visual reasoning', 'Problem solving', 'Pattern recognition'].map(s => (
                <div key={s} className="flex items-center gap-2 text-sm text-navy-800 dark:text-slate-200"><CheckCircle2 className="w-4 h-4 text-success-500" /> {s}</div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-warning-600 font-semibold mb-2">AREAS NEEDING SUPPORT</p>
            <div className="space-y-2">
              {['Reading comprehension', 'Sustained attention'].map(s => (
                <div key={s} className="flex items-center gap-2 text-sm text-navy-800 dark:text-slate-200"><Sparkles className="w-4 h-4 text-accent-500" /> {s}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card p-6 mb-6 bg-accent-50 dark:bg-accent-900/20 border-accent-100 dark:border-accent-800">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-accent-500" />
          <h3 className="font-semibold text-navy-950 dark:text-white">AI Recommendations for Home</h3>
        </div>
        <div className="space-y-2">
          {[
            'Encourage 15-20 minute learning sessions with short breaks',
            'Alex responds well to visual content — try educational videos together',
            'Celebrate small wins to build confidence',
            'Reading aloud together can help with comprehension',
          ].map((r, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-navy-800 dark:text-slate-200">
              <Heart className="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0" /> {r}
            </div>
          ))}
        </div>
      </div>

      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-navy-950 dark:text-white">Weekly Report</h3>
          <Link to="/parent/report" className="text-sm text-navy-600 dark:text-accent-400 hover:underline flex items-center gap-1">View full report <ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Alex had a great week! They completed 5 lessons, improved their quiz accuracy by 12%, and maintained a high focus level. Their visual learning style continues to be a strength. With consistent short sessions, Alex is making steady progress across all subjects.
        </p>
      </div>
    </DashboardLayout>
  );
}
