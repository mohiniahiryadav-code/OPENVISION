import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

import HomePage from './pages/HomePage';
import ExploreProjectsPage from './pages/ExploreProjectsPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import HardwareLabPage from './pages/HardwareLabPage';
import Esp32SetupPage from './pages/Esp32SetupPage';
import LiveDashboardPage from './pages/LiveDashboardPage';
import AiVisionLabPage from './pages/AiVisionLabPage';
import DocumentationPage from './pages/DocumentationPage';
import CodePlaygroundPage from './pages/CodePlaygroundPage';
import LearningHubPage from './pages/LearningHubPage';
import CommunityPage from './pages/CommunityPage';
import ContributePage from './pages/ContributePage';
import AboutPage from './pages/AboutPage';
import ProfilePage from './pages/ProfilePage';
import AuthPage from './pages/AuthPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <BrowserRouter>
            <div className="min-h-screen flex flex-col bg-ov-bg text-ov-text">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/projects" element={<ExploreProjectsPage />} />
                  <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
                  <Route path="/hardware" element={<HardwareLabPage />} />
                  <Route path="/esp32-setup" element={<Esp32SetupPage />} />
                  <Route path="/dashboard" element={<LiveDashboardPage />} />
                  <Route path="/ai-lab" element={<AiVisionLabPage />} />
                  <Route path="/docs" element={<DocumentationPage />} />
                  <Route path="/playground" element={<CodePlaygroundPage />} />
                  <Route path="/learn" element={<LearningHubPage />} />
                  <Route path="/community" element={<CommunityPage />} />
                  <Route path="/contribute" element={<ContributePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/auth" element={<AuthPage />} />
                  <Route path="/settings" element={<SettingsPage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </BrowserRouter>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
