import { type ReactNode } from 'react';
import { DashboardSidebar } from './DashboardSidebar';

export function DashboardLayout({ role, children }: { role: 'student' | 'teacher' | 'parent' | 'admin'; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950">
      <DashboardSidebar role={role} />
      <div className="lg:ml-64 min-h-screen">
        <div className="p-6 lg:p-8 pt-20 lg:pt-8">{children}</div>
      </div>
    </div>
  );
}
