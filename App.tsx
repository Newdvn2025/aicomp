import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import RulesPage from './pages/RulesPage';
import AdminDashboard from './pages/AdminDashboard';
import StatusPage from './pages/StatusPage';
import ParticleBackground from './components/ParticleBackground';
import { LanguageProvider } from './contexts/LanguageContext';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <Router>
        <div className="flex flex-col min-h-screen font-sans text-slate-200 bg-slate-950">
          <ParticleBackground />
          <Navbar />
          <main className="flex-grow z-10">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/rules" element={<RulesPage />} />
              <Route path="/status" element={<StatusPage />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
};

export default App;