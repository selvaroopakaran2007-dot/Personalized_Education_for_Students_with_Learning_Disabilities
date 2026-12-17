import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bot,
  BookOpen,
  Brain,
  Clock3,
  Database,
  GraduationCap,
  Layers3,
  LayoutDashboard,
  MessageSquareText,
  Network,
  Settings,
  Sparkles,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const navItems: Array<{ label: string; path: string; icon: LucideIcon }> = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Students", path: "/students", icon: Users },
  { label: "Teachers", path: "/teachers", icon: GraduationCap },
  { label: "ML Dashboard", path: "/ml-dashboard", icon: Brain },
  { label: "DL Dashboard", path: "/dl-dashboard", icon: Network },
  { label: "Machine Learning", path: "/machine-learning", icon: Brain },
  { label: "Deep Learning", path: "/deep-learning", icon: Network },
  { label: "Dataset", path: "/dataset", icon: Database },
  { label: "Predictions", path: "/predictions", icon: BarChart3 },
  { label: "Reports", path: "/reports", icon: Activity },
  { label: "Settings", path: "/settings", icon: Settings },
];

const overviewCards = [
  {
    label: "Total Students",
    value: "1,248",
    change: "+12%",
    icon: Users,
    tone: "from-navy-600 to-blue-500",
  },
  {
    label: "Total Teachers",
    value: "96",
    change: "+8%",
    icon: GraduationCap,
    tone: "from-accent-500 to-cyan-500",
  },
  {
    label: "ML Status",
    value: "Online",
    change: "92% Accuracy",
    icon: Brain,
    tone: "from-emerald-500 to-green-500",
  },
  {
    label: "DL Status",
    value: "Ready",
    change: "94% Accuracy",
    icon: Network,
    tone: "from-violet-500 to-fuchsia-500",
  },
];

const trendData = [
  { month: "Jan", students: 68, accuracy: 81 },
  { month: "Feb", students: 74, accuracy: 84 },
  { month: "Mar", students: 82, accuracy: 87 },
  { month: "Apr", students: 91, accuracy: 89 },
  { month: "May", students: 105, accuracy: 92 },
  { month: "Jun", students: 118, accuracy: 94 },
];

const predictions = [
  { id: "P-102", student: "Ava", outcome: "Needs Support", confidence: "91%" },
  { id: "P-103", student: "Noah", outcome: "On Track", confidence: "88%" },
  { id: "P-104", student: "Mia", outcome: "Needs Support", confidence: "86%" },
];

const recentActivity = [
  {
    title: "New ML training run completed",
    time: "8 min ago",
    detail: "Gradient Boosting improved to 92.4% accuracy.",
  },
  {
    title: "Student profile updated",
    time: "25 min ago",
    detail: "Alex Johnson received a new visual recommendation.",
  },
  {
    title: "DL model checkpoint saved",
    time: "1 hour ago",
    detail: "LSTM validation accuracy reached 94.1%.",
  },
];

const quickActions = [
  { label: "Open ML Dashboard", path: "/ml-dashboard", icon: Brain },
  { label: "Open DL Dashboard", path: "/dl-dashboard", icon: Network },
  { label: "Open ML Lab", path: "/machine-learning", icon: Brain },
  { label: "View Dataset", path: "/dataset", icon: Database },
  { label: "See Reports", path: "/reports", icon: Activity },
  { label: "Open Settings", path: "/settings", icon: Settings },
];

export function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-navy-950 dark:text-slate-100">
      <aside className="fixed left-0 top-0 bottom-0 hidden w-72 flex-col border-r border-slate-200 bg-white/90 p-6 backdrop-blur dark:border-navy-800 dark:bg-navy-900/90 lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-700 to-accent-500 text-white shadow-soft">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-semibold">EduAdapt AI</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Personalized Learning
            </p>
          </div>
        </div>

        <nav className="mt-8 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-navy-800"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-navy-800 dark:bg-navy-800/60">
          <p className="text-sm font-semibold">AI Recommendation Summary</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Visual and step-by-step content is performing best for the current
            student cohort.
          </p>
        </div>
      </aside>

      <div className="ml-0 lg:ml-72">
        <header className="border-b border-slate-200 bg-white/80 px-6 py-4 backdrop-blur dark:border-navy-800 dark:bg-navy-900/80">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-accent-600">
                Project Overview
              </p>
              <h1 className="text-2xl font-semibold text-navy-950 dark:text-white">
                EduAdapt AI Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 dark:border-navy-700 dark:text-slate-300">
                New Report
              </button>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-navy-700 dark:bg-navy-800">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-navy-700 to-accent-500 font-semibold text-white">
                  AJ
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy-950 dark:text-white">
                    Alex Johnson
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Administrator
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="space-y-6 p-6 lg:p-8">
          <section className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
            <div className="rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-accent-600 p-6 text-white shadow-soft">
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-300">
                Live Project Status
              </p>
              <h2 className="mt-3 text-2xl font-semibold">
                Your AI-powered educational platform is ready for demo and
                presentation.
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-200">
                The dashboard is connected to ML, DL, dataset, and reporting
                modules for a complete student-support experience.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/machine-learning"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-navy-900"
                >
                  Open ML Lab <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/deep-learning"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-4 py-2 text-sm font-semibold text-white"
                >
                  Open DL Lab <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-navy-800 dark:bg-navy-900">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-navy-950 dark:text-white">
                    Profile Section
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Student support summary
                  </p>
                </div>
                <div className="rounded-full bg-accent-50 p-2 text-accent-600 dark:bg-accent-500/10">
                  <MessageSquareText className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 dark:bg-navy-800">
                  <span>Learning Style</span>
                  <span className="font-semibold">Visual + Step-by-Step</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 dark:bg-navy-800">
                  <span>Preferred Session</span>
                  <span className="font-semibold">20 mins</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 dark:bg-navy-800">
                  <span>Support Area</span>
                  <span className="font-semibold">Attention & Reading</span>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {overviewCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-navy-800 dark:bg-navy-900"
                >
                  <div
                    className={`inline-flex rounded-2xl bg-gradient-to-br ${card.tone} p-2 text-white`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                    {card.label}
                  </p>
                  <div className="mt-1 flex items-end justify-between">
                    <p className="text-2xl font-semibold text-navy-950 dark:text-white">
                      {card.value}
                    </p>
                    <span className="text-sm font-medium text-emerald-600">
                      {card.change}
                    </span>
                  </div>
                </div>
              );
            })}
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-navy-800 dark:bg-navy-900">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-navy-950 dark:text-white">
                    Model Accuracy Trend
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    ML and DL performance throughout the year
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-600 dark:bg-emerald-500/10">
                  Stable +12%
                </span>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient
                        id="accuracyGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#3b82f6"
                          stopOpacity={0.4}
                        />
                        <stop
                          offset="100%"
                          stopColor="#3b82f6"
                          stopOpacity={0.02}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#cbd5e1"
                      vertical={false}
                    />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="accuracy"
                      stroke="#3b82f6"
                      fill="url(#accuracyGradient)"
                    />
                    <Line
                      type="monotone"
                      dataKey="students"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-navy-800 dark:bg-navy-900">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-navy-950 dark:text-white">
                    Latest Predictions
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Current student outcomes
                  </p>
                </div>
                <Link
                  to="/predictions"
                  className="text-sm font-medium text-accent-600"
                >
                  View all
                </Link>
              </div>
              <div className="space-y-3">
                {predictions.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 dark:border-navy-800 dark:bg-navy-800/70"
                  >
                    <div>
                      <p className="text-sm font-semibold text-navy-950 dark:text-white">
                        {item.student}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.id}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-navy-950 dark:text-white">
                        {item.outcome}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.confidence}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-navy-800 dark:bg-navy-900">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-navy-950 dark:text-white">
                    Quick Actions
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Jump to the most useful modules
                  </p>
                </div>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {quickActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <Link
                      key={action.path}
                      to={action.path}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-accent-400 hover:bg-accent-50 dark:border-navy-800 dark:bg-navy-800/70"
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-white p-2 text-accent-600 shadow-sm dark:bg-navy-900">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-semibold text-navy-950 dark:text-white">
                          {action.label}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-navy-800 dark:bg-navy-900">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-navy-950 dark:text-white">
                    Recent Activity
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Latest system updates
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                {recentActivity.map((item, index) => (
                  <div
                    key={item.title}
                    className="flex gap-3 rounded-2xl bg-slate-50 p-3 dark:bg-navy-800/70"
                  >
                    <div
                      className="mt-1 h-2.5 w-2.5 rounded-full bg-accent-500"
                      style={{ opacity: 0.7 + index * 0.1 }}
                    />
                    <div>
                      <p className="text-sm font-semibold text-navy-950 dark:text-white">
                        {item.title}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {item.detail}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <Clock3 className="h-3.5 w-3.5" /> {item.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
