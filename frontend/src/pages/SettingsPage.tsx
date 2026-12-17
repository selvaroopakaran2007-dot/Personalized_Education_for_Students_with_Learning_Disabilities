import { useState } from 'react';
import { User, Bell, Eye, BookOpen, Lock, Shield, Bot, Sun, Moon, Contrast, Zap, Type, AlignLeft, type LucideIcon } from 'lucide-react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { PageHeader } from '@/components/ui/Cards';
import { useAccessibility } from '@/context/AccessibilityContext';
import { useToast } from '@/context/ToastContext';

const sections = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'accessibility', label: 'Accessibility', icon: Eye },
  { id: 'learning', label: 'Learning Preferences', icon: BookOpen },
  { id: 'privacy', label: 'Privacy', icon: Lock },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'ai', label: 'AI Preferences', icon: Bot },
];

export function SettingsPage() {
  const [active, setActive] = useState('accessibility');
  const { theme, highContrast, reducedMotion, fontScale, textSpacingLoose, toggleTheme, toggleHighContrast, toggleReducedMotion, setFontScale, toggleTextSpacing } = useAccessibility();
  const { showToast } = useToast();

  return (
    <DashboardLayout role="student">
      <PageHeader title="Settings" subtitle="Manage your account, accessibility, privacy, and AI preferences." />

      <div className="grid lg:grid-cols-4 gap-6">
        <div className="card p-2 h-fit lg:sticky lg:top-24">
          {sections.map(s => (
            <button key={s.id} onClick={() => setActive(s.id)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${active === s.id ? 'bg-navy-900 text-white' : 'text-navy-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800'}`}>
              <s.icon className="w-[18px] h-[18px]" /> {s.label}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3">
          {active === 'accessibility' && (
            <div className="card p-6 space-y-1">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-4">Accessibility Settings</h3>
              <ToggleRow icon={theme === 'light' ? Moon : Sun} label={theme === 'light' ? 'Dark Mode' : 'Light Mode'} active={theme === 'dark'} onClick={toggleTheme} />
              <ToggleRow icon={Contrast} label="High Contrast Mode" active={highContrast} onClick={toggleHighContrast} />
              <ToggleRow icon={Zap} label="Reduced Motion" active={reducedMotion} onClick={toggleReducedMotion} />
              <ToggleRow icon={AlignLeft} label="Loose Text Spacing" active={textSpacingLoose} onClick={toggleTextSpacing} />
              <div className="flex items-center gap-3 px-3 py-3">
                <Type className="w-5 h-5 text-navy-600 dark:text-accent-400" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-navy-950 dark:text-white">Font Size</p>
                  <p className="text-xs text-slate-500">Adjust text size for better readability</p>
                </div>
                <div className="flex gap-1.5">
                  {(['base', 'lg', 'xl', '2xl'] as const).map(s => (
                    <button key={s} onClick={() => setFontScale(s)} className={`px-3 py-1.5 rounded-lg text-xs font-medium ${fontScale === s ? 'bg-navy-900 text-white' : 'bg-slate-100 dark:bg-navy-800 text-navy-700 dark:text-slate-300'}`}>{s === 'base' ? 'A' : `A+`}</button>
                  ))}
                </div>
              </div>
            </div>
          )}
          {active === 'profile' && (
            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-4">Profile Information</h3>
              <div className="space-y-4">
                <div><label className="label">Name</label><input className="input" defaultValue="Alex Johnson" /></div>
                <div><label className="label">Email</label><input className="input" defaultValue="alex.johnson@eduadapt.ai" /></div>
                <div><label className="label">Grade</label><input className="input" defaultValue="Grade 7" /></div>
                <button onClick={() => showToast('Profile updated!', 'success')} className="btn-primary">Save Changes</button>
              </div>
            </div>
          )}
          {active === 'notifications' && (
            <div className="card p-6 space-y-1">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-4">Notification Preferences</h3>
              <ToggleRow icon={Bell} label="Lesson ready notifications" active={true} onClick={() => showToast('Updated', 'success')} />
              <ToggleRow icon={Bell} label="Achievement notifications" active={true} onClick={() => showToast('Updated', 'success')} />
              <ToggleRow icon={Bell} label="Focus session reminders" active={false} onClick={() => showToast('Updated', 'success')} />
              <ToggleRow icon={Bell} label="Teacher updates" active={true} onClick={() => showToast('Updated', 'success')} />
            </div>
          )}
          {active === 'learning' && (
            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-4">Learning Preferences</h3>
              <div className="space-y-4">
                <div><label className="label">Preferred Session Duration</label><input type="range" min="10" max="60" defaultValue="20" className="w-full" /></div>
                <div><label className="label">Learning Pace</label><select className="input"><option>Moderate</option><option>Slow</option><option>Fast</option></select></div>
                <button onClick={() => showToast('Preferences saved!', 'success')} className="btn-primary">Save Preferences</button>
              </div>
            </div>
          )}
          {active === 'privacy' && (
            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-4">Privacy & Safety</h3>
              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                <p>EduAdapt AI protects sensitive student information using secure architecture, encryption, and role-based access control.</p>
                <ToggleRow icon={Shield} label="Share progress with parent" active={true} onClick={() => showToast('Updated', 'success')} />
                <ToggleRow icon={Shield} label="Allow AI personalization" active={true} onClick={() => showToast('Updated', 'success')} />
                <ToggleRow icon={Shield} label="Anonymous data for model improvement" active={false} onClick={() => showToast('Updated', 'success')} />
              </div>
            </div>
          )}
          {active === 'security' && (
            <div className="card p-6">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-4">Security</h3>
              <div className="space-y-4">
                <div><label className="label">Current Password</label><input type="password" className="input" placeholder="••••••••" /></div>
                <div><label className="label">New Password</label><input type="password" className="input" placeholder="••••••••" /></div>
                <button onClick={() => showToast('Password updated!', 'success')} className="btn-primary">Update Password</button>
              </div>
            </div>
          )}
          {active === 'ai' && (
            <div className="card p-6 space-y-1">
              <h3 className="font-semibold text-navy-950 dark:text-white mb-4">AI Preferences</h3>
              <ToggleRow icon={Bot} label="Enable AI Tutor" active={true} onClick={() => showToast('Updated', 'success')} />
              <ToggleRow icon={Bot} label="Adaptive difficulty" active={true} onClick={() => showToast('Updated', 'success')} />
              <ToggleRow icon={Bot} label="Auto-generate content" active={true} onClick={() => showToast('Updated', 'success')} />
              <ToggleRow icon={Bot} label="Read aloud suggestions" active={false} onClick={() => showToast('Updated', 'success')} />
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

function ToggleRow({ icon: Icon, label, active, onClick }: { icon: LucideIcon; label: string; active: boolean; onClick: () => void }) {
  return (
    <div className="flex items-center gap-3 px-3 py-3">
      <Icon className="w-5 h-5 text-navy-600 dark:text-accent-400" />
      <span className="flex-1 text-sm font-medium text-navy-950 dark:text-white">{label}</span>
      <button onClick={onClick} className={`w-11 h-6 rounded-full transition-colors relative ${active ? 'bg-navy-600' : 'bg-slate-300 dark:bg-navy-700'}`}>
        <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${active ? 'left-5.5' : 'left-0.5'}`} style={{ transform: active ? 'translateX(20px)' : 'translateX(0)' }} />
      </button>
    </div>
  );
}
