import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Type, Eye, Sparkles, Highlighter, Volume2, Bot, Clock, Coffee, CheckCircle2 } from 'lucide-react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { useToast } from '@/context/ToastContext';

const lessonContent = `Photosynthesis is the process by which plants make their own food. Plants use sunlight, water, and carbon dioxide to produce glucose (sugar) and oxygen.

This process happens in the leaves of the plant, specifically in tiny structures called chloroplasts. Chloroplasts contain a green pigment called chlorophyll, which captures sunlight.

The word "photosynthesis" comes from two parts: "photo" meaning light, and "synthesis" meaning to put together. So photosynthesis means "putting together with light."

Here is the simplified equation:
Carbon Dioxide + Water + Sunlight → Glucose + Oxygen

Plants take in carbon dioxide through small openings in their leaves called stomata. They absorb water through their roots. The chlorophyll in the leaves captures energy from sunlight.

This process is essential for life on Earth. Without photosynthesis, there would be no oxygen for us to breathe and no food for the food chain.`;

export function LearningPage() {
  const [progress, setProgress] = useState(35);
  const [fontSize, setFontSize] = useState(1);
  const [readingMode, setReadingMode] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);
  const { showToast } = useToast();

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  return (
    <DashboardLayout role="student">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Link to="/student/dashboard" className="text-sm text-navy-600 dark:text-accent-400 flex items-center gap-1 hover:underline"><ArrowLeft className="w-4 h-4" /> Back to Dashboard</Link>
          <div className="flex items-center gap-2 text-sm text-slate-500"><Clock className="w-4 h-4" /> {mins}:{secs.toString().padStart(2, '0')} remaining</div>
        </div>

        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="badge-accent">Science</span>
            <span className="badge-navy">Beginner</span>
            <span className="badge-success">Visual</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-navy-950 dark:text-white">Photosynthesis — Visual Lesson</h1>
        </div>

        <div className="w-full h-2 bg-slate-200 dark:bg-navy-800 rounded-full overflow-hidden mb-6">
          <div className="h-full bg-gradient-to-r from-navy-500 to-accent-500 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <button onClick={() => setFontSize((s) => Math.min(s + 1, 2))} className="btn-secondary text-xs py-2"><Type className="w-3.5 h-3.5" /> Text Size</button>
          <button onClick={() => setReadingMode(!readingMode)} className={`text-xs py-2 btn ${readingMode ? 'bg-navy-900 text-white' : 'btn-secondary'}`}><Eye className="w-3.5 h-3.5" /> Reading Mode</button>
          <button onClick={() => showToast('Simplifying text...', 'info')} className="btn-secondary text-xs py-2"><Sparkles className="w-3.5 h-3.5" /> Simplify</button>
          <button onClick={() => showToast('Highlight mode on', 'info')} className="btn-secondary text-xs py-2"><Highlighter className="w-3.5 h-3.5" /> Highlight</button>
          <button onClick={() => showToast('Reading aloud...', 'info')} className="btn-secondary text-xs py-2"><Volume2 className="w-3.5 h-3.5" /> Read Aloud</button>
          <button onClick={() => showToast('AI explaining...', 'info')} className="btn-secondary text-xs py-2"><Bot className="w-3.5 h-3.5" /> Ask AI</button>
        </div>

        <div className={`card p-8 mb-6 ${readingMode ? 'bg-navy-50 dark:bg-navy-900' : ''}`}>
          <div className="prose max-w-none" style={{ fontSize: `${1 + fontSize * 0.125}rem` }}>
            {lessonContent.split('\n\n').map((para, i) => (
              <p key={i} className="text-navy-950 dark:text-slate-200 leading-relaxed mb-4">{para}</p>
            ))}
          </div>
        </div>

        <div className="card p-5 mb-6 bg-accent-50 dark:bg-accent-900/20 border-accent-100 dark:border-accent-800">
          <div className="flex items-center gap-2 mb-2">
            <Coffee className="w-5 h-5 text-accent-600" />
            <p className="font-semibold text-navy-950 dark:text-white text-sm">Break Reminder</p>
          </div>
          <p className="text-sm text-navy-700 dark:text-slate-300">You've been learning for a while. Consider a 5-minute break to stay focused.</p>
        </div>

        <div className="flex items-center justify-between">
          <button onClick={() => setProgress(Math.max(0, progress - 20))} className="btn-secondary"><ArrowLeft className="w-4 h-4" /> Previous</button>
          {progress < 100 ? (
            <button onClick={() => setProgress(Math.min(100, progress + 20))} className="btn-primary">Next Section <ArrowRight className="w-4 h-4" /></button>
          ) : (
            <Link to="/student/quiz" className="btn-primary"><CheckCircle2 className="w-4 h-4" /> Complete & Take Quiz</Link>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
