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
  Layers,
  SlidersHorizontal,
  Activity,
  Gauge,
  Cpu,
  BarChart3,
  ListChecks,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AIDashboardLayout } from "./AIDashboardLayout";
import {
  dlDatasetInfo,
  dlPreviewRows,
  dlArchitecture,
  dlHyperparameters,
  dlTrainingHistory,
  dlPredictions,
  dlPerformanceCards,
  dlModelSummary,
  dlTotalParams,
} from "@/data/aiDashboards";

const muiTheme = createTheme({
  typography: { fontFamily: "'Inter', system-ui, sans-serif" },
  palette: { mode: "light", primary: { main: "#6366f1" } },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiTableCell: {
      styleOverrides: { head: { fontWeight: 700, color: "#64748b" } },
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

const outcomeColor: Record<string, string> = {
  "High Mastery": "badge-success",
  Developing: "badge-warning",
  "Needs Intervention": "badge-error",
};

const chartTooltipStyle = {
  borderRadius: "12px",
  fontSize: "12px",
  border: "1px solid #e2e8f0",
};

export function DLDashboard() {
  const isDark =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");

  const architectureColors = [
    "#6366f1",
    "#7c3aed",
    "#8b5cf6",
    "#a78bfa",
    "#c4b5fd",
  ];

  return (
    <AIDashboardLayout
      title="Deep Learning Dashboard"
      subtitle="Neural network architecture and training analytics for sequential learning-behavior prediction."
    >
      <ThemeProvider theme={isDark ? darkMuiTheme : muiTheme}>
        <div className="space-y-6">
          {/* Performance cards */}
          <section className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
            {dlPerformanceCards.map((card) => (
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

          {/* Dataset info + architecture + hyperparameters */}
          <section className="grid gap-6 lg:grid-cols-3">
            <DashboardCard
              icon={Database}
              title="Dataset Information"
              badge="Sequential"
            >
              <div>
                {dlDatasetInfo.map((item) => (
                  <InfoRow
                    key={item.label}
                    label={item.label}
                    value={item.value}
                  />
                ))}
              </div>
            </DashboardCard>

            <DashboardCard
              icon={Layers}
              title="Model Architecture"
              badge="LSTM"
              className="lg:col-span-1"
            >
              <div className="space-y-2">
                {dlArchitecture.map((layer, i) => (
                  <div
                    key={layer.layer}
                    className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-navy-800"
                  >
                    <span
                      className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-[10px] font-bold text-white"
                      style={{ backgroundColor: architectureColors[i] }}
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-navy-950 dark:text-white">
                        {layer.layer}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {layer.detail}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-navy-700 dark:text-slate-300">
                        {layer.units}
                      </p>
                      <p className="text-[10px] text-accent-600 dark:text-accent-400">
                        {layer.activation}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </DashboardCard>

            <DashboardCard
              icon={SlidersHorizontal}
              title="Hyperparameters"
              badge="Config"
            >
              <div>
                {dlHyperparameters.map((item) => (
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
                        "Seq",
                        "Focus Pattern",
                        "Engagement",
                        "Time (min)",
                        "Help Seeking",
                        "Completion",
                        "Mastery",
                        "Target",
                      ].map((h) => (
                        <TableCell key={h} sx={{ fontSize: 12 }}>
                          {h}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {dlPreviewRows.map((row) => (
                      <TableRow key={row.studentId} hover>
                        <TableCell sx={{ fontSize: 12, fontWeight: 600 }}>
                          {row.studentId}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: 12 }}>
                          {row.sessionSequence}
                        </TableCell>
                        <TableCell sx={{ fontSize: 12, whiteSpace: "nowrap" }}>
                          {row.focusPattern.join(", ")}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: 12 }}>
                          {row.engagementTrend.toFixed(2)}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: 12 }}>
                          {row.timeOnTask}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: 12 }}>
                          {row.helpSeeking.toFixed(2)}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: 12 }}>
                          {row.completionRate.toFixed(2)}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: 12 }}>
                          {row.masteryScore.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <span className={`badge ${outcomeColor[row.target]}`}>
                            {row.target}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </DashboardCard>
          </section>

          {/* Training history charts */}
          <section className="grid gap-6 xl:grid-cols-2">
            <DashboardCard
              icon={Activity}
              title="Accuracy Graph"
              badge="40 epochs"
            >
              <ResponsiveContainer width="100%" height={300}>
                <LineChart
                  data={dlTrainingHistory}
                  margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e2e8f0"
                    className="dark:opacity-20"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="epoch"
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[40, 100]}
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
                    dataKey="trainAcc"
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                    name="Train Acc"
                  />
                  <Line
                    type="monotone"
                    dataKey="valAcc"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                    name="Val Acc"
                  />
                </LineChart>
              </ResponsiveContainer>
            </DashboardCard>

            <DashboardCard
              icon={BarChart3}
              title="Loss Graph"
              badge="Converged"
            >
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart
                  data={dlTrainingHistory}
                  margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="lossGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                      <stop
                        offset="100%"
                        stopColor="#ef4444"
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e2e8f0"
                    className="dark:opacity-20"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="epoch"
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Area
                    type="monotone"
                    dataKey="trainLoss"
                    stroke="#ef4444"
                    strokeWidth={2.5}
                    fill="url(#lossGrad)"
                    name="Train Loss"
                  />
                  <Line
                    type="monotone"
                    dataKey="valLoss"
                    stroke="#f59e0b"
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                    name="Val Loss"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </DashboardCard>
          </section>

          {/* Model summary + prediction table */}
          <section className="grid gap-6 xl:grid-cols-2">
            <DashboardCard
              icon={Cpu}
              title="Model Summary"
              badge={`${dlTotalParams.toLocaleString()} params`}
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
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontSize: 12 }}>Layer</TableCell>
                      <TableCell sx={{ fontSize: 12 }}>Output Shape</TableCell>
                      <TableCell align="right" sx={{ fontSize: 12 }}>
                        Params
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {dlModelSummary.map((layer) => (
                      <TableRow key={layer.layer} hover>
                        <TableCell sx={{ fontSize: 12, fontWeight: 600 }}>
                          {layer.layer}
                        </TableCell>
                        <TableCell sx={{ fontSize: 12 }}>
                          {layer.outputShape}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: 12 }}>
                          {layer.params.toLocaleString()}
                        </TableCell>
                      </TableRow>
                    ))}
                    <TableRow>
                      <TableCell
                        sx={{ fontSize: 12, fontWeight: 700 }}
                        colSpan={2}
                      >
                        Total params
                      </TableCell>
                      <TableCell
                        align="right"
                        sx={{ fontSize: 12, fontWeight: 700 }}
                      >
                        {dlTotalParams.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </DashboardCard>

            <DashboardCard
              icon={ListChecks}
              title="Prediction Results"
              badge="10 students"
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
                        <TableCell sx={{ fontSize: 12 }}>Prob.</TableCell>
                        <TableCell sx={{ fontSize: 12 }}>Conf.</TableCell>
                        <TableCell sx={{ fontSize: 12 }}>
                          Recommendation
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {dlPredictions.map((p) => (
                        <TableRow key={p.studentId} hover>
                          <TableCell sx={{ fontSize: 12, fontWeight: 600 }}>
                            {p.studentId}
                          </TableCell>
                          <TableCell>
                            <span
                              className={`badge ${outcomeColor[p.prediction]}`}
                            >
                              {p.prediction}
                            </span>
                          </TableCell>
                          <TableCell sx={{ fontSize: 12 }}>
                            {p.probability.toFixed(0)}%
                          </TableCell>
                          <TableCell sx={{ fontSize: 12 }}>
                            {p.confidence.toFixed(0)}%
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

          {/* Prediction probability distribution */}
          <section>
            <DashboardCard
              icon={Gauge}
              title="Prediction Probability by Student"
              badge="Softmax output"
            >
              <ResponsiveContainer width="100%" height={280}>
                <BarChart
                  data={dlPredictions}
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
                    dataKey="probability"
                    radius={[6, 6, 0, 0]}
                    name="Probability (%)"
                  >
                    {dlPredictions.map((_, i) => (
                      <Cell
                        key={i}
                        fill={
                          [
                            "#6366f1",
                            "#7c3aed",
                            "#8b5cf6",
                            "#a78bfa",
                            "#c4b5fd",
                            "#10b981",
                            "#0d9488",
                            "#f59e0b",
                            "#ef4444",
                            "#ec4899",
                          ][i]
                        }
                      />
                    ))}
                  </Bar>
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
