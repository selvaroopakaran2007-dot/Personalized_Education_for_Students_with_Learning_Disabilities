import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

type Theme = 'light' | 'dark';
type FontScale = 'base' | 'lg' | 'xl' | '2xl';

interface AccessibilityState {
  theme: Theme;
  highContrast: boolean;
  reducedMotion: boolean;
  fontScale: FontScale;
  textSpacingLoose: boolean;
  toggleTheme: () => void;
  toggleHighContrast: () => void;
  toggleReducedMotion: () => void;
  setFontScale: (s: FontScale) => void;
  toggleTextSpacing: () => void;
}

const AccessibilityContext = createContext<AccessibilityState | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [highContrast, setHighContrast] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [fontScale, setFontScale] = useState<FontScale>('base');
  const [textSpacingLoose, setTextSpacingLoose] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('high-contrast', highContrast);
  }, [highContrast]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('reduce-motion', reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('font-scale-lg', 'font-scale-xl', 'font-scale-2xl');
    if (fontScale !== 'base') root.classList.add(`font-scale-${fontScale}`);
  }, [fontScale]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('text-spacing-loose', textSpacingLoose);
  }, [textSpacingLoose]);

  return (
    <AccessibilityContext.Provider
      value={{
        theme,
        highContrast,
        reducedMotion,
        fontScale,
        textSpacingLoose,
        toggleTheme: () => setTheme((t) => (t === 'light' ? 'dark' : 'light')),
        toggleHighContrast: () => setHighContrast((v) => !v),
        toggleReducedMotion: () => setReducedMotion((v) => !v),
        setFontScale,
        toggleTextSpacing: () => setTextSpacingLoose((v) => !v),
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error('useAccessibility must be used within AccessibilityProvider');
  return ctx;
}
