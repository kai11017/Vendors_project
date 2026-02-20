'use client';

import { useState, useEffect } from 'react';
import { AuthScreen } from '@/components/auth/AuthScreen';
import { MainApp } from '@/components/main/MainApp';
import { LoadingScreen } from '@/components/ui/LoadingScreen';

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    // Check for existing session
    const checkAuth = async () => {
      const session = localStorage.getItem('vendorwise_session');
      if (session) {
        try {
          const profile = JSON.parse(localStorage.getItem('vendorwise_profile') || '');
          setUserProfile(profile);
          setIsAuthenticated(true);
        } catch (error) {
          localStorage.removeItem('vendorwise_session');
          localStorage.removeItem('vendorwise_profile');
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const handleAuthSuccess = (profile: any) => {
    setUserProfile(profile);
    setIsAuthenticated(true);
    localStorage.setItem('vendorwise_session', 'true');
    localStorage.setItem('vendorwise_profile', JSON.stringify(profile));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserProfile(null);
    localStorage.removeItem('vendorwise_session');
    localStorage.removeItem('vendorwise_profile');
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return <AuthScreen onAuthSuccess={handleAuthSuccess} />;
  }

  return <MainApp userProfile={userProfile} onLogout={handleLogout} />;
}