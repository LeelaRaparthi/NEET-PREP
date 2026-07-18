import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProgressProvider } from "./context/ProgressContext";
import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";
import ProtectedRoute from "./components/common/ProtectedRoute";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import SubjectDetail from "./pages/SubjectDetail";
import ChapterDetail from "./pages/ChapterDetail";
import QuizSetup from "./pages/QuizSetup";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";
import DailyQuiz from "./pages/DailyQuiz";
import QuizHistory from "./pages/QuizHistory";
import Performance from "./pages/Performance";
import BadgesPage from "./pages/BadgesPage";
import StreakCalendar from "./pages/StreakCalendar";
import Leaderboard from "./pages/Leaderboard";
import Profile from "./pages/Profile";
import PreviousNEET from "./pages/PreviousNEET";
import NCERTMaster from "./pages/NCERTMaster";
import AIGenerator from "./pages/AIGenerator";
import Admin from "./pages/Admin";

function AppShell({ children }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ProgressProvider>
        <BrowserRouter>
          <AppShell>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />

              <Route path="/subjects" element={<Subjects />} />
              <Route path="/subjects/:subjectId" element={<SubjectDetail />} />
              <Route
                path="/subjects/:subjectId/:classId/:chapterId"
                element={<ChapterDetail />}
              />

              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/quiz-setup"
                element={
                  <ProtectedRoute>
                    <QuizSetup />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/quiz"
                element={
                  <ProtectedRoute>
                    <Quiz />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/result/:quizId"
                element={
                  <ProtectedRoute>
                    <Result />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/daily-quiz"
                element={
                  <ProtectedRoute>
                    <DailyQuiz />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/history"
                element={
                  <ProtectedRoute>
                    <QuizHistory />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/performance"
                element={
                  <ProtectedRoute>
                    <Performance />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/badges"
                element={
                  <ProtectedRoute>
                    <BadgesPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/streak"
                element={
                  <ProtectedRoute>
                    <StreakCalendar />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/leaderboard"
                element={
                  <ProtectedRoute>
                    <Leaderboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/previous-neet"
                element={
                  <ProtectedRoute>
                    <PreviousNEET />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/ncert"
                element={
                  <ProtectedRoute>
                    <NCERTMaster />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/ai-generator"
                element={
                  <ProtectedRoute>
                    <AIGenerator />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute adminOnly>
                    <Admin />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AppShell>
        </BrowserRouter>
      </ProgressProvider>
    </AuthProvider>
  );
}
