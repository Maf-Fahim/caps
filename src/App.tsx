import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import OrganizerDashboard from './pages/OrganizerDashboard';
import AttendeeDashboard from './pages/AttendeeDashboard';
import VolunteerDashboard from './pages/VolunteerDashboard';
import { ToastProvider } from './context/ToastContext';

function App() {
  return (
    <ToastProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/organizer" element={<OrganizerDashboard />} />
            <Route path="/attendee" element={<AttendeeDashboard />} />
            <Route path="/volunteer" element={<VolunteerDashboard />} />
          </Routes>
        </div>
      </Router>
    </ToastProvider>
  );
}

export default App;