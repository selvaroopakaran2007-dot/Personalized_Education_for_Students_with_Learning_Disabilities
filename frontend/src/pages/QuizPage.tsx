import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, XCircle, ArrowRight, ArrowLeft, Sparkles, TrendingUp, Brain } from 'lucide-react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { quizQuestions } from '@/data/mockData';
import { useToast } from '@/context/ToastContext';

export function QuizPage() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [difficulty, setDifficulty] = useState(0);
  const { showToast } = useToast();

  const q = quizQuestions[current];

  const handleAnswer = (idx: number) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
    const correct = idx === q.correctIndex;
    setAnswers([...answers, correct]);
    if (correct) { setScore(score + 1); showToast('Correct! Great job!', 'success'); }
    else showToast('Not quite — let\'s learn from this!', 'error');
  };

  const next = () => {
    if (current < quizQuestions.length - 1) {
      const lastCorrect = answers[answers.length - 1];
      if (lastCorrect) setDifficulty(Math.min(2, difficulty + 1));
      else setDifficulty(Math.max(0, difficulty - 1));
      setCurrent(current + 1);
      setSelected(null);
      setShowResult(false);
    }
  };

  const restart = () => {
    setCurrent(0); setSelected(null); setShowResult(false); setScore(0); setAnswers([]); setDifficulty(0);
  };

  const isComplete = current === quizQuestions.length - 1 && showResult;

  return (
    <DashboardLayout role="student">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Link to="/student/dashboard" className="text-sm text-navy-600 dark:text-accent-400 flex items-center gap-1 hover:underline mb-3"><ArrowLeft className="w-4 h-4" /> Back to Dashboard</Link>
          <h1 className="text-2xl md:text-3xl font-bold text-navy-950 dark:text-white">Adaptive Quiz</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Difficulty adjusts based on your performance in real time.</p>
        </div>

        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-slate-500">Question {current + 1} of {quizQuestions.length}</span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Difficulty:</span>
            <span className={`badge ${difficulty === 0 ? 'badge-success' : difficulty === 1 ? 'badge-warning' : 'badge-error'}`}>
              {['Beginner', 'Intermediate', 'Advanced'][difficulty]}
            </span>
          </div>
        </div>

        <div className="w-full h-2 bg-slate-200 dark:bg-navy-800 rounded-full overflow-hidden mb-6">
          <div className="h-full bg-gradient-to-r from-navy-500 to-accent-500 rounded-full transition-all" style={{ width: `${((current + (showResult ? 1 : 0)) / quizQuestions.length) * 100}%` }} />
        </div>

        {!isComplete ? (
          <div className="card p-8">
            <div className="flex items-start gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-navy-50 dark:bg-navy-800 flex items-center justify-center flex-shrink-0"><Brain className="w-5 h-5 text-navy-600 dark:text-accent-400" /></div>
              <h2 className="text-lg font-semibold text-navy-950 dark:text-white pt-1.5">{q.question}</h2>
            </div>

            <div className="space-y-2.5">
              {q.options.map((opt, idx) => {
                const isCorrect = idx === q.correctIndex;
                const isSelected = idx === selected;
                let style = 'border-slate-200 dark:border-navy-700 hover:border-navy-300 dark:hover:border-navy-600 hover:bg-slate-50 dark:hover:bg-navy-800';
                if (showResult) {
                  if (isCorrect) style = 'border-success-400 bg-success-50 dark:bg-success-900/20';
                  else if (isSelected) style = 'border-error-400 bg-error-50 dark:bg-error-900/20';
                  else style = 'border-slate-200 dark:border-navy-700 opacity-50';
                }
                return (
                  <button key={idx} onClick={() => handleAnswer(idx)} disabled={showResult} className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between ${style}`}>
                    <span className="text-sm text-navy-950 dark:text-slate-200">{opt}</span>
                    {showResult && isCorrect && <CheckCircle2 className="w-5 h-5 text-success-500" />}
                    {showResult && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-error-500" />}
                  </button>
                );
              })}
            </div>

            {showResult && (
              <div className="mt-6 animate-slide-up">
                <div className="card p-5 bg-navy-50 dark:bg-navy-800 border-navy-100 dark:border-navy-700">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-accent-500" />
                    <p className="text-xs font-semibold text-accent-600 dark:text-accent-400 uppercase">AI Explanation</p>
                  </div>
                  <p className="text-sm text-navy-800 dark:text-slate-200 leading-relaxed">{q.explanation}</p>
                  <p className="text-xs text-slate-500 mt-2">
                    {answers[answers.length - 1] ? 'Great job! Increasing difficulty for the next question.' : 'No worries. I\'ll simplify and adjust the difficulty for you.'}
                  </p>
                </div>
                <button onClick={next} className="btn-primary w-full mt-4 py-3">Next Question <ArrowRight className="w-4 h-4" /></button>
              </div>
            )}
          </div>
        ) : (
          <div className="card p-8 text-center animate-slide-up">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-navy-500 to-accent-500 flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-navy-950 dark:text-white mb-2">Quiz Complete!</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-4">You scored {score} out of {quizQuestions.length} ({Math.round((score / quizQuestions.length) * 100)}%)</p>
            <div className="flex justify-center gap-4 mb-6">
              <div className="text-center"><p className="text-2xl font-bold text-success-600">{answers.filter(a => a).length}</p><p className="text-xs text-slate-500">Correct</p></div>
              <div className="text-center"><p className="text-2xl font-bold text-error-500">{answers.filter(a => !a).length}</p><p className="text-xs text-slate-500">Incorrect</p></div>
            </div>
            <div className="flex justify-center gap-3">
              <button onClick={restart} className="btn-secondary">Try Again</button>
              <Link to="/student/dashboard" className="btn-primary">Back to Dashboard</Link>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
