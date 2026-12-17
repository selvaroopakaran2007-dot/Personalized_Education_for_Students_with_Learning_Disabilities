import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { AccessibilityMenu } from '@/components/AccessibilityMenu';
import { useToast } from '@/context/ToastContext';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      showToast('Please enter your email', 'error');
      return;
    }
    setSent(true);
    showToast('Password reset link sent to your email!', 'success');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-navy-950">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between mb-8">
          <Link to="/"><Logo /></Link>
          <AccessibilityMenu />
        </div>

        <div className="card p-8">
          <h1 className="text-2xl font-bold text-navy-950 dark:text-white mb-2">Forgot Password?</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
            Enter your email and we'll send you a link to reset your password.
          </p>

          {sent ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-success-100 dark:bg-success-900/30 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-success-600" />
              </div>
              <h3 className="font-semibold text-navy-950 dark:text-white mb-2">Check your email</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                We've sent a password reset link to <strong>{email}</strong>
              </p>
              <Link to="/signin" className="btn-primary w-full py-3 inline-flex">
                <ArrowLeft className="w-4 h-4" /> Back to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    className="input pl-10"
                    placeholder="you@eduadapt.ai"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary w-full py-3">
                Send Reset Link <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-5">
            Remember your password?{' '}
            <Link to="/signin" className="font-medium text-navy-600 dark:text-accent-400 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}