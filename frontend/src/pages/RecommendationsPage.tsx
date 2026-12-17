import { Link } from 'react-router-dom';
import { Sparkles, Clock, ArrowRight } from 'lucide-react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { PageHeader } from '@/components/ui/Cards';
import { recommendations } from '@/data/mockData';

export function RecommendationsPage() {
  return (
    <DashboardLayout role="student">
      <PageHeader title="Recommended for You" subtitle="Personalized by AI based on your learning profile, performance, and preferences." >
        <div className="flex gap-2">
          {['All', 'Mathematics', 'Science', 'English'].map((f, i) => (
            <button key={f} className={`text-xs px-3 py-1.5 rounded-lg font-medium ${i === 0 ? 'bg-navy-900 text-white' : 'bg-slate-100 dark:bg-navy-800 text-navy-700 dark:text-slate-300'}`}>{f}</button>
          ))}
        </div>
      </PageHeader>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {recommendations.map((rec) => (
          <div key={rec.id} className="card-hover p-5 flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <span className="badge-accent">{rec.difficulty}</span>
              <span className="text-xs text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {rec.estimatedTime}m</span>
              <span className="badge-navy">{rec.learningStyle}</span>
            </div>
            <h3 className="font-semibold text-navy-950 dark:text-white mb-1">{rec.title}</h3>
            <p className="text-xs text-slate-500 mb-1">{rec.subject}</p>
            <div className="flex items-start gap-1.5 mt-2 flex-1">
              <Sparkles className="w-3.5 h-3.5 text-accent-500 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-slate-600 dark:text-slate-400">{rec.reason}</p>
            </div>
            <Link to="/student/learning" className="btn-primary text-xs py-2 mt-4">Start Lesson <ArrowRight className="w-3 h-3" /></Link>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
