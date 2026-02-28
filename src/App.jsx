import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout/Layout';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import AdminTrainers from './pages/AdminTrainers';
import AdminClients from './pages/AdminClients';
import AdminSystemHealth from './pages/AdminSystemHealth';
import TrainerDashboard from './pages/TrainerDashboard';
import TrainerScan from './pages/TrainerScan';
import ClientDashboard from './pages/ClientDashboard';
import ClientSettings from './pages/ClientSettings';
import ErrorBoundary from './components/ErrorBoundary';

// Loading component with inline styles
const LoadingScreen = () => (
  <div style={{
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0f172a'
  }}>
    <div style={{
      width: '48px',
      height: '48px',
      border: '4px solid rgba(16, 185, 129, 0.2)',
      borderTopColor: '#10b981',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }}></div>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// Dashboard Router based on role
const DashboardRouter = () => {
  const { user } = useAuth();

  switch (user?.role) {
    case 'ADMIN':
      return <AdminDashboard />;
    case 'TRAINER':
      return <TrainerDashboard />;
    case 'CLIENT':
      return <ClientDashboard />;
    default:
      return <Navigate to="/login" replace />;
  }
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={
            <ProtectedRoute>
              <ErrorBoundary>
                <Layout />
              </ErrorBoundary>
            </ProtectedRoute>
          }>
            {/* Base Dashboard Route */}
            <Route path="/" element={<DashboardRouter />} />

            {/* Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            <Route path="/admin/trainers" element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminTrainers />
              </ProtectedRoute>
            } />
            <Route path="/admin/clients" element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminClients />
              </ProtectedRoute>
            } />
            <Route path="/admin/system-health" element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminSystemHealth />
              </ProtectedRoute>
            } />
            <Route path="/admin/*" element={<Navigate to="/admin" replace />} />

            {/* Trainer Routes */}
            <Route path="/trainer" element={
              <ProtectedRoute allowedRoles={['TRAINER']}>
                <TrainerDashboard />
              </ProtectedRoute>
            } />
            <Route path="/trainer/clients" element={
              <ProtectedRoute allowedRoles={['TRAINER']}>
                <TrainerDashboard />
              </ProtectedRoute>
            } />
            <Route path="/trainer/scan" element={
              <ProtectedRoute allowedRoles={['TRAINER']}>
                <TrainerScan />
              </ProtectedRoute>
            } />
            <Route path="/trainer/*" element={<Navigate to="/trainer" replace />} />

            {/* Client Routes */}
            <Route path="/client" element={
              <ProtectedRoute allowedRoles={['CLIENT']}>
                <ClientDashboard />
              </ProtectedRoute>
            } />

            {/* Settings & Profile Routing (Available to All, but acts as Client Settings for now) */}
            <Route path="/settings" element={
              <ProtectedRoute>
                <ClientSettings />
              </ProtectedRoute>
            } />

            {/* Catch-all for client sub-routes to avoid redirect loop to login */}
            <Route path="/client/*" element={<Navigate to="/client" replace />} />
          </Route>

          {/* Global Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
