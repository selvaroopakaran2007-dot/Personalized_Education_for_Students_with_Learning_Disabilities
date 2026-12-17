import { Users, Bot, Server, Shield, Activity, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { PageHeader, StatCard } from '@/components/ui/Cards';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const systemMetrics = [
  { time: '00:00', requests: 1200, latency: 45 },
  { time: '04:00', requests: 800, latency: 38 },
  { time: '08:00', requests: 2400, latency: 62 },
  { time: '12:00', requests: 3800, latency: 78 },
  { time: '16:00', requests: 3200, latency: 71 },
  { time: '20:00', requests: 1800, latency: 52 },
];

const securityLogs = [
  { id: 1, event: 'Successful login', user: 'admin@eduadapt.ai', level: 'info', time: '2 min ago' },
  { id: 2, event: 'Rate limit triggered', user: 'api-client-002', level: 'warning', time: '15 min ago' },
  { id: 3, event: 'Failed login attempt', user: 'unknown@external', level: 'error', time: '32 min ago' },
  { id: 4, event: 'Model deployed: LSTM v2.1', user: 'system', level: 'info', time: '1h ago' },
  { id: 5, event: 'API key rotated', user: 'admin@eduadapt.ai', level: 'info', time: '2h ago' },
];

export function AdminDashboard() {
  return (
    <DashboardLayout role="admin">
      <PageHeader title="Admin Overview" subtitle="System health, user management, and AI model monitoring." />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Users} label="Total Users" value="1,248" change="+24" color="navy" />
        <StatCard icon={Bot} label="Active AI Models" value="11" color="accent" />
        <StatCard icon={Server} label="API Uptime" value="99.9%" color="success" />
        <StatCard icon={Activity} label="Requests Today" value="13.2K" color="warning" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-6">
          <h3 className="font-semibold text-navy-950 dark:text-white mb-1">API Requests</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Requests per 4-hour window</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={systemMetrics}>
              <defs><linearGradient id="reqGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} /><stop offset="100%" stopColor="#6366f1" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
              <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="requests" stroke="#6366f1" strokeWidth={2} fill="url(#reqGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-navy-950 dark:text-white mb-1">API Latency</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Average response time (ms)</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={systemMetrics}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" vertical={false} />
              <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
              <Line type="monotone" dataKey="latency" stroke="#a78bfa" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-navy-600 dark:text-accent-400" />
            <h3 className="font-semibold text-navy-950 dark:text-white">Security Logs</h3>
          </div>
          <div className="space-y-2">
            {securityLogs.map((log) => (
              <div key={log.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-navy-800">
                {log.level === 'info' ? <CheckCircle2 className="w-4 h-4 text-success-500" /> : <AlertTriangle className="w-4 h-4 text-warning-500" />}
                <div className="flex-1">
                  <p className="text-sm text-navy-950 dark:text-white">{log.event}</p>
                  <p className="text-xs text-slate-500">{log.user}</p>
                </div>
                <span className="text-xs text-slate-400">{log.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Bot className="w-5 h-5 text-navy-600 dark:text-accent-400" />
            <h3 className="font-semibold text-navy-950 dark:text-white">AI Model Status</h3>
          </div>
          <div className="space-y-2">
            {[
              { name: 'Gradient Boosting (ML)', status: 'Active', accuracy: '88%' },
              { name: 'LSTM (DL)', status: 'Active', accuracy: '91%' },
              { name: 'Transformer (DL)', status: 'Active', accuracy: '93%' },
              { name: 'NLP Pipeline', status: 'Active', accuracy: '87%' },
              { name: 'SLM (EduAdapt)', status: 'Active', accuracy: '89%' },
              { name: 'Agentic AI Tutor', status: 'Active', accuracy: '92%' },
            ].map((m) => (
              <div key={m.name} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-navy-800">
                <div>
                  <p className="text-sm font-medium text-navy-950 dark:text-white">{m.name}</p>
                  <p className="text-xs text-slate-500">Accuracy: {m.accuracy}</p>
                </div>
                <span className="badge-success"><span className="w-1.5 h-1.5 bg-success-500 rounded-full" /> {m.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
