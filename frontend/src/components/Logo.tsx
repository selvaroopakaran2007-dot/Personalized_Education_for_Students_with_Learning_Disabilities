import { BookOpen, Network } from 'lucide-react';

export function Logo({ className = '', showText = true }: { className?: string; showText?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative w-9 h-9 rounded-xl bg-navy-900 flex items-center justify-center shadow-soft">
        <BookOpen className="w-5 h-5 text-navy-200" strokeWidth={2} />
        <Network className="w-3.5 h-3.5 text-accent-400 absolute -bottom-0.5 -right-0.5" strokeWidth={2.5} />
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-bold text-navy-950 dark:text-white text-base tracking-tight">EduAdapt<span className="text-accent-500"> AI</span></span>
        </div>
      )}
    </div>
  );
}
