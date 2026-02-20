'use client';

import { useState } from 'react';
import { Header } from './Header';
import { ChatInterface } from './chat/ChatInterface';
import { Dashboard } from './dashboard/Dashboard';
import { Analytics } from './analytics/Analytics';
import { Schemes } from './schemes/Schemes';
import { Profile } from './profile/Profile';

interface MainAppProps {
  userProfile: any;
  onLogout: () => void;
}

export function MainApp({ userProfile, onLogout }: MainAppProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'dashboard' | 'analytics' | 'schemes' | 'profile'>('chat');

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        userProfile={userProfile} 
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onLogout={onLogout}
      />
      
      <main className="flex-1 p-4">
        {activeTab === 'chat' && <ChatInterface userProfile={userProfile} />}
        {activeTab === 'dashboard' && <Dashboard userProfile={userProfile} />}
        {activeTab === 'analytics' && <Analytics userProfile={userProfile} />}
        {activeTab === 'schemes' && <Schemes userProfile={userProfile} />}
        {activeTab === 'profile' && <Profile userProfile={userProfile} />}
      </main>
    </div>
  );
}