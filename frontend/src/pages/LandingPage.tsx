import { Link } from 'react-router-dom';
import {
  Sparkles, ArrowRight, Brain, BookOpen, Bot, BarChart3, Network,
  MessageSquare, Zap, Target, TrendingUp, Shield, Eye, Type,
  Volume2, Keyboard, BookA, BrainCircuit,
} from 'lucide-react';
import { SectionHeader } from '@/components/ui/Cards';
import { aiStack } from '@/data/mockData';

export function LandingPage() {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <AITechnologySection />
      <FeaturesSection />
      <AccessibilityHighlight />
      <CTASection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative pt-20 pb-24 px-6">
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-navy-100/60 to-accent-100/40 dark:from-navy-800/30 dark:to-accent-900/20 rounded-full blur-3xl" />
        <div className="absolute top-40 left-10 w-3 h-3 bg-navy-400 rounded-full animate-float opacity-60" />
        <div className="absolute top-60 right-20 w-2 h-2 bg-accent-400 rounded-full animate-float opacity-60" style={{ animationDelay: '1s' }} />
        <div className="absolute top-80 left-1/3 w-2.5 h-2.5 bg-navy-300 rounded-full animate-float opacity-50" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container-max grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-50 dark:bg-navy-800/60 border border-navy-100 dark:border-navy-700 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-accent-500" />
            <span className="text-xs font-medium text-navy-700 dark:text-slate-300">AI-Powered Personalized Learning</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy-950 dark:text-white leading-[1.1] text-balance">
            Learning that adapts to <span className="gradient-text">every mind.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
            EduAdapt AI uses Machine Learning, Deep Learning and Generative AI to understand how every student learns and create a personalized learning experience.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/signup" className="btn-primary text-base px-6 py-3">
              Start Personalized Learning <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/ai-technology" className="btn-secondary text-base px-6 py-3">
              Explore AI Technology
            </Link>
          </div>
          <div className="mt-8 flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-success-500" /> Privacy-first</div>
            <div className="flex items-center gap-1.5"><Eye className="w-4 h-4 text-navy-500" /> Accessibility built-in</div>
            <div className="flex items-center gap-1.5"><Brain className="w-4 h-4 text-accent-500" /> 6 AI technologies</div>
          </div>
        </div>

        <HeroDashboard />
      </div>
    </section>
  );
}

function HeroDashboard() {
  return (
    <div className="relative animate-slide-up" style={{ animationDelay: '0.2s' }}>
      <div className="card p-5 shadow-float">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-navy-600 to-accent-500 flex items-center justify-center"><Brain className="w-4 h-4 text-white" /></div>
            <div>
              <p className="text-sm font-semibold text-navy-950 dark:text-white">Alex's Learning Dashboard</p>
              <p className="text-xs text-slate-500">Updated just now</p>
            </div>
          </div>
          <span className="badge-success"><span className="w-1.5 h-1.5 bg-success-500 rounded-full" /> Active</span>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="rounded-xl bg-navy-50 dark:bg-navy-800 p-3.5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Learning Score</p>
            <p className="text-2xl font-bold text-navy-950 dark:text-white mt-1">82%</p>
            <div className="mt-2 h-1.5 bg-navy-200 dark:bg-navy-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-navy-500 to-accent-500 rounded-full" style={{ width: '82%' }} />
            </div>
          </div>
          <div className="rounded-xl bg-accent-50 dark:bg-accent-900/20 p-3.5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Focus Level</p>
            <p className="text-2xl font-bold text-navy-950 dark:text-white mt-1">High</p>
            <div className="mt-2 flex gap-1">
              {[1,1,1,1,0.4].map((o, i) => <div key={i} className="flex-1 h-1.5 bg-accent-300 rounded-full" style={{ opacity: o }} />)}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-navy-800 p-3.5 mb-3">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-accent-500" />
            <p className="text-xs font-semibold text-navy-950 dark:text-white">AI Recommendation</p>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">Try a visual fractions lesson — it matches your learning style.</p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Recent Activities</p>
          {[
            { icon: BookOpen, text: 'Photosynthesis — Visual Lesson', time: '12 min' },
            { icon: Target, text: 'Algebra Quiz — 88%', time: '8 min' },
            { icon: Bot, text: 'AI Tutor Session', time: '15 min' },
          ].map((a, i) => (
            <div key={i} className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-navy-800">
              <div className="w-7 h-7 rounded-lg bg-navy-50 dark:bg-navy-800 flex items-center justify-center"><a.icon className="w-3.5 h-3.5 text-navy-600 dark:text-accent-400" /></div>
              <p className="text-xs text-navy-800 dark:text-slate-300 flex-1">{a.text}</p>
              <span className="text-xs text-slate-400">{a.time}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute -bottom-4 -left-4 card p-3 shadow-float animate-float" style={{ animationDelay: '1s' }}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-success-100 flex items-center justify-center"><TrendingUp className="w-4 h-4 text-success-600" /></div>
          <div>
            <p className="text-xs font-semibold text-navy-950 dark:text-white">+14% this week</p>
            <p className="text-xs text-slate-500">Weekly progress</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProblemSection() {
  const problems = [
    { icon: BookA, title: 'Dyslexia', desc: 'Difficulty with reading, spelling, decoding and text-heavy learning.' },
    { icon: Brain, title: 'ADHD', desc: 'Difficulty with attention, focus, consistency and long learning sessions.' },
    { icon: BookOpen, title: 'Traditional Learning', desc: 'Same content, same speed and same teaching method for everyone.' },
  ];
  return (
    <section className="section-pad" id="problem">
      <div className="container-max">
        <SectionHeader eyebrow="The Challenge" title="Every learner is different. Education should be too." subtitle="Millions of students learn differently. Traditional classrooms aren't built for that. EduAdapt AI changes this." />
        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((p) => (
            <div key={p.title} className="card-hover p-6">
              <div className="w-12 h-12 rounded-xl bg-error-50 dark:bg-error-900/20 flex items-center justify-center mb-4">
                <p.icon className="w-6 h-6 text-error-500" />
              </div>
              <h3 className="font-semibold text-navy-950 dark:text-white mb-2">{p.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-2xl font-bold text-navy-950 dark:text-white">
            <span className="gradient-text">EduAdapt AI</span> changes this.
          </p>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    { num: '01', title: 'Understand', desc: 'Collect learning behavior and student performance data.', icon: Eye },
    { num: '02', title: 'Analyze', desc: 'ML and DL models identify learning patterns.', icon: BarChart3 },
    { num: '03', title: 'Personalize', desc: 'AI determines suitable learning strategies.', icon: Target },
    { num: '04', title: 'Generate', desc: 'GenAI creates simplified and accessible content.', icon: Sparkles },
    { num: '05', title: 'Adapt', desc: 'The AI tutor continuously improves the experience.', icon: BrainCircuit },
  ];
  return (
    <section className="section-pad bg-white dark:bg-navy-900/50" id="how-it-works">
      <div className="container-max">
        <SectionHeader eyebrow="How It Works" title="A continuous learning loop" subtitle="Five steps that keep adapting to each student, every single day." />
        <div className="relative">
          <div className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-navy-200 via-accent-200 to-navy-200 dark:from-navy-700 dark:via-accent-800 dark:to-navy-700" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((s, i) => (
              <div key={s.num} className="relative animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="card-hover p-6 text-center h-full">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-navy-600 to-accent-500 flex items-center justify-center mx-auto mb-4 shadow-soft">
                    <s.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-xs font-bold text-accent-500 mb-1">STEP {s.num}</p>
                  <h3 className="font-semibold text-navy-950 dark:text-white mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AITechnologySection() {
  return (
    <section className="section-pad" id="ai-tech">
      <div className="container-max">
        <SectionHeader eyebrow="AI Technology" title="A full-stack AI pipeline" subtitle="From raw student data to a continuously adapting AI tutor — six AI technologies working together." />
        <div className="max-w-2xl mx-auto space-y-3">
          {['Student Data', ...aiStack.map((a) => a.name), 'Personalized Learning'].map((name, i, arr) => (
            <div key={name} className="flex items-center justify-center gap-3 animate-slide-up" style={{ animationDelay: `${i * 0.05}s` }}>
              <div className={`flex-1 max-w-md card-hover px-5 py-3.5 flex items-center gap-3 ${i === 0 || i === arr.length - 1 ? 'bg-navy-900 text-white dark:bg-navy-800 border-navy-900' : ''}`}>
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${i === 0 || i === arr.length - 1 ? 'bg-white/10 text-white' : 'bg-navy-50 dark:bg-navy-800 text-navy-600 dark:text-accent-400'}`}>{i + 1}</span>
                <span className={`text-sm font-medium ${i === 0 || i === arr.length - 1 ? 'text-white' : 'text-navy-950 dark:text-white'}`}>{name}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/ai-technology" className="btn-secondary">Explore each layer <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    { icon: Bot, title: 'Agentic AI Tutor', desc: 'A conversational tutor that perceives, reasons, plans, and adapts.' },
    { icon: BarChart3, title: 'ML Intelligence', desc: 'Baseline models for student profiling and pattern prediction.' },
    { icon: Network, title: 'Deep Learning', desc: 'Neural networks for complex, sequential learning behavior.' },
    { icon: MessageSquare, title: 'NLP Understanding', desc: 'Analyzes student responses, observations, and diagnostic text.' },
    { icon: Sparkles, title: 'AI Content Studio', desc: 'Generates simplified lessons, quizzes, flashcards, and more.' },
    { icon: Target, title: 'Adaptive Quizzes', desc: 'Difficulty adjusts based on real-time performance.' },
  ];
  return (
    <section className="section-pad bg-white dark:bg-navy-900/50" id="features">
      <div className="container-max">
        <SectionHeader eyebrow="Features" title="Everything a personalized learning platform needs" subtitle="Built for students, teachers, and parents — with accessibility at its core." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="card-hover p-6 group">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy-50 to-accent-50 dark:from-navy-800 dark:to-accent-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <f.icon className="w-6 h-6 text-navy-600 dark:text-accent-400" />
              </div>
              <h3 className="font-semibold text-navy-950 dark:text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AccessibilityHighlight() {
  const items = [
    { icon: Type, label: 'Adjustable font size' },
    { icon: Eye, label: 'High contrast mode' },
    { icon: Volume2, label: 'Read-aloud controls' },
    { icon: Keyboard, label: 'Keyboard navigation' },
    { icon: Zap, label: 'Reduced motion option' },
    { icon: BookOpen, label: 'Simple language mode' },
  ];
  return (
    <section className="section-pad">
      <div className="container-max">
        <div className="card p-8 md:p-12 bg-gradient-to-br from-navy-900 to-navy-950 text-white border-0">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-sm font-semibold text-accent-400 mb-2 uppercase tracking-wide">Accessibility First</p>
              <h2 className="text-3xl font-bold mb-4">Built for every kind of learner</h2>
              <p className="text-slate-300 leading-relaxed">Accessibility isn't an add-on. It's the foundation. Every feature is designed to be usable by students with dyslexia, ADHD, and other learning differences.</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {items.map((item) => (
                <div key={item.label} className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/5">
                  <item.icon className="w-5 h-5 text-accent-400 flex-shrink-0" />
                  <span className="text-sm text-slate-200">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="section-pad">
      <div className="container-max">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-950 dark:text-white mb-4">Ready to see learning adapt?</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">Start the demo flow — from landing page to personalized learning in minutes.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/signup" className="btn-primary text-base px-6 py-3">Get Started <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/signin" className="btn-secondary text-base px-6 py-3">Sign In</Link>
          </div>
          <p className="mt-6 text-xs text-slate-400 max-w-md mx-auto">
            EduAdapt AI provides educational support and personalized learning recommendations. It is not a medical diagnostic system.
          </p>
        </div>
      </div>
    </section>
  );
}
