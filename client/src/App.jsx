import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import EventsCarousel from './components/EventsCarousel';
import CommitteesSection from './components/CommitteesSection';
import SubcommitteeDetails from './components/SubcommitteeDetails';
import DepartmentDetails from './components/DepartmentDetails';
import DepartmentsSection from './components/DepartmentsSection';
import ExecutivePanel from './components/ExecutivePanel';
import DigitalHub from './components/DigitalHub';
import ConductedPrograms from './components/ConductedPrograms';
import UnionIntro from './components/UnionIntro';
import Records from './pages/Records';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import CreateEvent from './pages/admin/CreateEvent';
import MyEvents from './pages/admin/MyEvents';
import CommitteeProfile from './pages/admin/CommitteeProfile';
import ManageUsers from './pages/admin/ManageUsers';
import Settings from './pages/admin/Settings';
import AdminRoute from './components/admin/AdminRoute';
import DashboardLayout from './components/admin/DashboardLayout';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';

import { useState, useEffect } from 'react';
import api from './utils/api';
import BackgroundEffects from './components/BackgroundEffects';

function Home() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await api.get('/events');
        if (res.data.success) {
          setEvents(res.data.data);
        }
      } catch (error) {
        console.error("Error fetching homepage events:", error);
      }
    };
    fetchEvents();
  }, []);

  return (
    <>
      <BackgroundEffects />
      <Navbar />
      <HeroSection />
      <UnionIntro />
      <EventsCarousel events={events} />
      <CommitteesSection />
      <DepartmentsSection />
      <ConductedPrograms />
      <DigitalHub />
      <ExecutivePanel />
      <Footer />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#0f172a',
              color: '#fff',
              borderRadius: '1rem',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              padding: '16px 24px',
              fontSize: '14px',
              fontWeight: '600',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
              backdropFilter: 'blur(8px)',
            },
            success: {
              iconTheme: {
                primary: '#0ea5e9',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            }
          }}
        />
        <div className="w-full min-h-screen">
          <Routes>
            {/* Public Routes - Shared Layout with Navbar/Footer */}
            <Route path="/" element={<Home />} />
            <Route path="/committee/:committeeId" element={<><Navbar /><SubcommitteeDetails /><Footer /></>} />
            <Route path="/department/:id" element={<><Navbar /><DepartmentDetails /><Footer /></>} />
            <Route path="/login" element={<AdminLogin />} />
            <Route path="/records" element={<><Navbar /><Records /><Footer /></>} />

            {/* Protected Admin Routes - Using DashboardLayout */}
            <Route element={<AdminRoute />}>
              <Route path="/admin" element={<DashboardLayout />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="my-events" element={<MyEvents />} />
                <Route path="create-event" element={<CreateEvent />} />
                <Route path="committee/profile" element={<CommitteeProfile />} />
                <Route path="users" element={<ManageUsers />} />
                <Route path="settings" element={<Settings />} />
                {/* Fallback for /admin to /admin/dashboard */}
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
              </Route>
            </Route>
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
