import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AccessibilityProvider } from "@/context/AccessibilityContext";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { ToastProvider } from "@/context/ToastContext";
import { PublicLayout } from "@/components/PublicLayout";
import { AIChat } from "@/components/AIChat";
import { ErrorBoundary } from "@/components/ErrorBoundary";

import { LandingPage } from "@/pages/LandingPage";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { AITechnologyPage } from "@/pages/AITechnologyPage";
import { AuthPage } from "@/pages/AuthPage";
import { MLPage } from "@/pages/MLPage";
import { DLPage } from "@/pages/DLPage";
import { MLDashboard } from "@/pages/MLDashboard";
import { DLDashboard } from "@/pages/DLDashboard";
import { NLPPage } from "@/pages/NLPPage";
import { SLMPage } from "@/pages/SLMPage";
import { GenAIPage } from "@/pages/GenAIPage";
import { AgentPage } from "@/pages/AgentPage";
import { ModelLabPage } from "@/pages/ModelLabPage";
import { ArchitecturePage } from "@/pages/ArchitecturePage";

import { DashboardPage } from "@/pages/DashboardPage";
import { StudentDashboard } from "@/pages/StudentDashboard";
import { LearningPage } from "@/pages/LearningPage";
import { QuizPage } from "@/pages/QuizPage";
import { RecommendationsPage } from "@/pages/RecommendationsPage";
import { AchievementsPage } from "@/pages/AchievementsPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { ProgressPage } from "@/pages/ProgressPage";
import { StudentAITutorPage } from "@/pages/StudentAITutorPage";
import { SettingsPage } from "@/pages/SettingsPage";

import { TeacherDashboard } from "@/pages/TeacherDashboard";
import { ParentDashboard } from "@/pages/ParentDashboard";
import { AdminDashboard } from "@/pages/AdminDashboard";

function App() {
  return (
    <AccessibilityProvider>
      <AuthProvider>
        <ThemeProvider>
          <ToastProvider>
            <BrowserRouter>
              <ErrorBoundary>
                <Routes>
                  {/* Public pages */}
                  <Route
                    path="/"
                    element={
                      <PublicLayout>
                        <DashboardPage />
                      </PublicLayout>
                    }
                  />
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/ml-dashboard" element={<MLDashboard />} />
                  <Route path="/dl-dashboard" element={<DLDashboard />} />
                  <Route path="/students" element={<DashboardPage />} />
                  <Route path="/teachers" element={<DashboardPage />} />
                  <Route path="/machine-learning" element={<MLPage />} />
                  <Route path="/deep-learning" element={<DLPage />} />
                  <Route path="/dataset" element={<DashboardPage />} />
                  <Route path="/predictions" element={<DashboardPage />} />
                  <Route path="/reports" element={<DashboardPage />} />
                  <Route
                    path="/about"
                    element={
                      <PublicLayout>
                        <AboutPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/contact"
                    element={
                      <PublicLayout>
                        <ContactPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/ai-technology"
                    element={
                      <PublicLayout>
                        <AITechnologyPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/ml"
                    element={
                      <PublicLayout>
                        <MLPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/dl"
                    element={
                      <PublicLayout>
                        <DLPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/nlp"
                    element={
                      <PublicLayout>
                        <NLPPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/slm"
                    element={
                      <PublicLayout>
                        <SLMPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/genai"
                    element={
                      <PublicLayout>
                        <GenAIPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/agent"
                    element={
                      <PublicLayout>
                        <AgentPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/model-lab"
                    element={
                      <PublicLayout>
                        <ModelLabPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/architecture"
                    element={
                      <PublicLayout>
                        <ArchitecturePage />
                      </PublicLayout>
                    }
                  />

                  {/* Auth */}
                  <Route path="/signin" element={<AuthPage mode="signin" />} />
                  <Route path="/signup" element={<AuthPage mode="signup" />} />

                  {/* Student */}
                  <Route
                    path="/student/dashboard"
                    element={<StudentDashboard />}
                  />
                  <Route path="/student/learning" element={<LearningPage />} />
                  <Route path="/student/quiz" element={<QuizPage />} />
                  <Route
                    path="/student/recommended"
                    element={<RecommendationsPage />}
                  />
                  <Route
                    path="/student/achievements"
                    element={<AchievementsPage />}
                  />
                  <Route path="/student/profile" element={<ProfilePage />} />
                  <Route path="/student/progress" element={<ProgressPage />} />
                  <Route
                    path="/student/ai-tutor"
                    element={<StudentAITutorPage />}
                  />

                  {/* Teacher */}
                  <Route
                    path="/teacher/dashboard"
                    element={<TeacherDashboard />}
                  />
                  <Route
                    path="/teacher/students"
                    element={<TeacherDashboard />}
                  />
                  <Route
                    path="/teacher/analytics"
                    element={<TeacherDashboard />}
                  />
                  <Route
                    path="/teacher/recommendations"
                    element={<TeacherDashboard />}
                  />
                  <Route
                    path="/teacher/assignments"
                    element={<TeacherDashboard />}
                  />
                  <Route
                    path="/teacher/reports"
                    element={<TeacherDashboard />}
                  />

                  {/* Parent */}
                  <Route
                    path="/parent/dashboard"
                    element={<ParentDashboard />}
                  />
                  <Route
                    path="/parent/progress"
                    element={<ParentDashboard />}
                  />
                  <Route path="/parent/report" element={<ParentDashboard />} />
                  <Route
                    path="/parent/recommendations"
                    element={<ParentDashboard />}
                  />

                  {/* Admin */}
                  <Route path="/admin/dashboard" element={<AdminDashboard />} />
                  <Route path="/admin/users" element={<AdminDashboard />} />
                  <Route path="/admin/models" element={<AdminDashboard />} />
                  <Route path="/admin/analytics" element={<AdminDashboard />} />
                  <Route path="/admin/security" element={<AdminDashboard />} />
                  <Route path="/admin/api" element={<AdminDashboard />} />

                  {/* Shared */}
                  <Route path="/settings" element={<SettingsPage />} />

                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </ErrorBoundary>
              <AIChat />
            </BrowserRouter>
          </ToastProvider>
        </ThemeProvider>
      </AuthProvider>
    </AccessibilityProvider>
  );
}

export default App;
