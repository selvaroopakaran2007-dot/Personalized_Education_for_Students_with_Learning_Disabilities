import type {
  StudentProfile,
  Recommendation,
  QuizQuestion,
  Achievement,
  ModelMetric,
  NotificationItem,
} from '@/types';

export const demoStudent = {
  id: 'stu-001',
  name: 'Alex Johnson',
  email: 'alex.johnson@eduadapt.ai',
  grade: 'Grade 7',
  avatar: 'AJ',
  learningScore: 82,
  focusLevel: 76,
  weeklyProgress: 14,
  completedLessons: 18,
  quizAccuracy: 84,
  streak: 7,
};

export const demoProfile: StudentProfile = {
  studentId: 'stu-001',
  learningPreferences: ['visual', 'interactive'],
  strengths: ['Visual reasoning', 'Problem solving', 'Pattern recognition'],
  areasForSupport: ['Reading comprehension', 'Sustained attention', 'Spelling'],
  learningPace: 'moderate',
  focusPattern: 'short-bursts',
  preferredSessionDuration: 20,
  recentPerformance: 82,
  aiPersonalizationSummary:
    'Alex learns best with visual and step-by-step explanations. Short focused sessions of 15-20 minutes with frequent breaks yield the best results. Content should include diagrams and interactive elements. Text-heavy material should be simplified and supported with audio.',
};

export const weeklyActivity = [
  { day: 'Mon', minutes: 25, score: 78 },
  { day: 'Tue', minutes: 32, score: 82 },
  { day: 'Wed', minutes: 18, score: 75 },
  { day: 'Thu', minutes: 40, score: 88 },
  { day: 'Fri', minutes: 28, score: 80 },
  { day: 'Sat', minutes: 35, score: 85 },
  { day: 'Sun', minutes: 22, score: 79 },
];

export const subjectPerformance = [
  { subject: 'Math', score: 86, target: 80 },
  { subject: 'Science', score: 78, target: 75 },
  { subject: 'English', score: 72, target: 78 },
  { subject: 'History', score: 80, target: 75 },
];

export const focusTrend = [
  { week: 'W1', focus: 62, attention: 58 },
  { week: 'W2', focus: 68, attention: 65 },
  { week: 'W3', focus: 71, attention: 70 },
  { week: 'W4', focus: 76, attention: 74 },
  { week: 'W5', focus: 74, attention: 72 },
  { week: 'W6', focus: 79, attention: 77 },
];

export const learningImprovement = [
  { month: 'Jan', score: 62 },
  { month: 'Feb', score: 65 },
  { month: 'Mar', score: 68 },
  { month: 'Apr', score: 72 },
  { month: 'May', score: 76 },
  { month: 'Jun', score: 79 },
  { month: 'Jul', score: 82 },
];

export const recommendations: Recommendation[] = [
  {
    id: 'rec-1',
    title: 'Fractions — Visual Lesson',
    reason: 'Recommended because you learn better with visual explanations.',
    difficulty: 'Beginner',
    estimatedTime: 15,
    learningStyle: 'Visual',
    subject: 'Mathematics',
  },
  {
    id: 'rec-2',
    title: 'Photosynthesis — Simple Explanation',
    reason: 'Recommended because you prefer simplified, step-by-step content.',
    difficulty: 'Beginner',
    estimatedTime: 12,
    learningStyle: 'Simple Text',
    subject: 'Science',
  },
  {
    id: 'rec-3',
    title: 'Algebra — Step-by-Step Practice',
    reason: 'Recommended based on your recent progress in patterns and reasoning.',
    difficulty: 'Intermediate',
    estimatedTime: 20,
    learningStyle: 'Step-by-Step',
    subject: 'Mathematics',
  },
  {
    id: 'rec-4',
    title: 'Reading — 10-minute Focus Session',
    reason: 'Recommended to build sustained attention in short, manageable bursts.',
    difficulty: 'Beginner',
    estimatedTime: 10,
    learningStyle: 'Audio',
    subject: 'English',
  },
];

export const achievements: Achievement[] = [
  { id: 'a1', title: 'First Lesson', description: 'Completed your first lesson', icon: 'BookOpen', earned: true, date: '2024-06-01' },
  { id: 'a2', title: '7-Day Streak', description: 'Learned 7 days in a row', icon: 'Flame', earned: true, date: '2024-06-08' },
  { id: 'a3', title: 'Quiz Master', description: 'Scored 90%+ on 5 quizzes', icon: 'Trophy', earned: true, date: '2024-06-15' },
  { id: 'a4', title: 'Focus Champion', description: 'Completed a 30-minute focus session', icon: 'Target', earned: true, date: '2024-06-20' },
  { id: 'a5', title: '10 Lessons Completed', description: 'Finished 10 lessons', icon: 'GraduationCap', earned: true, date: '2024-06-25' },
  { id: 'a6', title: 'Math Wizard', description: 'Master 20 math concepts', icon: 'Sparkles', earned: false },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What is the main function of the heart?',
    options: ['Pump blood through the body', 'Digest food', 'Filter air', 'Store energy'],
    correctIndex: 0,
    explanation: 'The heart is a muscle that pumps blood throughout your body, delivering oxygen and nutrients to your cells.',
    difficulty: 'Beginner',
  },
  {
    id: 'q2',
    question: 'Which part of the plant absorbs sunlight for photosynthesis?',
    options: ['Roots', 'Stem', 'Leaves', 'Flowers'],
    correctIndex: 2,
    explanation: 'Leaves contain chlorophyll, which captures sunlight. This energy is used to convert water and carbon dioxide into food.',
    difficulty: 'Beginner',
  },
  {
    id: 'q3',
    question: 'What is 3/4 + 1/4?',
    options: ['4/8', '1', '3/16', '4/4'],
    correctIndex: 1,
    explanation: 'When you add fractions with the same denominator, you add the numerators: 3/4 + 1/4 = 4/4 = 1.',
    difficulty: 'Beginner',
  },
  {
    id: 'q4',
    question: 'In photosynthesis, what gas does the plant take in?',
    options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
    correctIndex: 2,
    explanation: 'Plants take in carbon dioxide from the air and release oxygen as a byproduct of photosynthesis.',
    difficulty: 'Intermediate',
  },
  {
    id: 'q5',
    question: 'Which type of blood vessel carries blood away from the heart?',
    options: ['Veins', 'Arteries', 'Capillaries', 'Nerves'],
    correctIndex: 1,
    explanation: 'Arteries carry oxygen-rich blood away from the heart to the body. Veins return blood to the heart.',
    difficulty: 'Intermediate',
  },
];

export const mlModels: ModelMetric[] = [
  { name: 'Logistic Regression', accuracy: 78, precision: 76, recall: 74, f1: 75, rocAuc: 80, trainingTime: 12 },
  { name: 'Random Forest', accuracy: 85, precision: 83, recall: 82, f1: 82, rocAuc: 88, trainingTime: 45 },
  { name: 'SVM', accuracy: 82, precision: 81, recall: 79, f1: 80, rocAuc: 85, trainingTime: 68 },
  { name: 'Decision Tree', accuracy: 75, precision: 73, recall: 72, f1: 72, rocAuc: 74, trainingTime: 8 },
  { name: 'Gradient Boosting', accuracy: 88, precision: 87, recall: 86, f1: 86, rocAuc: 91, trainingTime: 120 },
];

export const dlModels: ModelMetric[] = [
  { name: 'MLP', accuracy: 86, precision: 85, recall: 84, f1: 84, rocAuc: 89, trainingTime: 180 },
  { name: 'CNN', accuracy: 89, precision: 88, recall: 87, f1: 87, rocAuc: 92, trainingTime: 320 },
  { name: 'RNN', accuracy: 87, precision: 86, recall: 85, f1: 85, rocAuc: 90, trainingTime: 280 },
  { name: 'LSTM', accuracy: 91, precision: 90, recall: 89, f1: 89, rocAuc: 94, trainingTime: 450 },
  { name: 'Transformer', accuracy: 93, precision: 92, recall: 91, f1: 91, rocAuc: 96, trainingTime: 680 },
];

export const trainingHistory = [
  { epoch: 1, trainAcc: 55, valAcc: 52, loss: 0.85 },
  { epoch: 5, trainAcc: 68, valAcc: 64, loss: 0.62 },
  { epoch: 10, trainAcc: 76, valAcc: 71, loss: 0.45 },
  { epoch: 15, trainAcc: 82, valAcc: 76, loss: 0.32 },
  { epoch: 20, trainAcc: 86, valAcc: 80, loss: 0.24 },
  { epoch: 25, trainAcc: 89, valAcc: 83, loss: 0.18 },
  { epoch: 30, trainAcc: 91, valAcc: 85, loss: 0.14 },
  { epoch: 35, trainAcc: 93, valAcc: 86, loss: 0.11 },
  { epoch: 40, trainAcc: 94, valAcc: 87, loss: 0.09 },
];

export const featureImportance = [
  { feature: 'Focus duration', importance: 0.28 },
  { feature: 'Response time', importance: 0.22 },
  { feature: 'Quiz accuracy', importance: 0.19 },
  { feature: 'Session frequency', importance: 0.14 },
  { feature: 'Content type preference', importance: 0.10 },
  { feature: 'Error patterns', importance: 0.07 },
];

export const confusionMatrix = {
  truePositives: 142,
  falsePositives: 18,
  falseNegatives: 22,
  trueNegatives: 118,
};

export const notifications: NotificationItem[] = [
  { id: 'n1', title: 'Personalized lesson ready', message: 'Your visual fractions lesson is ready to start.', time: '2m ago', read: false, type: 'lesson' },
  { id: 'n2', title: 'Quiz improvement', message: 'You improved your quiz score by 12% this week!', time: '1h ago', read: false, type: 'achievement' },
  { id: 'n3', title: 'Focus session', message: 'Try today\'s 10-minute focus session.', time: '3h ago', read: false, type: 'reminder' },
  { id: 'n4', title: 'New activity', message: 'Your teacher added a new science activity.', time: '5h ago', read: true, type: 'teacher' },
];

export const teacherStudents = [
  { id: 'stu-001', name: 'Alex Johnson', pattern: 'Visual + Step-by-Step', progress: 82, focus: 76, risk: 'Low', action: 'Continue current path' },
  { id: 'stu-002', name: 'Maya Patel', pattern: 'Auditory learner', progress: 74, focus: 68, risk: 'Medium', action: 'Add audio content' },
  { id: 'stu-003', name: 'Jordan Lee', pattern: 'Kinesthetic', progress: 65, focus: 58, risk: 'High', action: 'Schedule 1-on-1' },
  { id: 'stu-004', name: 'Sam Rivera', pattern: 'Visual + Reading', progress: 88, focus: 82, risk: 'Low', action: 'Advanced material' },
  { id: 'stu-005', name: 'Taylor Kim', pattern: 'Step-by-Step', progress: 71, focus: 64, risk: 'Medium', action: 'Break into micro-tasks' },
  { id: 'stu-006', name: 'Robin Chen', pattern: 'Interactive', progress: 79, focus: 72, risk: 'Low', action: 'Continue current path' },
];

export const aiStack = [
  { id: 'ml', name: 'Machine Learning', desc: 'Baseline models for student profiling and pattern prediction.', icon: 'BarChart3' },
  { id: 'dl', name: 'Deep Learning', desc: 'Neural networks for complex, sequential learning behavior.', icon: 'Network' },
  { id: 'nlp', name: 'NLP', desc: 'Understanding student responses, observations, and educational text.', icon: 'MessageSquare' },
  { id: 'slm', name: 'Small Language Model', desc: 'Fast, concise, personalized explanations for students.', icon: 'Zap' },
  { id: 'genai', name: 'Generative AI', desc: 'Creating personalized, accessible educational content.', icon: 'Sparkles' },
  { id: 'agent', name: 'Agentic AI Tutor', desc: 'Continuously adapts the learning experience.', icon: 'Bot' },
];

export const architectureComponents = [
  { id: 'frontend', name: 'Frontend', tech: 'React + TypeScript', purpose: 'User interface for students, teachers, parents, and admins.', inputs: 'User interactions', outputs: 'API requests, UI updates' },
  { id: 'gateway', name: 'API Gateway', tech: 'REST / GraphQL', purpose: 'Routes requests and enforces rate limiting.', inputs: 'HTTP requests', outputs: 'Service calls' },
  { id: 'auth', name: 'Authentication Service', tech: 'Supabase Auth', purpose: 'Manages users, sessions, and role-based access.', inputs: 'Credentials, tokens', outputs: 'JWT tokens, user context' },
  { id: 'profile', name: 'Student Profile Service', tech: 'PostgreSQL', purpose: 'Stores and manages student learning profiles.', inputs: 'Profile data', outputs: 'Profile records' },
  { id: 'analytics', name: 'Learning Analytics Service', tech: 'Python + FastAPI', purpose: 'Processes learning activity and generates insights.', inputs: 'Activity events', outputs: 'Analytics reports' },
  { id: 'ml', name: 'ML Service', tech: 'scikit-learn', purpose: 'Baseline predictions and student profiling.', inputs: 'Feature vectors', outputs: 'Predictions, metrics' },
  { id: 'dl', name: 'DL Service', tech: 'PyTorch / TensorFlow', purpose: 'Deep learning for complex pattern analysis.', inputs: 'Sequential data', outputs: 'Pattern predictions' },
  { id: 'nlp', name: 'NLP Service', tech: 'spaCy + Transformers', purpose: 'Analyzes text from students and teachers.', inputs: 'Text input', outputs: 'Classifications, entities' },
  { id: 'slm', name: 'SLM / GenAI Service', tech: 'Fine-tuned SLM', purpose: 'Generates simplified explanations and content.', inputs: 'Prompts, context', outputs: 'Generated text' },
  { id: 'agent', name: 'Agentic AI Orchestrator', tech: 'LangGraph', purpose: 'Coordinates AI services and adapts learning.', inputs: 'Student state', outputs: 'Learning actions' },
  { id: 'db', name: 'Database + Model Storage', tech: 'PostgreSQL + S3', purpose: 'Persistent storage for data and models.', inputs: 'Queries', outputs: 'Records, files' },
];

export const dbEntities = [
  { name: 'Users', fields: ['id', 'email', 'password_hash', 'role', 'created_at'], relations: ['Students', 'Teachers', 'Parents'] },
  { name: 'Students', fields: ['id', 'user_id', 'name', 'grade', 'parent_id'], relations: ['StudentProfiles', 'LearningActivities', 'QuizAttempts'] },
  { name: 'Teachers', fields: ['id', 'user_id', 'name', 'subject'], relations: ['Students'] },
  { name: 'Parents', fields: ['id', 'user_id', 'name', 'student_id'], relations: ['Students', 'ProgressReports'] },
  { name: 'StudentProfiles', fields: ['id', 'student_id', 'preferences', 'strengths', 'support_areas', 'pace', 'focus_pattern'], relations: ['Students'] },
  { name: 'LearningActivities', fields: ['id', 'student_id', 'subject', 'lesson', 'duration', 'score', 'focus_level', 'date'], relations: ['Students', 'Subjects'] },
  { name: 'Subjects', fields: ['id', 'name', 'description'], relations: ['Lessons', 'LearningActivities'] },
  { name: 'Lessons', fields: ['id', 'subject_id', 'title', 'content', 'difficulty', 'learning_style'], relations: ['Subjects', 'QuizAttempts'] },
  { name: 'QuizAttempts', fields: ['id', 'student_id', 'lesson_id', 'score', 'difficulty', 'date'], relations: ['Students', 'Lessons'] },
  { name: 'Recommendations', fields: ['id', 'student_id', 'title', 'reason', 'difficulty', 'learning_style', 'created_at'], relations: ['Students'] },
  { name: 'AIInteractions', fields: ['id', 'student_id', 'type', 'input', 'output', 'timestamp'], relations: ['Students'] },
  { name: 'ModelPredictions', fields: ['id', 'student_id', 'model_type', 'prediction', 'confidence', 'timestamp'], relations: ['Students'] },
  { name: 'ProgressReports', fields: ['id', 'student_id', 'period', 'summary', 'metrics', 'generated_at'], relations: ['Students', 'Parents'] },
  { name: 'Notifications', fields: ['id', 'user_id', 'title', 'message', 'read', 'type', 'created_at'], relations: ['Users'] },
];

export const apiEndpoints = [
  { method: 'POST', path: '/auth/register', desc: 'Register a new user with role' },
  { method: 'POST', path: '/auth/login', desc: 'Authenticate and receive JWT' },
  { method: 'GET', path: '/students/{id}', desc: 'Get student details' },
  { method: 'GET', path: '/students/{id}/profile', desc: 'Get student learning profile' },
  { method: 'GET', path: '/students/{id}/progress', desc: 'Get student progress data' },
  { method: 'POST', path: '/students/{id}/assessment', desc: 'Submit assessment results' },
  { method: 'POST', path: '/ml/predict', desc: 'ML prediction for learning pattern' },
  { method: 'POST', path: '/dl/predict', desc: 'DL prediction for complex patterns' },
  { method: 'POST', path: '/nlp/analyze', desc: 'Analyze text with NLP' },
  { method: 'POST', path: '/ai/explain', desc: 'Generate simplified explanation' },
  { method: 'POST', path: '/ai/generate-content', desc: 'Generate educational content' },
  { method: 'POST', path: '/ai/quiz', desc: 'Generate adaptive quiz' },
  { method: 'POST', path: '/agent/tutor', desc: 'Agentic AI tutor interaction' },
  { method: 'GET', path: '/recommendations/{student_id}', desc: 'Get personalized recommendations' },
  { method: 'GET', path: '/analytics/{student_id}', desc: 'Get analytics data' },
];
