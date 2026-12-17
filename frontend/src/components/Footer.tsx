import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 mt-20">
      <div className="container-max px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="bg-white/5 w-fit rounded-xl p-1 mb-4"><Logo /></div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Learning that adapts to every mind. An AI-powered personalized education platform for students with learning disabilities.
            </p>
            <div className="flex gap-3 mt-5">
              {[Twitter, Linkedin, Github, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors" aria-label="Social link">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Product</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/ai-technology" className="hover:text-white transition-colors">AI Technology</Link></li>
              <li><Link to="/student/dashboard" className="hover:text-white transition-colors">Student Dashboard</Link></li>
              <li><Link to="/teacher/dashboard" className="hover:text-white transition-colors">Teacher Portal</Link></li>
              <li><Link to="/parent/dashboard" className="hover:text-white transition-colors">Parent Portal</Link></li>
              <li><Link to="/architecture" className="hover:text-white transition-colors">System Architecture</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/#features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link to="/settings" className="hover:text-white transition-colors">Privacy & Safety</Link></li>
              <li><Link to="/settings" className="hover:text-white transition-colors">Accessibility</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">© 2024 EduAdapt AI. Educational support tool — not a medical diagnostic system.</p>
          <p className="text-xs text-slate-500">Built with accessibility-first design.</p>
        </div>
      </div>
    </footer>
  );
}
