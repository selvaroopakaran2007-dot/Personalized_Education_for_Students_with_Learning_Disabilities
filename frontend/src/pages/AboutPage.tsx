import { Target, Sparkles, Heart, ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/Cards';
import { Link } from 'react-router-dom';
import { aiStack } from '@/data/mockData';
import { BarChart3, Network, MessageSquare, Zap, Bot, type LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = { BarChart3, Network, MessageSquare, Zap, Sparkles, Bot };

export function AboutPage() {
  return (
    <div className="pt-20">
      <section className="section-pad">
        <div className="container-max">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-semibold text-navy-600 dark:text-accent-400 mb-2 uppercase tracking-wide">Our Mission</p>
            <h1 className="text-4xl md:text-5xl font-bold text-navy-950 dark:text-white mb-6 text-balance">To make education adaptive, inclusive and accessible for every learner.</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">EduAdapt AI combines six AI technologies to build a learning experience that adapts to each student's unique needs — especially those with learning disabilities like dyslexia and ADHD.</p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white dark:bg-navy-900/50">
        <div className="container-max">
          <SectionHeader eyebrow="Our Approach" title="Problem → Technology → Impact" />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Target, title: 'The Problem', desc: 'Traditional education uses one-size-fits-all methods. Students with learning disabilities are left behind — not because they can\'t learn, but because the system doesn\'t adapt to them.' },
              { icon: Sparkles, title: 'The Technology', desc: 'Six AI technologies — ML, DL, NLP, SLM, GenAI, and Agentic AI — work together to understand each student and generate personalized content in real time.' },
              { icon: Heart, title: 'The Impact', desc: 'Students learn at their own pace, in their own style. Teachers get actionable insights. Parents stay informed. Learning becomes inclusive.' },
            ].map((item) => (
              <div key={item.title} className="card-hover p-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy-50 to-accent-50 dark:from-navy-800 dark:to-accent-900/30 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-navy-600 dark:text-accent-400" />
                </div>
                <h3 className="font-semibold text-navy-950 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-max">
          <SectionHeader eyebrow="Technology Stack" title="Six AI technologies, one platform" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiStack.map((tech) => {
              const Icon = iconMap[tech.icon] || Sparkles;
              return (
                <div key={tech.id} className="card-hover p-6">
                  <div className="w-12 h-12 rounded-xl bg-navy-50 dark:bg-navy-800 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-navy-600 dark:text-accent-400" />
                  </div>
                  <h3 className="font-semibold text-navy-950 dark:text-white mb-2">{tech.name}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{tech.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-max">
          <div className="card p-8 md:p-12 bg-gradient-to-br from-navy-900 to-navy-950 text-white text-center border-0">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Want to see it in action?</h2>
            <p className="text-slate-300 mb-6 max-w-lg mx-auto">Explore the full demo flow — from student login to AI-adapted learning.</p>
            <Link to="/signup" className="btn bg-white text-navy-900 hover:bg-slate-100 px-6 py-3 text-base">Get Started <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
