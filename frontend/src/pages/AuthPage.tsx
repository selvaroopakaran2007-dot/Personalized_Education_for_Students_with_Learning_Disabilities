import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GraduationCap, Users, HeartHandshake, ShieldCheck, Mail, Lock, User, ArrowRight, type LucideIcon } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { Logo } from '@/components/Logo';
import { AccessibilityMenu } from '@/components/AccessibilityMenu';
import { ThemeToggle } from '@/components/ThemeToggle';
import type { UserRole } from '@/types';

const roles: { id: UserRole; label: string; icon: LucideIcon; desc: string }[] = [
  { id: 'student', label: 'Student', icon: GraduationCap, desc: 'Personalized learning experience' },
  { id: 'teacher', label: 'Teacher', icon: Users, desc: 'Monitor and support students' },
  { id: 'parent', label: 'Parent', icon: HeartHandshake, desc: 'Track your child\'s progress' },
  { id: 'admin', label: 'Admin', icon: ShieldCheck, desc: 'Manage the platform' },
];

export function AuthPage({ mode }: { mode: 'signin' | 'signup' }) {
  const [role, setRole] = useState<UserRole>('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'signin' && (!email || !password)) { showToast('Please fill in all fields', 'error'); return; }
    if (mode === 'signup' && (!name || !email || !password)) { showToast('Please fill in all fields', 'error'); return; }
    setLoading(true);
    try {
      if (mode === 'signin') await signIn(email || 'demo@eduadapt.ai', role);
      else await signUp(name || 'New User', email, role);
      showToast(mode === 'signin' ? 'Welcome back!' : 'Account created!', 'success');
      navigate(`/${role}/dashboard`);
    } catch {
      showToast('Something went wrong. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-navy-900 to-navy-950 p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-accent-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-navy-500/20 rounded-full blur-3xl" />
        <Link to="/" className="relative z-10"><div className="bg-white/10 w-fit rounded-xl p-1"><Logo /></div></Link>
        <div className="relative z-10">
          <h2 className="text-3xl font-bold text-white mb-4">Learning that adapts to every mind.</h2>
          <p className="text-slate-300 max-w-md leading-relaxed">Join EduAdapt AI and experience personalized education powered by six AI technologies.</p>
          <div className="mt-8 flex gap-6">
            <div><p className="text-2xl font-bold text-white">6</p><p className="text-sm text-slate-400">AI Technologies</p></div>
            <div><p className="text-2xl font-bold text-white">4</p><p className="text-sm text-slate-400">User Roles</p></div>
            <div><p className="text-2xl font-bold text-white">100%</p><p className="text-sm text-slate-400">Accessible</p></div>
          </div>
        </div>
        <p className="relative z-10 text-xs text-slate-500">Educational support tool — not a medical diagnostic system.</p>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 bg-slate-50 dark:bg-navy-950">
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between mb-8 lg:hidden">
            <Link to="/"><Logo /></Link>
            <div className="flex items-center gap-2"><ThemeToggle /><AccessibilityMenu /></div>
          </div>
          <div className="hidden lg:flex justify-end mb-4 gap-2"><ThemeToggle /><AccessibilityMenu /></div>

          <h1 className="text-2xl font-bold text-navy-950 dark:text-white mb-2">{mode === 'signin' ? 'Welcome back' : 'Create your account'}</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">{mode === 'signin' ? 'Sign in to continue your learning journey.' : 'Choose your role and start learning.'}</p>

          <div className="mb-5">
            <label className="label">I am a...</label>
            <div className="grid grid-cols-2 gap-2">
              {roles.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border transition-all text-left ${role === r.id ? 'border-navy-500 bg-navy-50 dark:bg-navy-800 ring-2 ring-navy-100 dark:ring-navy-700' : 'border-slate-200 dark:border-navy-700 hover:border-navy-300'}`}
                >
                  <r.icon className={`w-5 h-5 ${role === r.id ? 'text-navy-600 dark:text-accent-400' : 'text-slate-400'}`} />
                  <div>
                    <p className={`text-sm font-medium ${role === r.id ? 'text-navy-950 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>{r.label}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="label">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input className="input pl-10" placeholder="Alex Johnson" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
              </div>
            )}
            <div>
              <label className="label">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="email" className="input pl-10" placeholder="you@eduadapt.ai" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="password" className="input pl-10" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? 'Please wait...' : mode === 'signin' ? 'Sign In' : 'Create Account'} {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          {mode === 'signin' && (
            <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-3">
              <Link to="/forgot-password" className="font-medium text-navy-600 dark:text-accent-400 hover:underline">
                Forgot password?
              </Link>
            </p>
          )}

          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-5">
            {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
            <Link to={mode === 'signin' ? '/signup' : '/signin'} className="font-medium text-navy-600 dark:text-accent-400 hover:underline">
              {mode === 'signin' ? 'Sign up' : 'Sign in'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}