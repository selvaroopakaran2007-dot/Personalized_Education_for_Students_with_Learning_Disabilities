import {
  Box,
  Chip,
  LinearProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import {
  Database,
  Table2,
  Info,
  SlidersHorizontal,
  Cpu,
  ListChecks,
  Layers3,
  Grid3X3,
  BarChart3,
  Gauge,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AIDashboardLayout } from "./AIDashboardLayout";
import {
  mlDatasetInfo,
  mlPreviewRows,
  mlFeatures,
  mlPreprocessing,
  mlModelInfo,
  mlPredictions,
  mlFeatureImportance,
  mlConfusionMatrix,
  mlAccuracyChart,
  mlPerformanceCards,
} from "@/data/aiDashboards";

const muiTheme = createTheme({
  typography: { fontFamily: "'Inter', system-ui, sans-serif" },
  palette: {
    mode: "light",
    primary: { main: "#6366f1" },
  },
  components: {
    MuiPaper: {
      styleOverrides: { root: { backgroundImage: "none" } },
    },
    MuiTableCell: {
      styleOverrides: {
        head: { fontWeight: 700, color: "#64748b" },
      },
    },
  },
});

const darkMuiTheme = createTheme({
  typography: { fontFamily: "'Inter', system-ui, sans-serif" },
  palette: {
    mode: "dark",
    primary: { main: "#a78bfa" },
    background: { paper: "#1e293b", default: "#0f172a" },
  },
  components: {
    MuiTableCell: {
      styleOverrides: { head: { fontWeight: 700, color: "#94a3b8" } },
    },
  },
});

function DashboardCard({
  icon: Icon,
  title,
  badge,
  children,
  className = "",
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  badge?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Paper className={`card-hover p-5 ${className}`} elevation={0}>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-50 dark:bg-navy-800">
            <Icon className="h-4.5 w-4.5 text-navy-600 dark:text-accent-400" />
          </div>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 700 }}
            color="text.primary"
          >
            {title}
          </Typography>
        </div>
        {badge && (
          <Chip
            label={badge}
            size="small"
            sx={{
              fontWeight: 600,
              bgcolor: (t) =>
                t.palette.mode === "dark"
                  ? "rgba(167,139,250,0.15)"
                  : "#ede9fe",
              color: (t) => (t.palette.mode === "dark" ? "#c4b5fd" : "#6d28d9"),
            }}
          />
        )}
      </div>
      {children}
    </Paper>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 py-2 last:border-0 dark:border-navy-800">
      <span className="text-sm text-slate-500 dark:text-slate-400">
        {label}
      </span>
      <span className="text-sm font-medium text-navy-950 dark:text-white">
        {value}
      </span>
    </div>
  );
}

const riskColor: Record<string, string> = {
  Low: "badge-success",
  Medium: "badge-warning",
  High: "badge-error",
};

const chartTooltipStyle = {
  borderRadius: "12px",
  fontSize: "12px",
  border: "1px solid #e2e8f0",
};

export function MLDashboard() {
  const isDark =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");

  const cm = mlConfusionMatrix;
  const cmTotal =
    cm.truePositive + cm.falsePositive + cm.falseNegative + cm.trueNegative;
  const cmAccuracy = (
    ((cm.truePositive + cm.trueNegative) / cmTotal) *
    100
  ).toFixed(1);
  const cmPrecision = (
    cm.truePositive /
    (cm.truePositive + cm.falsePositive)
  ).toFixed(2);
  const cmRecall = (
    cm.truePositive /
    (cm.truePositive + cm.falseNegative)
  ).toFixed(2);

  const pieData = [
    {
      name: "Correct Predictions",
      value: cm.truePositive + cm.trueNegative,
      color: "#16a34a",
    },
    {
      name: "Incorrect Predictions",
      value: cm.falsePositive + cm.falseNegative,
      color: "#ef4444",
    },
  ];

  return (
    <AIDashboardLayout
      title="Machine Learning Dashboard"
      subtitle="Traditional ML pipeline for student learning-outcome prediction and risk assessment."
    >
      <ThemeProvider theme={isDark ? darkMuiTheme : muiTheme}>
        <div className="space-y-6">
          {/* Performance metric cards */}
          <section className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
            {mlPerformanceCards.map((card) => (
              <div key={card.label} className="card-hover p-4">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {card.label}
                </p>
                <p
                  className="mt-2 text-2xl font-bold"
                  style={{ color: card.color }}
                >
                  {card.value}
                </p>
                <div className="mt-3">
                  <LinearProgress
                    variant="determinate"
                    value={
                      typeof card.value === "string" && card.value.endsWith("%")
                        ? parseFloat(card.value)
                        : parseFloat(String(card.value)) > 1
                          ? 90
                          : parseFloat(String(card.value)) * 100
                    }
                    sx={{
                      height: 6,
                      borderRadius: 3,
                      bgcolor: (t) =>
                        t.palette.mode === "dark"
                          ? "rgba(148,163,184,0.15)"
                          : "#e2e8f0",
                      "& .MuiLinearProgress-bar": {
                        backgroundColor: card.color,
                        borderRadius: 3,
                      },
                    }}
                  />
                </div>
              </div>
            ))}
          </section>

          {/* Dataset Information + Data Preprocessing */}
          <section className="grid gap-6 lg:grid-cols-3">
            <DashboardCard
              icon={Database}
              title="Dataset Information"
              badge="CSV"
            >
              <div>
                {mlDatasetInfo.map((item) => (
                  <InfoRow
                    key={item.label}
                    label={item.label}
                    value={item.value}
                  />
                ))}
              </div>
            </DashboardCard>

            <DashboardCard
              icon={SlidersHorizontal}
              title="Data Preprocessing"
              badge="Pipeline"
              className="lg:col-span-1"
            >
              <div className="space-y-3">
                {mlPreprocessing.map((step, i) => (
                  <div
                    key={step.step}
                    className="rounded-xl bg-slate-50 p-3 dark:bg-navy-800"
                  >
                    <p className="flex items-center gap-2 text-sm font-semibold text-navy-950 dark:text-white">
                      <span className="flex h-5 w-5 items-center justify-center rounded-md bg-navy-600 text-[10px] font-bold text-white">
                        {i + 1}
                      </span>
                      {step.step}
                    </p>
                    <p className="mt-1 pl-7 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </DashboardCard>

            <DashboardCard
              icon={Cpu}
              title="Model Information"
              badge="Best Model"
            >
              <div>
                {mlModelInfo.map((item) => (
                  <InfoRow
                    key={item.label}
                    label={item.label}
                    value={item.value}
                  />
                ))}
              </div>
            </DashboardCard>
          </section>

          {/* Dataset preview */}
          <section>
            <DashboardCard
              icon={Table2}
              title="Dataset Preview"
              badge="First 10 rows"
            >
              <TableContainer
                component={Paper}
                elevation={0}
                sx={{
                  borderRadius: 2,
                  border: (t) =>
                    `1px solid ${t.palette.mode === "dark" ? "#334155" : "#e2e8f0"}`,
                }}
              >
                <Table size="small" stickyHeader>
                  <TableHead>
                    <TableRow>
                      {[
                        "Student ID",
                        "Focus (min)",
                        "Response (s)",
                        "Quiz (%)",
                        "Sessions",
                        "Error Rate",
                        "Content Pref",
                        "Engagement",
                        "Target",
                      ].map((h) => (
                        <TableCell key={h} sx={{ fontSize: 12 }}>
                          {h}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {mlPreviewRows.map((row) => (
                      <TableRow key={row.studentId} hover>
                        <TableCell sx={{ fontSize: 12, fontWeight: 600 }}>
                          {row.studentId}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: 12 }}>
                          {row.focusDuration}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: 12 }}>
                          {row.responseTime}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: 12 }}>
                          {row.quizAccuracy}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: 12 }}>
                          {row.sessionFrequency}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: 12 }}>
                          {row.errorRate}
                        </TableCell>
                        <TableCell sx={{ fontSize: 12 }}>
                          {row.contentPreference}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: 12 }}>
                          {row.engagementScore}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={row.target}
                            size="small"
                            sx={{
                              fontSize: 11,
                              fontWeight: 600,
                              bgcolor:
                                row.target === "On Track"
                                  ? "rgba(22,163,74,0.12)"
                                  : "rgba(239,68,68,0.12)",
                              color:
                                row.target === "On Track"
                                  ? "#16a34a"
                                  : "#ef4444",
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </DashboardCard>
          </section>

          {/* Feature information + prediction table */}
          <section className="grid gap-6 xl:grid-cols-2">
            <DashboardCard
              icon={Info}
              title="Feature Information"
              badge="12 features"
            >
              <div className="max-h-[420px] overflow-auto scrollbar-thin">
                <TableContainer
                  component={Paper}
                  elevation={0}
                  sx={{
                    borderRadius: 2,
                    border: (t) =>
                      `1px solid ${t.palette.mode === "dark" ? "#334155" : "#e2e8f0"}`,
                  }}
                >
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontSize: 12 }}>
                          Feature Name
                        </TableCell>
                        <TableCell sx={{ fontSize: 12 }}>Data Type</TableCell>
                        <TableCell sx={{ fontSize: 12 }}>Description</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {mlFeatures.map((f) => (
                        <TableRow key={f.name} hover>
                          <TableCell sx={{ fontSize: 12, fontWeight: 600 }}>
                            {f.name}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={f.type}
                              size="small"
                              sx={{
                                fontSize: 10,
                                bgcolor: (t) =>
                                  t.palette.mode === "dark"
                                    ? "rgba(167,139,250,0.15)"
                                    : "#ede9fe",
                                color: (t) =>
                                  t.palette.mode === "dark"
                                    ? "#c4b5fd"
                                    : "#6d28d9",
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ fontSize: 12 }}>
                            {f.description}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </div>
            </DashboardCard>

            <DashboardCard
              icon={ListChecks}
              title="Prediction Results"
              badge="8 students"
            >
              <div className="max-h-[420px] overflow-auto scrollbar-thin">
                <TableContainer
                  component={Paper}
                  elevation={0}
                  sx={{
                    borderRadius: 2,
                    border: (t) =>
                      `1px solid ${t.palette.mode === "dark" ? "#334155" : "#e2e8f0"}`,
                  }}
                >
                  <Table size="small" stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontSize: 12 }}>Student</TableCell>
                        <TableCell sx={{ fontSize: 12 }}>Prediction</TableCell>
                        <TableCell sx={{ fontSize: 12 }}>Conf.</TableCell>
                        <TableCell sx={{ fontSize: 12 }}>Risk</TableCell>
                        <TableCell sx={{ fontSize: 12 }}>
                          Recommendation
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {mlPredictions.map((p) => (
                        <TableRow key={p.studentId} hover>
                          <TableCell sx={{ fontSize: 12, fontWeight: 600 }}>
                            {p.studentId}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={p.prediction}
                              size="small"
                              sx={{
                                fontSize: 11,
                                fontWeight: 600,
                                bgcolor:
                                  p.prediction === "On Track"
                                    ? "rgba(22,163,74,0.12)"
                                    : "rgba(239,68,68,0.12)",
                                color:
                                  p.prediction === "On Track"
                                    ? "#16a34a"
                                    : "#ef4444",
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ fontSize: 12 }}>
                            {(p.confidence * 100).toFixed(0)}%
                          </TableCell>
                          <TableCell>
                            <span className={`badge ${riskColor[p.riskLevel]}`}>
                              {p.riskLevel}
                            </span>
                          </TableCell>
                          <TableCell sx={{ fontSize: 12, maxWidth: 220 }}>
                            {p.recommendation}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </div>
            </DashboardCard>
          </section>

          {/* Charts: Feature importance, accuracy, confusion matrix */}
          <section className="grid gap-6 xl:grid-cols-3">
            <DashboardCard
              icon={Layers3}
              title="Feature Importance"
              badge="Top features"
            >
              <ResponsiveContainer width="100%" height={280}>
                <BarChart
                  data={mlFeatureImportance}
                  layout="vertical"
                  margin={{ left: 40, right: 20 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    horizontal={false}
                    stroke="#e2e8f0"
                    className="dark:opacity-20"
                  />
                  <XAxis
                    type="number"
                    domain={[0, 0.3]}
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
                  />
                  <YAxis
                    type="category"
                    dataKey="feature"
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                    width={110}
                  />
                  <Tooltip
                    contentStyle={chartTooltipStyle}
                    formatter={(v) => `${(Number(v ?? 0) * 100).toFixed(1)}%`}
                  />
                  <Bar dataKey="importance" radius={[0, 6, 6, 0]}>
                    {mlFeatureImportance.map((_, i) => (
                      <Cell
                        key={i}
                        fill={
                          [
                            "#6366f1",
                            "#7c3aed",
                            "#8b5cf6",
                            "#a78bfa",
                            "#c4b5fd",
                            "#ddd6fe",
                            "#ede9fe",
                          ][i]
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </DashboardCard>

            <DashboardCard
              icon={BarChart3}
              title="Accuracy Chart"
              badge="Train vs Test"
            >
              <ResponsiveContainer width="100%" height={280}>
                <LineChart
                  data={mlAccuracyChart}
                  margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e2e8f0"
                    className="dark:opacity-20"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="metric"
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[80, 100]}
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip
                    contentStyle={chartTooltipStyle}
                    formatter={(v) => `${Number(v)}%`}
                  />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line
                    type="monotone"
                    dataKey="train"
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                    name="Training"
                  />
                  <Line
                    type="monotone"
                    dataKey="test"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                    name="Testing"
                  />
                </LineChart>
              </ResponsiveContainer>
            </DashboardCard>

            <DashboardCard
              icon={Grid3X3}
              title="Confusion Matrix"
              badge={`${cmAccuracy}% acc`}
            >
              <ResponsiveContainer width="100%" height={150}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={2}
                  >
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={chartTooltipStyle}
                    formatter={(v) => Number(v).toLocaleString()}
                  />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-success-50 p-3 text-center dark:bg-success-900/20">
                  <p className="text-xl font-bold text-success-600">
                    {cm.truePositive}
                  </p>
                  <p className="text-[10px] text-slate-500">True Positives</p>
                </div>
                <div className="rounded-xl bg-error-50 p-3 text-center dark:bg-error-900/20">
                  <p className="text-xl font-bold text-error-500">
                    {cm.falsePositive}
                  </p>
                  <p className="text-[10px] text-slate-500">False Positives</p>
                </div>
                <div className="rounded-xl bg-error-50 p-3 text-center dark:bg-error-900/20">
                  <p className="text-xl font-bold text-error-500">
                    {cm.falseNegative}
                  </p>
                  <p className="text-[10px] text-slate-500">False Negatives</p>
                </div>
                <div className="rounded-xl bg-success-50 p-3 text-center dark:bg-success-900/20">
                  <p className="text-xl font-bold text-success-600">
                    {cm.trueNegative}
                  </p>
                  <p className="text-[10px] text-slate-500">True Negatives</p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-sm font-bold text-navy-950 dark:text-white">
                    {cmPrecision}
                  </p>
                  <p className="text-[10px] text-slate-400">Precision</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-navy-950 dark:text-white">
                    {cmRecall}
                  </p>
                  <p className="text-[10px] text-slate-400">Recall</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-navy-950 dark:text-white">
                    {(
                      (2 *
                        (cm.truePositive /
                          (cm.truePositive + cm.falsePositive)) *
                        (cm.truePositive /
                          (cm.truePositive + cm.falseNegative))) /
                      (cm.truePositive / (cm.truePositive + cm.falsePositive) +
                        cm.truePositive / (cm.truePositive + cm.falseNegative))
                    ).toFixed(2)}
                  </p>
                  <p className="text-[10px] text-slate-400">F1 Score</p>
                </div>
              </div>
            </DashboardCard>
          </section>

          {/* Confidence distribution */}
          <section>
            <DashboardCard
              icon={Gauge}
              title="Prediction Confidence Distribution"
              badge="All students"
            >
              <ResponsiveContainer width="100%" height={260}>
                <BarChart
                  data={mlPredictions}
                  margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e2e8f0"
                    className="dark:opacity-20"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="studentId"
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip
                    contentStyle={chartTooltipStyle}
                    formatter={(v) => `${Number(v).toFixed(0)}%`}
                  />
                  <Bar
                    dataKey={(row) => row.confidence * 100}
                    fill="#6366f1"
                    radius={[6, 6, 0, 0]}
                    name="Confidence (%)"
                  />
                </BarChart>
              </ResponsiveContainer>
            </DashboardCard>
          </section>

          <Box sx={{ pb: 4 }} />
        </div>
      </ThemeProvider>
    </AIDashboardLayout>
  );
}
