import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  LayoutDashboard, BookOpen, Bot, Sparkles, Target, TrendingUp, Award,
  User, Settings, LogOut, Menu, X, GraduationCap, Users, BarChart3,
  ClipboardList, FileText, Shield, Server, type LucideIcon,
} from 'lucide-react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '@/context/AuthContext';

type NavItem = { label: string; icon: LucideIcon; path: string };

const studentNav: NavItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/student/dashboard' },
  { label: 'My Learning', icon: BookOpen, path: '/student/learning' },
  { label: 'AI Tutor', icon: Bot, path: '/student/ai-tutor' },
  { label: 'Recommended', icon: Sparkles, path: '/student/recommended' },
  { label: 'Practice', icon: Target, path: '/student/quiz' },
  { label: 'Progress', icon: TrendingUp, path: '/student/progress' },
  { label: 'Achievements', icon: Award, path: '/student/achievements' },
  { label: 'Profile', icon: User, path: '/student/profile' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

const teacherNav: NavItem[] = [
  { label: 'Overview', icon: LayoutDashboard, path: '/teacher/dashboard' },
  { label: 'Students', icon: Users, path: '/teacher/students' },
  { label: 'Learning Analytics', icon: BarChart3, path: '/teacher/analytics' },
  { label: 'AI Recommendations', icon: Sparkles, path: '/teacher/recommendations' },
  { label: 'Assignments', icon: ClipboardList, path: '/teacher/assignments' },
  { label: 'Reports', icon: FileText, path: '/teacher/reports' },
  { label: 'Content Studio', icon: Sparkles, path: '/genai' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

const parentNav: NavItem[] = [
  { label: 'Overview', icon: LayoutDashboard, path: '/parent/dashboard' },
  { label: "Child's Progress", icon: TrendingUp, path: '/parent/progress' },
  { label: 'Weekly Report', icon: FileText, path: '/parent/report' },
  { label: 'Recommendations', icon: Sparkles, path: '/parent/recommendations' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

const adminNav: NavItem[] = [
  { label: 'Overview', icon: LayoutDashboard, path: '/admin/dashboard' },
  { label: 'User Management', icon: Users, path: '/admin/users' },
  { label: 'AI Model Monitoring', icon: Bot, path: '/admin/models' },
  { label: 'System Analytics', icon: BarChart3, path: '/admin/analytics' },
  { label: 'Security Logs', icon: Shield, path: '/admin/security' },
  { label: 'API Monitoring', icon: Server, path: '/admin/api' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

const navMap = { student: studentNav, teacher: teacherNav, parent: parentNav, admin: adminNav };
const roleLabel = { student: 'Student', teacher: 'Teacher', parent: 'Parent', admin: 'Admin' };

export function DashboardSidebar({ role }: { role: 'student' | 'teacher' | 'parent' | 'admin' }) {
  const items = navMap[role];
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <button onClick={() => setMobileOpen(true)} className="lg:hidden fixed top-4 left-4 z-40 btn-secondary p-2.5 rounded-xl shadow-soft" aria-label="Open menu">
        <Menu className="w-5 h-5" />
      </button>

      {mobileOpen && <div className="lg:hidden fixed inset-0 bg-black/40 z-40" onClick={() => setMobileOpen(false)} />}

      <aside className={`fixed top-0 left-0 bottom-0 w-64 bg-white dark:bg-navy-900 border-r border-slate-200 dark:border-navy-800 z-50 flex flex-col transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-200 dark:border-navy-800">
          <Link to="/"><Logo /></Link>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden text-slate-400"><X className="w-5 h-5" /></button>
        </div>

        <div className="px-4 py-3">
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-navy-50 dark:bg-navy-800">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-navy-600 to-accent-500 flex items-center justify-center text-white font-semibold text-sm">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-navy-950 dark:text-white truncate">{user?.name || 'User'}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{roleLabel[role]} Account</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto scrollbar-thin px-4 py-2 space-y-0.5">
          {items.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? 'bg-navy-900 text-white'
                    : 'text-navy-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800'
                }`}
              >
                <item.icon className="w-[18px] h-[18px]" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-4 py-4 border-t border-slate-200 dark:border-navy-800 space-y-1">
          <div className="flex items-center gap-2 px-3 py-2">
            <ThemeToggle />
            <span className="text-xs text-slate-500 dark:text-slate-400">Toggle theme</span>
          </div>
          <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-navy-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800">
            <GraduationCap className="w-[18px] h-[18px]" /> Home
          </Link>
          <button onClick={() => { signOut(); navigate('/'); }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-error-600 hover:bg-error-50 dark:hover:bg-error-900/20">
            <LogOut className="w-[18px] h-[18px]" /> Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}