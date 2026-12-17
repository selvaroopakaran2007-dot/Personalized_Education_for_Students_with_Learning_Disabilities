import { Link } from 'react-router-dom';
import {
  TrendingUp, Target, BookOpen, Sparkles, ArrowRight, Clock,
  Award, Flame, Brain, GraduationCap, Trophy, type LucideIcon,
} from 'lucide-react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { StatCard } from '@/components/ui/Cards';
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  demoStudent, weeklyActivity, subjectPerformance, focusTrend,
  learningImprovement, recommendations, achievements,
} from '@/data/mockData';

export function StudentDashboard() {
  return (
    <DashboardLayout role="student">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-navy-950 dark:text-white">
          Good morning, {demoStudent.name.split(' ')[0]} <span className="inline-block animate-float">👋</span>
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Let's continue your personalized learning journey.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={TrendingUp} label="Learning Score" value={`${demoStudent.learningScore}%`} change="+5%" color="navy" />
        <StatCard icon={Brain} label="Focus Level" value="High" color="accent" />
        <StatCard icon={Sparkles} label="Weekly Progress" value={`+${demoStudent.weeklyProgress}%`} change="+2%" color="success" />
        <StatCard icon={BookOpen} label="Completed Lessons" value={demoStudent.completedLessons} color="warning" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-navy-950 dark:text-white">Weekly Learning Activity</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Minutes spent and scores this week</p>
            </div>
            <span className="badge-navy">This Week</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={weeklyActivity} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
              <Bar dataKey="minutes" fill="#6366f1" radius={[6, 6, 0, 0]} name="Minutes" />
              <Bar dataKey="score" fill="#a78bfa" radius={[6, 6, 0, 0]} name="Score" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Subject Performance</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Scores by subject</p>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={subjectPerformance}>
              <PolarGrid stroke="#e2e8f0" className="dark:opacity-20" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <PolarRadiusAxis tick={{ fontSize: 10, fill: '#cbd5e1' }} angle={90} domain={[0, 100]} />
              <Radar dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
              <Radar dataKey="target" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.1} />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-6">
          <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Focus Trend</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Focus and attention over time</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={focusTrend}>
              <defs>
                <linearGradient id="focusGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="focus" stroke="#6366f1" strokeWidth={2} fill="url(#focusGrad)" />
              <Line type="monotone" dataKey="attention" stroke="#a78bfa" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-navy-950 dark:text-white mb-1">Learning Improvement</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Overall score progression</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={learningImprovement}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[50, 100]} />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
              <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#6366f1', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-navy-950 dark:text-white">Recommended for You</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Personalized by AI based on your learning profile</p>
          </div>
          <Link to="/student/recommended" className="text-sm text-navy-600 dark:text-accent-400 hover:underline flex items-center gap-1">View all <ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {recommendations.map((rec) => (
            <div key={rec.id} className="card-hover p-5 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <span className="badge-accent">{rec.difficulty}</span>
                <span className="text-xs text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {rec.estimatedTime}m</span>
              </div>
              <h4 className="font-semibold text-navy-950 dark:text-white text-sm mb-1">{rec.title}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex-1 mb-3">{rec.reason}</p>
              <Link to="/student/learning" className="btn-primary text-xs py-2 mt-auto">Start <ArrowRight className="w-3 h-3" /></Link>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-navy-950 dark:text-white">Recent Achievements</h3>
          <Link to="/student/achievements" className="text-sm text-navy-600 dark:text-accent-400 hover:underline">View all</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {achievements.filter(a => a.earned).map((a) => {
            const Icon = (iconMap as Record<string, LucideIcon>)[a.icon] || Award;
            return (
              <div key={a.id} className="flex flex-col items-center text-center p-3 rounded-xl bg-slate-50 dark:bg-navy-800">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy-500 to-accent-500 flex items-center justify-center mb-2">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-xs font-medium text-navy-950 dark:text-white">{a.title}</p>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}

const iconMap: Record<string, LucideIcon> = { BookOpen, Flame, Trophy, Target, GraduationCap, Sparkles };
