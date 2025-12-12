import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardLayout from './components/layout/DashboardLayout';
import DashboardHome from './pages/dashboard/DashboardHome';
import PropertiesPage from './pages/dashboard/PropertiesPage';
import TenantsPage from './pages/dashboard/TenantsPage';
import ContractsPage from './pages/dashboard/ContractsPage';
import PaymentsPage from './pages/dashboard/PaymentsPage';
import TicketsPage from './pages/dashboard/TicketsPage';
import OwnersPage from './pages/dashboard/OwnersPage';
import SettingsPage from './pages/dashboard/SettingsPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1a202c',
              color: '#fff',
            },
            success: {
              iconTheme: {
                primary: '#259B24',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#E84118',
                secondary: '#fff',
              },
            },
          }}
        />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="biens" element={<PropertiesPage />} />
            <Route path="locataires" element={<TenantsPage />} />
            <Route path="proprietaires" element={<OwnersPage />} />
            <Route path="contrats" element={<ContractsPage />} />
            <Route path="paiements" element={<PaymentsPage />} />
            <Route path="tickets" element={<TicketsPage />} />
            <Route path="parametres" element={<SettingsPage />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
