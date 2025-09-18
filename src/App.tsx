import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import ChatInterface from './components/ChatInterface';
import { ThemeProvider } from './hooks/useTheme';

function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'chat'>('landing');

  const handleStartChat = () => {
    setCurrentView('chat');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen transition-all duration-500">
        {currentView === 'landing' ? (
          <LandingPage onStartChat={handleStartChat} />
        ) : (
          <ChatInterface onBackToLanding={handleBackToLanding} />
        )}
      </div>
    </ThemeProvider>
  );
}

export default App;