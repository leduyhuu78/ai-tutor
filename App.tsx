
import React, { useState } from 'react';
import SetupScreen from './components/SetupScreen';
import ChatScreen from './components/ChatScreen';
import { type TutorConfig } from './types';

const App: React.FC = () => {
  const [tutorConfig, setTutorConfig] = useState<TutorConfig | null>(null);

  const handleSetupComplete = (config: TutorConfig) => {
    setTutorConfig(config);
  };

  const handleReset = () => {
    setTutorConfig(null);
  }

  return (
    <div className="bg-gray-100 min-h-screen font-sans text-gray-800">
      <div className="container mx-auto p-4 h-screen flex flex-col">
        {tutorConfig ? (
          <ChatScreen config={tutorConfig} onReset={handleReset} />
        ) : (
          <SetupScreen onSetupComplete={handleSetupComplete} />
        )}
      </div>
    </div>
  );
};

export default App;
