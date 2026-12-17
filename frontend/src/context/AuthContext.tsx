import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User, UserRole } from '@/types';

interface AuthState {
  user: User | null;
  signIn: (email: string, role: UserRole) => void;
  signUp: (name: string, email: string, role: UserRole) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

const roleNames: Record<UserRole, { name: string; id: string }> = {
  student: { name: 'Alex Johnson', id: 'stu-001' },
  teacher: { name: 'Ms. Sarah Mitchell', id: 'tea-001' },
  parent: { name: 'Pat Johnson', id: 'par-001' },
  admin: { name: 'Admin User', id: 'adm-001' },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('eduadapt-user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        // ignore
      }
    }
  }, []);

  const signIn = (email: string, role: UserRole) => {
    const info = roleNames[role];
    const newUser: User = { id: info.id, name: info.name, email, role };
    setUser(newUser);
    localStorage.setItem('eduadapt-user', JSON.stringify(newUser));
  };

  const signUp = (name: string, email: string, role: UserRole) => {
    const newUser: User = { id: roleNames[role].id, name, email, role };
    setUser(newUser);
    localStorage.setItem('eduadapt-user', JSON.stringify(newUser));
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('eduadapt-user');
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
