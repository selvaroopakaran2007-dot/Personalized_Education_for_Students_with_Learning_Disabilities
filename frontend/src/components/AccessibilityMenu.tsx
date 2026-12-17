import { useState, useRef, useEffect } from 'react';
import { Accessibility, Sun, Moon, Contrast, Zap, Type, AlignLeft, X } from 'lucide-react';
import { useAccessibility } from '@/context/AccessibilityContext';

export function AccessibilityMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { theme, highContrast, reducedMotion, fontScale, textSpacingLoose, toggleTheme, toggleHighContrast, toggleReducedMotion, setFontScale, toggleTextSpacing } = useAccessibility();

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="btn-ghost p-2.5 rounded-xl"
        aria-label="Accessibility settings"
        aria-expanded={open}
      >
        <Accessibility className="w-5 h-5" />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-72 card shadow-float p-4 z-50 animate-slide-up">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-navy-950 dark:text-white text-sm">Accessibility</h3>
            <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-navy-700"><X className="w-4 h-4" /></button>
          </div>
          <div className="space-y-1">
            <button onClick={toggleTheme} className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 text-sm">
              <span className="flex items-center gap-2.5 text-navy-800 dark:text-slate-200">
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
              </span>
              <span className={`w-9 h-5 rounded-full transition-colors ${theme === 'dark' ? 'bg-navy-600' : 'bg-slate-300'} relative`}>
                <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${theme === 'dark' ? 'left-4.5' : 'left-0.5'}`} />
              </span>
            </button>
            <button onClick={toggleHighContrast} className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 text-sm">
              <span className="flex items-center gap-2.5 text-navy-800 dark:text-slate-200"><Contrast className="w-4 h-4" /> High Contrast</span>
              <span className={`w-9 h-5 rounded-full transition-colors ${highContrast ? 'bg-navy-600' : 'bg-slate-300'} relative`}>
                <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${highContrast ? 'left-4.5' : 'left-0.5'}`} />
              </span>
            </button>
            <button onClick={toggleReducedMotion} className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 text-sm">
              <span className="flex items-center gap-2.5 text-navy-800 dark:text-slate-200"><Zap className="w-4 h-4" /> Reduced Motion</span>
              <span className={`w-9 h-5 rounded-full transition-colors ${reducedMotion ? 'bg-navy-600' : 'bg-slate-300'} relative`}>
                <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${reducedMotion ? 'left-4.5' : 'left-0.5'}`} />
              </span>
            </button>
            <button onClick={toggleTextSpacing} className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 text-sm">
              <span className="flex items-center gap-2.5 text-navy-800 dark:text-slate-200"><AlignLeft className="w-4 h-4" /> Loose Text Spacing</span>
              <span className={`w-9 h-5 rounded-full transition-colors ${textSpacingLoose ? 'bg-navy-600' : 'bg-slate-300'} relative`}>
                <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${textSpacingLoose ? 'left-4.5' : 'left-0.5'}`} />
              </span>
            </button>
            <div className="px-3 py-2.5">
              <div className="flex items-center gap-2.5 text-navy-800 dark:text-slate-200 text-sm mb-2"><Type className="w-4 h-4" /> Font Size</div>
              <div className="flex gap-1.5">
                {(['base', 'lg', 'xl', '2xl'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setFontScale(s)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      fontScale === s ? 'bg-navy-900 text-white' : 'bg-slate-100 text-navy-700 dark:bg-navy-800 dark:text-slate-300'
                    }`}
                  >
                    {s === 'base' ? 'A' : s === 'lg' ? 'A+' : s === 'xl' ? 'A++' : 'A+++'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
