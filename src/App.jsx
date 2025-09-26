import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';

// Auth Components
import LandingPage from './components/auth/LandingPage';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Main App Components
import HomeScreen from './components/HomeScreen';
import VideoPlayer from './components/VideoPlayer';
import VideoUpload from './components/VideoUpload';

import './styles/App.css';
import './App.css';

const App = () => {
  const videoOptions = {
    cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'demo'
  };

  return (
    <Router>
      <AuthProvider>
        <div className="app">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/register" element={<RegisterForm />} />
            
            {/* Protected Routes */}
            <Route 
              path="/browse" 
              element={
                <ProtectedRoute>
                  <HomeScreen videoOptions={videoOptions} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/watch/:id" 
              element={
                <ProtectedRoute>
                  <div className="watch-page">
                    <VideoPlayer 
                      publicId="samples/elephants"
                      cloudName={videoOptions.cloudName}
                      className="fullscreen-player"
                    />
                  </div>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/upload" 
              element={
                <ProtectedRoute>
                  <VideoUpload />
                </ProtectedRoute>
              } 
            />
            
            {/* Redirect unknown routes */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
};

export default App;
