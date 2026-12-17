/**
 * EduAdapt AI - API Service Layer
 * Centralized API client using Axios for all backend interactions.
 * Falls back to mock data when the backend is not running.
 */
import axios from "axios";

// In production (nginx proxy), use relative path /api/v1.
// In local dev, use http://localhost:8000/api/v1 when the backend is running.
const API_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? "/api/v1" : "http://localhost:8000/api/v1")
).replace(/\/$/, "");

const client = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token to all requests if available
client.interceptors.request.use((config) => {
  const token = localStorage.getItem("eduadapt-token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors uniformly
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error(`API Error ${error.response.status}:`, error.response.data);
    } else if (error.request) {
      console.error("Backend unavailable — using mock data");
    }
    return Promise.reject(error);
  },
);

export const api = {
  // Auth
  async register(name: string, email: string, password: string, role: string) {
    const { data } = await client.post("/auth/register", {
      name,
      email,
      password,
      role,
    });
    if (data.access_token)
      localStorage.setItem("eduadapt-token", data.access_token);
    return data;
  },

  async login(email: string, password: string) {
    const { data } = await client.post("/auth/login", { email, password });
    if (data.access_token)
      localStorage.setItem("eduadapt-token", data.access_token);
    return data;
  },

  logout() {
    localStorage.removeItem("eduadapt-token");
  },

  // Students
  async getStudent(id: string) {
    const { data } = await client.get(`/students/${id}`);
    return data;
  },

  async getProfile(id: string) {
    const { data } = await client.get(`/students/${id}/profile`);
    return data;
  },

  async updateProfile(id: string, profileData: Record<string, unknown>) {
    const { data } = await client.put(`/students/${id}/profile`, profileData);
    return data;
  },

  async getProgress(id: string) {
    const { data } = await client.get(`/students/${id}/progress`);
    return data;
  },

  async getRecommendations(id: string) {
    const { data } = await client.get(`/students/${id}/recommendations`);
    return data;
  },

  async submitAssessment(id: string, score: number) {
    const { data } = await client.post(`/students/${id}/assessment`, null, {
      params: { score },
    });
    return data;
  },

  // AI - ML
  async mlPredict(features: number[]) {
    const { data } = await client.post("/ai/ml/predict", { features });
    return data;
  },

  async mlMetrics() {
    const { data } = await client.get("/ai/ml/metrics");
    return data;
  },

  async mlFeatureImportance() {
    const { data } = await client.get("/ai/ml/feature-importance");
    return data;
  },

  // AI - DL
  async dlPredict(features: number[]) {
    const { data } = await client.post("/ai/dl/predict", { features });
    return data;
  },

  async dlMetrics() {
    const { data } = await client.get("/ai/dl/metrics");
    return data;
  },

  async dlComparison() {
    const { data } = await client.get("/ai/dl/comparison");
    return data;
  },

  // AI - NLP
  async nlpAnalyze(text: string) {
    const { data } = await client.post("/ai/nlp/analyze", { text });
    return data;
  },

  // AI - SLM
  async explain(question: string, style?: string) {
    const { data } = await client.post("/ai/explain", { question, style });
    return data;
  },

  // AI - GenAI
  async generateContent(topic: string, preference: string, difficulty: string) {
    const { data } = await client.post("/ai/generate-content", {
      topic,
      preference,
      difficulty,
    });
    return data;
  },

  // AI - Agent
  async agentTutor(message: string, studentId?: string) {
    const { data } = await client.post("/ai/agent/tutor", {
      message,
      student_id: studentId,
    });
    return data;
  },

  // Analytics
  async getAnalytics(studentId: string) {
    const { data } = await client.get(`/analytics/${studentId}`);
    return data;
  },

  async getTeacherAnalytics() {
    const { data } = await client.get("/analytics/teacher/overview");
    return data;
  },

  async getSystemAnalytics() {
    const { data } = await client.get("/analytics/admin/system");
    return data;
  },
};
