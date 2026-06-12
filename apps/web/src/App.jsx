import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import ScrollToTop from './components/ScrollToTop';
import { LanguageProvider } from './contexts/LanguageContext.jsx';
import { AuthProvider } from './contexts/AuthContext.jsx';
import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage.jsx';
import PricingPage from './pages/PricingPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx';
import OTPVerificationPage from './pages/OTPVerificationPage.jsx';
import ImageResizerPage from './pages/ImageResizerPage.jsx';
import UserDashboard from './pages/UserDashboard.jsx';
import UserProfilePage from './pages/UserProfilePage.jsx';
import MagazineLibraryPage from './pages/MagazineLibraryPage.jsx';
import DownloadsPage from './pages/DownloadsPage.jsx';
import AdminPanel from './pages/AdminPanel.jsx';

function App() {
  return (
    <Router>
      <LanguageProvider>
        <AuthProvider>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/otp-verification" element={<OTPVerificationPage />} />
            <Route path="/image-resizer" element={<ImageResizerPage />} />
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/profile" element={<UserProfilePage />} />
            <Route path="/magazines" element={<MagazineLibraryPage />} />
            <Route path="/downloads" element={<DownloadsPage />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
          <Toaster />
        </AuthProvider>
      </LanguageProvider>
    </Router>
  );
}

export default App;