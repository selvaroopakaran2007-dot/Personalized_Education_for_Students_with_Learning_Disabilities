/* ============================================================
 * AI Analytics Dashboard Sample Data
 * ML + DL dashboards run fully client-side (no backend needed)
 * ============================================================ */

/* ---------------- Shared dataset preview rows ---------------- */
export interface MLPreviewRow {
  studentId: string;
  focusDuration: number;
  responseTime: number;
  quizAccuracy: number;
  sessionFrequency: number;
  errorRate: number;
  contentPreference: string;
  engagementScore: number;
  target: string;
}

export const mlPreviewRows: MLPreviewRow[] = [
  {
    studentId: "STU-001",
    focusDuration: 42,
    responseTime: 8.2,
    quizAccuracy: 92,
    sessionFrequency: 5,
    errorRate: 0.06,
    contentPreference: "Visual",
    engagementScore: 88,
    target: "On Track",
  },
  {
    studentId: "STU-002",
    focusDuration: 18,
    responseTime: 24.5,
    quizAccuracy: 54,
    sessionFrequency: 2,
    errorRate: 0.34,
    contentPreference: "Text",
    engagementScore: 45,
    target: "Needs Support",
  },
  {
    studentId: "STU-003",
    focusDuration: 31,
    responseTime: 12.4,
    quizAccuracy: 78,
    sessionFrequency: 4,
    errorRate: 0.15,
    contentPreference: "Step-by-Step",
    engagementScore: 71,
    target: "On Track",
  },
  {
    studentId: "STU-004",
    focusDuration: 24,
    responseTime: 18.9,
    quizAccuracy: 63,
    sessionFrequency: 3,
    errorRate: 0.27,
    contentPreference: "Audio",
    engagementScore: 58,
    target: "Needs Support",
  },
  {
    studentId: "STU-005",
    focusDuration: 48,
    responseTime: 6.7,
    quizAccuracy: 95,
    sessionFrequency: 6,
    errorRate: 0.04,
    contentPreference: "Interactive",
    engagementScore: 93,
    target: "On Track",
  },
  {
    studentId: "STU-006",
    focusDuration: 12,
    responseTime: 28.3,
    quizAccuracy: 48,
    sessionFrequency: 1,
    errorRate: 0.41,
    contentPreference: "Text",
    engagementScore: 38,
    target: "Needs Support",
  },
  {
    studentId: "STU-007",
    focusDuration: 36,
    responseTime: 10.1,
    quizAccuracy: 84,
    sessionFrequency: 4,
    errorRate: 0.11,
    contentPreference: "Visual",
    engagementScore: 79,
    target: "On Track",
  },
  {
    studentId: "STU-008",
    focusDuration: 27,
    responseTime: 16.2,
    quizAccuracy: 68,
    sessionFrequency: 3,
    errorRate: 0.21,
    contentPreference: "Step-by-Step",
    engagementScore: 62,
    target: "Needs Support",
  },
  {
    studentId: "STU-009",
    focusDuration: 39,
    responseTime: 9.5,
    quizAccuracy: 87,
    sessionFrequency: 5,
    errorRate: 0.09,
    contentPreference: "Interactive",
    engagementScore: 82,
    target: "On Track",
  },
  {
    studentId: "STU-010",
    focusDuration: 15,
    responseTime: 25.8,
    quizAccuracy: 51,
    sessionFrequency: 2,
    errorRate: 0.37,
    contentPreference: "Audio",
    engagementScore: 42,
    target: "Needs Support",
  },
];

/* ---------------- ML dataset info ---------------- */
export const mlDatasetInfo = [
  { label: "Dataset Name", value: "Student Learning Behavior Dataset" },
  { label: "Dataset Path", value: "datasets/processed/student_learning.csv" },
  { label: "Number of Rows", value: "5,000" },
  { label: "Number of Columns", value: "12" },
  { label: "Missing Values", value: "0.3% (18 cells)" },
  {
    label: "Target Column",
    value: "learning_outcome (Binary: On Track / Needs Support)",
  },
];

/* ---------------- ML feature information ---------------- */
export const mlFeatures = [
  {
    name: "student_id",
    type: "Categorical (String)",
    description: "Unique identifier for each student",
  },
  {
    name: "focus_duration",
    type: "Numerical (Float)",
    description: "Average minutes of sustained focus per session",
  },
  {
    name: "response_time",
    type: "Numerical (Float)",
    description: "Average time in seconds to answer questions",
  },
  {
    name: "quiz_accuracy",
    type: "Numerical (Integer)",
    description: "Percentage score on adaptive quizzes",
  },
  {
    name: "session_frequency",
    type: "Numerical (Integer)",
    description: "Number of learning sessions per week",
  },
  {
    name: "error_rate",
    type: "Numerical (Float)",
    description: "Proportion of incorrect responses",
  },
  {
    name: "content_preference",
    type: "Categorical (Encoded)",
    description: "Preferred content delivery style (Visual, Audio, Text, etc.)",
  },
  {
    name: "engagement_score",
    type: "Numerical (Float)",
    description: "Composite engagement index (0-100)",
  },
  {
    name: "parent_involvement",
    type: "Categorical (Encoded)",
    description: "Level of parental involvement (Low/Medium/High)",
  },
  {
    name: "previous_gpa",
    type: "Numerical (Float)",
    description: "Prior academic grade point average",
  },
  {
    name: "attendance_rate",
    type: "Numerical (Float)",
    description: "Percentage of sessions attended",
  },
  {
    name: "learning_outcome",
    type: "Categorical (Target)",
    description: "Target: On Track or Needs Support",
  },
];

/* ---------------- ML preprocessing steps ---------------- */
export const mlPreprocessing = [
  {
    step: "Missing Value Handling",
    detail: "Numerical → mean imputation; Categorical → mode imputation",
  },
  {
    step: "Label Encoding",
    detail:
      "content_preference and parent_involvement mapped to numeric codes (0–3)",
  },
  {
    step: "Feature Scaling",
    detail: "StandardScaler applied to all numerical features (μ=0, σ=1)",
  },
  {
    step: "Train/Test Split",
    detail:
      "80% training / 20% testing with stratified sampling (4,000 / 1,000 rows)",
  },
];

/* ---------------- ML model info ---------------- */
export const mlModelInfo = [
  { label: "Algorithm Used", value: "Gradient Boosting Classifier" },
  { label: "Training Accuracy", value: "93.2%" },
  { label: "Testing Accuracy", value: "90.8%" },
  { label: "Precision", value: "0.91" },
  { label: "Recall", value: "0.89" },
  { label: "F1 Score", value: "0.90" },
];

/* ---------------- ML predictions ---------------- */
export interface MLPrediction {
  studentId: string;
  prediction: string;
  confidence: number;
  riskLevel: "Low" | "Medium" | "High";
  recommendation: string;
}

export const mlPredictions: MLPrediction[] = [
  {
    studentId: "STU-001",
    prediction: "On Track",
    confidence: 0.94,
    riskLevel: "Low",
    recommendation: "Continue current learning path with advanced material",
  },
  {
    studentId: "STU-002",
    prediction: "Needs Support",
    confidence: 0.91,
    riskLevel: "High",
    recommendation: "Schedule 1-on-1 session and add audio content",
  },
  {
    studentId: "STU-003",
    prediction: "On Track",
    confidence: 0.86,
    riskLevel: "Medium",
    recommendation: "Introduce step-by-step visual exercises",
  },
  {
    studentId: "STU-004",
    prediction: "Needs Support",
    confidence: 0.89,
    riskLevel: "High",
    recommendation: "Reduce session length and add frequent breaks",
  },
  {
    studentId: "STU-005",
    prediction: "On Track",
    confidence: 0.96,
    riskLevel: "Low",
    recommendation: "Assign advanced interactive challenges",
  },
  {
    studentId: "STU-006",
    prediction: "Needs Support",
    confidence: 0.93,
    riskLevel: "High",
    recommendation: "Parental involvement plan and reading support",
  },
  {
    studentId: "STU-007",
    prediction: "On Track",
    confidence: 0.84,
    riskLevel: "Medium",
    recommendation: "Maintain visual content and monitor weekly",
  },
  {
    studentId: "STU-008",
    prediction: "Needs Support",
    confidence: 0.87,
    riskLevel: "Medium",
    recommendation: "Break tasks into micro-steps with scaffolding",
  },
];

/* ---------------- ML feature importance ---------------- */
export const mlFeatureImportance = [
  { feature: "focus_duration", importance: 0.28 },
  { feature: "quiz_accuracy", importance: 0.22 },
  { feature: "response_time", importance: 0.18 },
  { feature: "engagement_score", importance: 0.14 },
  { feature: "session_frequency", importance: 0.09 },
  { feature: "error_rate", importance: 0.06 },
  { feature: "attendance_rate", importance: 0.03 },
];

/* ---------------- ML confusion matrix ---------------- */
export const mlConfusionMatrix = {
  truePositive: 421,
  falsePositive: 39,
  falseNegative: 52,
  trueNegative: 488,
};

/* ---------------- ML accuracy chart data ---------------- */
export const mlAccuracyChart = [
  { metric: "Accuracy", train: 93.2, test: 90.8 },
  { metric: "Precision", train: 93.8, test: 91.0 },
  { metric: "Recall", train: 92.5, test: 89.0 },
  { metric: "F1 Score", train: 93.1, test: 90.0 },
  { metric: "ROC-AUC", train: 96.4, test: 93.7 },
];

/* ---------------- ML performance cards ---------------- */
export const mlPerformanceCards = [
  { label: "Testing Accuracy", value: "90.8%", color: "#16a34a" },
  { label: "Precision", value: "0.91", color: "#2563eb" },
  { label: "Recall", value: "0.89", color: "#7c3aed" },
  { label: "F1 Score", value: "0.90", color: "#d97706" },
  { label: "ROC-AUC", value: "0.94", color: "#0d9488" },
  { label: "Training Time", value: "2.4 min", color: "#64748b" },
];

/* ---------------- DL dataset preview rows ---------------- */
export interface DLPreviewRow {
  studentId: string;
  sessionSequence: number;
  focusPattern: number[];
  engagementTrend: number;
  timeOnTask: number;
  helpSeeking: number;
  completionRate: number;
  masteryScore: number;
  target: string;
}

export const dlPreviewRows: DLPreviewRow[] = [
  {
    studentId: "STU-001",
    sessionSequence: 12,
    focusPattern: [0.82, 0.85, 0.88, 0.91, 0.93],
    engagementTrend: 0.87,
    timeOnTask: 24.5,
    helpSeeking: 0.12,
    completionRate: 0.96,
    masteryScore: 0.91,
    target: "High Mastery",
  },
  {
    studentId: "STU-002",
    sessionSequence: 9,
    focusPattern: [0.35, 0.28, 0.42, 0.31, 0.25],
    engagementTrend: 0.32,
    timeOnTask: 9.8,
    helpSeeking: 0.48,
    completionRate: 0.41,
    masteryScore: 0.38,
    target: "Needs Intervention",
  },
  {
    studentId: "STU-003",
    sessionSequence: 15,
    focusPattern: [0.65, 0.68, 0.72, 0.69, 0.74],
    engagementTrend: 0.7,
    timeOnTask: 17.2,
    helpSeeking: 0.22,
    completionRate: 0.78,
    masteryScore: 0.72,
    target: "Developing",
  },
  {
    studentId: "STU-004",
    sessionSequence: 7,
    focusPattern: [0.45, 0.38, 0.52, 0.4, 0.36],
    engagementTrend: 0.42,
    timeOnTask: 11.4,
    helpSeeking: 0.39,
    completionRate: 0.55,
    masteryScore: 0.48,
    target: "Needs Intervention",
  },
  {
    studentId: "STU-005",
    sessionSequence: 20,
    focusPattern: [0.88, 0.92, 0.9, 0.95, 0.97],
    engagementTrend: 0.92,
    timeOnTask: 28.1,
    helpSeeking: 0.06,
    completionRate: 0.98,
    masteryScore: 0.95,
    target: "High Mastery",
  },
  {
    studentId: "STU-006",
    sessionSequence: 5,
    focusPattern: [0.3, 0.24, 0.35, 0.22, 0.28],
    engagementTrend: 0.28,
    timeOnTask: 8.5,
    helpSeeking: 0.55,
    completionRate: 0.35,
    masteryScore: 0.31,
    target: "Needs Intervention",
  },
  {
    studentId: "STU-007",
    sessionSequence: 14,
    focusPattern: [0.7, 0.73, 0.75, 0.78, 0.76],
    engagementTrend: 0.74,
    timeOnTask: 19.6,
    helpSeeking: 0.18,
    completionRate: 0.84,
    masteryScore: 0.79,
    target: "Developing",
  },
  {
    studentId: "STU-008",
    sessionSequence: 11,
    focusPattern: [0.55, 0.5, 0.62, 0.58, 0.64],
    engagementTrend: 0.58,
    timeOnTask: 14.3,
    helpSeeking: 0.31,
    completionRate: 0.68,
    masteryScore: 0.62,
    target: "Developing",
  },
  {
    studentId: "STU-009",
    sessionSequence: 18,
    focusPattern: [0.79, 0.82, 0.85, 0.88, 0.9],
    engagementTrend: 0.85,
    timeOnTask: 22.9,
    helpSeeking: 0.1,
    completionRate: 0.93,
    masteryScore: 0.88,
    target: "High Mastery",
  },
  {
    studentId: "STU-010",
    sessionSequence: 6,
    focusPattern: [0.38, 0.3, 0.44, 0.34, 0.29],
    engagementTrend: 0.35,
    timeOnTask: 10.2,
    helpSeeking: 0.46,
    completionRate: 0.47,
    masteryScore: 0.41,
    target: "Needs Intervention",
  },
];

/* ---------------- DL dataset info ---------------- */
export const dlDatasetInfo = [
  { label: "Dataset Name", value: "Sequential Learning Behavior Dataset" },
  { label: "Dataset Path", value: "datasets/processed/learning_sequences.npz" },
  { label: "Number of Rows", value: "5,000" },
  { label: "Number of Columns", value: "10" },
  { label: "Missing Values", value: "0.0% (imputed during pre-processing)" },
  {
    label: "Target Column",
    value:
      "mastery_level (3-class: High Mastery / Developing / Needs Intervention)",
  },
];

/* ---------------- DL model architecture ---------------- */
export const dlArchitecture = [
  {
    layer: "Input Layer",
    units: "5 features",
    activation: "Linear (raw input)",
    detail: "Focus pattern sequence (length 5)",
  },
  {
    layer: "Hidden Layer 1",
    units: "128",
    activation: "ReLU",
    detail: "Dense + BatchNorm + Dropout(0.2)",
  },
  {
    layer: "Hidden Layer 2",
    units: "64",
    activation: "ReLU",
    detail: "Dense + BatchNorm + Dropout(0.2)",
  },
  {
    layer: "Hidden Layer 3",
    units: "32",
    activation: "ReLU",
    detail: "Dense + BatchNorm + Dropout(0.1)",
  },
  {
    layer: "Output Layer",
    units: "3",
    activation: "Softmax",
    detail: "3 classes: mastery level probabilities",
  },
];

/* ---------------- DL hyperparameters ---------------- */
export const dlHyperparameters = [
  { label: "Optimizer", value: "Adam (lr=0.001, β₁=0.9, β₂=0.999)" },
  { label: "Loss Function", value: "Categorical Cross-Entropy" },
  { label: "Epochs", value: "40" },
  { label: "Batch Size", value: "32" },
  { label: "Learning Rate Scheduler", value: "ReduceLROnPlateau (factor 0.5)" },
  { label: "Early Stopping", value: "Patience = 8 epochs" },
];

/* ---------------- DL training history ---------------- */
export const dlTrainingHistory = [
  { epoch: 1, trainAcc: 46.2, valAcc: 44.8, trainLoss: 1.02, valLoss: 1.05 },
  { epoch: 5, trainAcc: 61.5, valAcc: 58.3, trainLoss: 0.78, valLoss: 0.83 },
  { epoch: 10, trainAcc: 74.2, valAcc: 70.1, trainLoss: 0.56, valLoss: 0.62 },
  { epoch: 15, trainAcc: 82.4, valAcc: 78.6, trainLoss: 0.41, valLoss: 0.47 },
  { epoch: 20, trainAcc: 88.1, valAcc: 83.4, trainLoss: 0.3, valLoss: 0.37 },
  { epoch: 25, trainAcc: 91.5, valAcc: 85.2, trainLoss: 0.22, valLoss: 0.3 },
  { epoch: 30, trainAcc: 93.8, valAcc: 86.4, trainLoss: 0.16, valLoss: 0.27 },
  { epoch: 35, trainAcc: 95.2, valAcc: 86.9, trainLoss: 0.12, valLoss: 0.25 },
  { epoch: 40, trainAcc: 96.1, valAcc: 87.2, trainLoss: 0.09, valLoss: 0.24 },
];

/* ---------------- DL predictions ---------------- */
export interface DLPrediction {
  studentId: string;
  prediction: string;
  probability: number;
  confidence: number;
  recommendation: string;
}

export const dlPredictions: DLPrediction[] = [
  {
    studentId: "STU-001",
    prediction: "High Mastery",
    probability: 0.92,
    confidence: 0.95,
    recommendation: "Proceed to advanced curriculum modules",
  },
  {
    studentId: "STU-002",
    prediction: "Needs Intervention",
    probability: 0.88,
    confidence: 0.91,
    recommendation: "Immediate 1-on-1 support and IEP review",
  },
  {
    studentId: "STU-003",
    prediction: "Developing",
    probability: 0.71,
    confidence: 0.83,
    recommendation: "Structured practice with visual scaffolding",
  },
  {
    studentId: "STU-004",
    prediction: "Needs Intervention",
    probability: 0.84,
    confidence: 0.89,
    recommendation: "Shortened sessions with frequent rewards",
  },
  {
    studentId: "STU-005",
    prediction: "High Mastery",
    probability: 0.95,
    confidence: 0.97,
    recommendation: "Fast-track enrichment and peer mentoring",
  },
  {
    studentId: "STU-006",
    prediction: "Needs Intervention",
    probability: 0.9,
    confidence: 0.92,
    recommendation: "Multi-sensory content and parental coaching",
  },
  {
    studentId: "STU-007",
    prediction: "Developing",
    probability: 0.66,
    confidence: 0.79,
    recommendation: "Weekly progress monitoring with adaptive quizzes",
  },
  {
    studentId: "STU-008",
    prediction: "Developing",
    probability: 0.69,
    confidence: 0.81,
    recommendation: "Micro-task breakdown with step-by-step guides",
  },
  {
    studentId: "STU-009",
    prediction: "High Mastery",
    probability: 0.89,
    confidence: 0.93,
    recommendation: "Challenge assignments with minimal supervision",
  },
  {
    studentId: "STU-010",
    prediction: "Needs Intervention",
    probability: 0.86,
    confidence: 0.9,
    recommendation: "Gamified reinforcement and peer study group",
  },
];

/* ---------------- DL performance cards ---------------- */
export const dlPerformanceCards = [
  { label: "Validation Accuracy", value: "87.2%", color: "#16a34a" },
  { label: "Train Accuracy", value: "96.1%", color: "#2563eb" },
  { label: "Precision", value: "0.89", color: "#7c3aed" },
  { label: "Recall", value: "0.87", color: "#d97706" },
  { label: "F1 Score", value: "0.88", color: "#0d9488" },
  { label: "Inference Time", value: "3.2 ms", color: "#64748b" },
];

/* ---------------- DL model summary ---------------- */
export const dlModelSummary = [
  { layer: "InputLayer", outputShape: "(None, 5, 1)", params: 0 },
  { layer: "LSTM (64)", outputShape: "(None, 64)", params: 16896 },
  { layer: "Dense (32, ReLU)", outputShape: "(None, 32)", params: 2080 },
  { layer: "Dropout (0.2)", outputShape: "(None, 32)", params: 0 },
  { layer: "Dense (3, Softmax)", outputShape: "(None, 3)", params: 99 },
];

export const dlTotalParams = 19075;
