import { Users, AlertCircle, TrendingUp, Activity, Sparkles, Search } from 'lucide-react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { PageHeader, StatCard } from '@/components/ui/Cards';
import { teacherStudents } from '@/data/mockData';
import { useState } from 'react';

export function TeacherDashboard() {
  const [search, setSearch] = useState('');
  const filtered = teacherStudents.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <DashboardLayout role="teacher">
      <PageHeader title="Teacher Overview" subtitle="Monitor your students' learning patterns, progress, and AI recommendations." />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Users} label="Total Students" value={teacherStudents.length} color="navy" />
        <StatCard icon={AlertCircle} label="Need Support" value={teacherStudents.filter(s => s.risk === 'High').length} color="error" />
        <StatCard icon={TrendingUp} label="Average Progress" value="76%" change="+8%" color="success" />
        <StatCard icon={Activity} label="Engagement Rate" value="84%" color="accent" />
      </div>

      <div className="card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-navy-950 dark:text-white">AI Recommendations</h3>
          <Sparkles className="w-4 h-4 text-accent-500" />
        </div>
        <div className="space-y-2">
          {teacherStudents.filter(s => s.risk !== 'Low').map(s => (
            <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl bg-warning-50 dark:bg-warning-900/20 border border-warning-100 dark:border-warning-800">
              <AlertCircle className="w-4 h-4 text-warning-500 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-navy-950 dark:text-white">{s.name}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">{s.action}</p>
              </div>
              <span className={`badge ${s.risk === 'High' ? 'badge-error' : 'badge-warning'}`}>{s.risk} Risk</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-navy-950 dark:text-white">Student Overview</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input className="input text-sm pl-9 py-2 w-48" placeholder="Search students..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-navy-800 text-left text-xs text-slate-500 dark:text-slate-400">
                <th className="pb-3 font-medium">Student</th>
                <th className="pb-3 font-medium">Learning Pattern</th>
                <th className="pb-3 font-medium">Progress</th>
                <th className="pb-3 font-medium">Focus</th>
                <th className="pb-3 font-medium">Risk Level</th>
                <th className="pb-3 font-medium">Recommended Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id} className="border-b border-slate-100 dark:border-navy-800 hover:bg-slate-50 dark:hover:bg-navy-800">
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-navy-500 to-accent-500 flex items-center justify-center text-white text-xs font-semibold">{s.name.charAt(0)}</div>
                      <span className="font-medium text-navy-950 dark:text-white">{s.name}</span>
                    </div>
                  </td>
                  <td className="py-3 text-slate-600 dark:text-slate-400">{s.pattern}</td>
                  <td className="py-3"><div className="flex items-center gap-2"><div className="w-16 h-1.5 bg-slate-200 dark:bg-navy-700 rounded-full overflow-hidden"><div className="h-full bg-navy-500 rounded-full" style={{ width: `${s.progress}%` }} /></div><span className="text-xs text-slate-500">{s.progress}%</span></div></td>
                  <td className="py-3 text-slate-600 dark:text-slate-400">{s.focus}%</td>
                  <td className="py-3"><span className={`badge ${s.risk === 'Low' ? 'badge-success' : s.risk === 'Medium' ? 'badge-warning' : 'badge-error'}`}>{s.risk}</span></td>
                  <td className="py-3 text-slate-600 dark:text-slate-400 text-xs">{s.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
