import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Bell } from 'lucide-react';
import { Logo } from './Logo';
import { AccessibilityMenu } from './AccessibilityMenu';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '@/context/AuthContext';
import { notifications } from '@/data/mockData';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'How It Works', path: '/#how-it-works' },
  { label: 'AI Technology', path: '/ai-technology' },
  { label: 'Features', path: '/#features' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const handleNavClick = (path: string) => {
    if (path.includes('#')) {
      const [base, hash] = path.split('#');
      if (location.pathname !== base) {
        navigate(base);
        setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 100);
      } else {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(path);
    }
    setMobileOpen(false);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-soft' : 'bg-transparent'}`}>
      <nav className="container-max px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex-shrink-0"><Logo /></Link>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.path)}
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-navy-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <AccessibilityMenu />
          {user && (
            <div className="relative hidden sm:block">
              <button onClick={() => setNotifOpen((v) => !v)} className="btn-ghost p-2.5 rounded-xl relative" aria-label="Notifications">
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error-500 rounded-full" />}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 card shadow-float p-2 z-50 animate-slide-up">
                  <div className="px-3 py-2 font-semibold text-sm text-navy-950 dark:text-white border-b border-slate-100 dark:border-navy-800 mb-1">Notifications</div>
                  <div className="max-h-80 overflow-y-auto scrollbar-thin">
                    {notifications.map((n) => (
                      <div key={n.id} className={`px-3 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-navy-800 ${!n.read ? 'bg-navy-50 dark:bg-navy-900' : ''}`}>
                        <div className="flex items-start gap-2">
                          {!n.read && <span className="w-2 h-2 rounded-full bg-navy-500 mt-1.5 flex-shrink-0" />}
                          <div className="flex-1">
                            <p className="text-sm font-medium text-navy-950 dark:text-white">{n.title}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{n.message}</p>
                            <p className="text-xs text-slate-400 mt-1">{n.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
          {user ? (
            <div className="hidden sm:flex items-center gap-2">
              <button onClick={() => navigate(`/${user.role}/dashboard`)} className="btn-secondary text-sm">
                Dashboard
              </button>
              <button onClick={() => { signOut(); navigate('/'); }} className="btn-ghost text-sm">Sign Out</button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <button onClick={() => navigate('/signin')} className="btn-ghost text-sm">Sign In</button>
              <button onClick={() => navigate('/signup')} className="btn-primary text-sm">Get Started</button>
            </div>
          )}
          <button onClick={() => setMobileOpen((v) => !v)} className="lg:hidden btn-ghost p-2.5 rounded-xl" aria-label="Menu">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden glass border-t border-slate-200 dark:border-navy-800 animate-slide-up">
          <div className="px-6 py-4 space-y-1">
            {navLinks.map((link) => (
              <button key={link.label} onClick={() => handleNavClick(link.path)} className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-navy-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800">
                {link.label}
              </button>
            ))}
            <div className="pt-3 border-t border-slate-200 dark:border-navy-800 flex gap-2">
              {user ? (
                <>
                  <button onClick={() => navigate(`/${user.role}/dashboard`)} className="btn-secondary flex-1 text-sm">Dashboard</button>
                  <button onClick={() => { signOut(); navigate('/'); }} className="btn-ghost text-sm">Sign Out</button>
                </>
              ) : (
                <>
                  <button onClick={() => navigate('/signin')} className="btn-secondary flex-1 text-sm">Sign In</button>
                  <button onClick={() => navigate('/signup')} className="btn-primary flex-1 text-sm">Get Started</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}