import { BookOpen, Flame, Trophy, Target, GraduationCap, Sparkles, Lock } from 'lucide-react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { PageHeader } from '@/components/ui/Cards';
import { achievements } from '@/data/mockData';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = { BookOpen, Flame, Trophy, Target, GraduationCap, Sparkles };

export function AchievementsPage() {
  const earned = achievements.filter(a => a.earned);
  const locked = achievements.filter(a => !a.earned);

  return (
    <DashboardLayout role="student">
      <PageHeader title="Achievements" subtitle={`${earned.length} of ${achievements.length} unlocked. Keep learning to earn more!`} />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        {earned.map((a) => {
          const Icon = iconMap[a.icon] || Trophy;
          return (
            <div key={a.id} className="card-hover p-6 text-center animate-slide-up">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-navy-500 to-accent-500 flex items-center justify-center mx-auto mb-3 shadow-soft">
                <Icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-navy-950 dark:text-white text-sm">{a.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{a.description}</p>
              <p className="text-xs text-success-600 mt-2">Earned {a.date}</p>
            </div>
          );
        })}
      </div>

      {locked.length > 0 && (
        <div>
          <h3 className="font-semibold text-navy-950 dark:text-white mb-4">Locked</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {locked.map((a) => {
              const Icon = iconMap[a.icon] || Trophy;
              return (
                <div key={a.id} className="card p-6 text-center opacity-60">
                  <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-navy-800 flex items-center justify-center mx-auto mb-3 relative">
                    <Icon className="w-8 h-8 text-slate-400" />
                    <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-slate-200 dark:bg-navy-700 flex items-center justify-center"><Lock className="w-3 h-3 text-slate-500" /></div>
                  </div>
                  <h3 className="font-semibold text-navy-950 dark:text-white text-sm">{a.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{a.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
