import { useState } from 'react';
import { Mail, MapPin, Phone, Send, MessageSquare, Clock } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { showToast('Please fill in all fields', 'error'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setForm({ name: '', email: '', message: '' });
      showToast('Message sent! We\'ll get back to you soon.', 'success');
    }, 1000);
  };

  return (
    <div className="pt-20">
      <section className="section-pad">
        <div className="container-max">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-navy-600 dark:text-accent-400 mb-2 uppercase tracking-wide">Contact Us</p>
            <h1 className="text-4xl md:text-5xl font-bold text-navy-950 dark:text-white mb-4 text-balance">Get in touch with EduAdapt AI</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">Have questions about the platform, partnerships, or demos? We'd love to hear from you.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="card p-6 md:p-8 space-y-5">
                <div>
                  <label className="label">Name</label>
                  <input className="input" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <label className="label">Email</label>
                  <input type="email" className="input" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div>
                  <label className="label">Message</label>
                  <textarea className="input min-h-[140px] resize-y" placeholder="Tell us how we can help..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full py-3">
                  {loading ? 'Sending...' : 'Send Message'} {!loading && <Send className="w-4 h-4" />}
                </button>
              </form>
            </div>

            <div className="space-y-4">
              {[
                { icon: Mail, title: 'Email', value: 'hello@eduadapt.ai' },
                { icon: Phone, title: 'Phone', value: '+1 (555) 010-2024' },
                { icon: MapPin, title: 'Location', value: 'Remote / Global' },
                { icon: Clock, title: 'Response Time', value: 'Within 24 hours' },
              ].map((item) => (
                <div key={item.title} className="card-hover p-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-navy-50 dark:bg-navy-800 flex items-center justify-center"><item.icon className="w-5 h-5 text-navy-600 dark:text-accent-400" /></div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{item.title}</p>
                      <p className="text-sm font-medium text-navy-950 dark:text-white">{item.value}</p>
                    </div>
                  </div>
                </div>
              ))}
              <div className="card p-5 bg-navy-900 text-white border-0">
                <MessageSquare className="w-6 h-6 text-accent-400 mb-2" />
                <p className="text-sm font-medium">Need instant help?</p>
                <p className="text-xs text-slate-300 mt-1">Use the AI assistant in the bottom right corner.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
