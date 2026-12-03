import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PublicLayout } from './components/layout/PublicLayout';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { ForgotPassword } from './pages/ForgotPassword';
import { Dashboard } from './pages/Dashboard';
import { Chat } from './pages/Chat';
import { WorkspaceMode } from './pages/WorkspaceMode';
import { History } from './pages/History';
import { SavedResponses } from './pages/SavedResponses';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { NotFound } from './pages/NotFound';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { ROUTES } from './constants/routes';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 flex flex-col"
      >
        <Routes location={location}>
          {/* Landing Page (/) */}
          <Route path={ROUTES.HOME} element={<Landing />} />

          {/* Public Authentication Routes (Preserved) */}
          <Route
            path={ROUTES.LOGIN}
            element={
              <PublicLayout>
                <Login />
              </PublicLayout>
            }
          />
          <Route
            path={ROUTES.SIGNUP}
            element={
              <PublicLayout>
                <Signup />
              </PublicLayout>
            }
          />
          <Route
            path={ROUTES.FORGOT_PASSWORD}
            element={
              <PublicLayout>
                <ForgotPassword />
              </PublicLayout>
            }
          />

          {/* Protected Workspace Routes (Milestone 03 — Dashboard SaaS Shell) */}
          <Route
            path={ROUTES.DASHBOARD}
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Dashboard />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.CHAT}
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Chat />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.HISTORY}
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <History />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.PROFILE}
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Profile />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.SETTINGS}
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Settings />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.WRITING_STUDIO}
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <WorkspaceMode mode="writing" />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.CODING_ASSISTANT}
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <WorkspaceMode mode="coding" />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.LEARNING_SPACE}
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <WorkspaceMode mode="learning" />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.SAVED_RESPONSES}
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <SavedResponses />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* Fallback 404 page */}
          <Route
            path="*"
            element={
              <PublicLayout>
                <NotFound />
              </PublicLayout>
            }
          />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <BrowserRouter>
          <AnimatedRoutes />
        </BrowserRouter>
      </AuthProvider>
    </MotionConfig>
  );
}

export default App;
