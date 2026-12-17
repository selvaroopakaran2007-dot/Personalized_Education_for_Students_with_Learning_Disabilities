import { useState } from 'react';
import { Eye, Type, Headphones, MousePointerClick, Check, Edit3, Sparkles } from 'lucide-react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { PageHeader } from '@/components/ui/Cards';
import { demoProfile } from '@/data/mockData';
import { useToast } from '@/context/ToastContext';

const prefOptions = [
  { id: 'visual', label: 'Visual', icon: Eye },
  { id: 'text', label: 'Text', icon: Type },
  { id: 'audio', label: 'Audio', icon: Headphones },
  { id: 'interactive', label: 'Interactive', icon: MousePointerClick },
] as const;

export function ProfilePage() {
  const [profile, setProfile] = useState(demoProfile);
  const [editing, setEditing] = useState(false);
  const { showToast } = useToast();

  const togglePref = (id: string) => {
    setProfile((p) => ({
      ...p,
      learningPreferences: p.learningPreferences.includes(id as (typeof p.learningPreferences)[number])
        ? p.learningPreferences.filter((x) => x !== id)
        : [...p.learningPreferences, id as (typeof p.learningPreferences)[number]],
    }));
  };

  return (
    <DashboardLayout role="student">
      <PageHeader title="My Learning Profile" subtitle="AI uses this profile to personalize your learning experience.">
        <button onClick={() => { setEditing(!editing); if (editing) showToast('Profile saved!', 'success'); }} className="btn-secondary text-sm">
          {editing ? <><Check className="w-4 h-4" /> Save Changes</> : <><Edit3 className="w-4 h-4" /> Edit Profile</>}
        </button>
      </PageHeader>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="card p-6">
          <h3 className="font-semibold text-navy-950 dark:text-white mb-4">Learning Preferences</h3>
          <div className="grid grid-cols-2 gap-2">
            {prefOptions.map((p) => {
              const active = profile.learningPreferences.includes(p.id);
              return (
                <button key={p.id} onClick={() => editing && togglePref(p.id)} disabled={!editing} className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all ${active ? 'border-navy-500 bg-navy-50 dark:bg-navy-800' : 'border-slate-200 dark:border-navy-700'} ${editing ? 'cursor-pointer' : 'cursor-default'}`}>
                  <p.icon className={`w-4 h-4 ${active ? 'text-navy-600 dark:text-accent-400' : 'text-slate-400'}`} />
                  <span className={`text-sm font-medium ${active ? 'text-navy-950 dark:text-white' : 'text-slate-500'}`}>{p.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-navy-950 dark:text-white mb-4">Learning Details</h3>
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Learning Pace</p>
              <p className="font-medium text-navy-950 dark:text-white capitalize">{profile.learningPace}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Focus Pattern</p>
              <p className="font-medium text-navy-950 dark:text-white capitalize">{profile.focusPattern.replace('-', ' ')}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Preferred Session Duration</p>
              <p className="font-medium text-navy-950 dark:text-white">{profile.preferredSessionDuration} minutes</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Recent Performance</p>
              <p className="font-medium text-navy-950 dark:text-white">{profile.recentPerformance}%</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-navy-950 dark:text-white mb-4">Strengths & Support Areas</h3>
          <div className="mb-4">
            <p className="text-xs text-success-600 font-semibold mb-2">STRENGTHS</p>
            <div className="flex flex-wrap gap-1.5">{profile.strengths.map(s => <span key={s} className="badge-success">{s}</span>)}</div>
          </div>
          <div>
            <p className="text-xs text-warning-600 font-semibold mb-2">AREAS FOR SUPPORT</p>
            <div className="flex flex-wrap gap-1.5">{profile.areasForSupport.map(s => <span key={s} className="badge-warning">{s}</span>)}</div>
          </div>
        </div>
      </div>

      <div className="card p-6 mt-6 bg-navy-50 dark:bg-navy-800 border-navy-100 dark:border-navy-700">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-accent-500" />
          <h3 className="font-semibold text-navy-950 dark:text-white">AI Personalization Summary</h3>
        </div>
        <p className="text-sm text-navy-800 dark:text-slate-200 leading-relaxed">{profile.aiPersonalizationSummary}</p>
      </div>
    </DashboardLayout>
  );
}
