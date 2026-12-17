import { type ReactNode } from 'react';
import { type LucideIcon } from 'lucide-react';

export function SectionHeader({ eyebrow, title, subtitle, center = true }: { eyebrow?: string; title: string; subtitle?: string; center?: boolean }) {
  return (
    <div className={`${center ? 'text-center mx-auto' : ''} max-w-2xl mb-12`}>
      {eyebrow && <p className="text-sm font-semibold text-navy-600 dark:text-accent-400 mb-2 tracking-wide uppercase">{eyebrow}</p>}
      <h2 className="text-3xl md:text-4xl font-bold text-navy-950 dark:text-white text-balance">{title}</h2>
      {subtitle && <p className="mt-4 text-slate-600 dark:text-slate-400 text-lg leading-relaxed">{subtitle}</p>}
    </div>
  );
}

export function StatCard({ icon: Icon, label, value, change, color = 'navy' }: { icon: LucideIcon; label: string; value: string | number; change?: string; color?: string }) {
  const colorMap: Record<string, string> = {
    navy: 'bg-navy-100 text-navy-700 dark:bg-navy-800 dark:text-navy-200',
    accent: 'bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-300',
    success: 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300',
    warning: 'bg-warning-100 text-warning-700 dark:bg-warning-900/30 dark:text-warning-300',
    error: 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-300',
  };
  return (
    <div className="card-hover p-5">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${colorMap[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
        {change && <span className="text-xs font-medium text-success-600 bg-success-50 dark:bg-success-900/20 px-2 py-1 rounded-full">{change}</span>}
      </div>
      <p className="text-2xl font-bold text-navy-950 dark:text-white">{value}</p>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{label}</p>
    </div>
  );
}

export function InfoCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <div className="card-hover p-6">
      <div className="w-12 h-12 rounded-xl bg-navy-50 dark:bg-navy-800 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-navy-600 dark:text-accent-400" />
      </div>
      <h3 className="font-semibold text-navy-950 dark:text-white mb-2">{title}</h3>
      <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{children}</div>
    </div>
  );
}

export function PageHeader({ title, subtitle, children }: { title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <div className="mb-8">
      <h1 className="text-2xl md:text-3xl font-bold text-navy-950 dark:text-white">{title}</h1>
      {subtitle && <p className="mt-2 text-slate-600 dark:text-slate-400">{subtitle}</p>}
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, message }: { icon: LucideIcon; title: string; message: string }) {
  return (
    <div className="card p-12 text-center">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-navy-800 flex items-center justify-center mx-auto mb-4">
        <Icon className="w-8 h-8 text-slate-400" />
      </div>
      <h3 className="font-semibold text-navy-950 dark:text-white mb-1">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">{message}</p>
    </div>
  );
}
