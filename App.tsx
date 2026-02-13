
import React, { useState, useEffect } from 'react';
import { Heart, Flower, Sparkles } from 'lucide-react';
import ValentineInvitation from './components/ValentineInvitation';
import LoveCard from './components/LoveCard';
import FloatingBackground from './components/FloatingBackground';

const App: React.FC = () => {
  const [hasAccepted, setHasAccepted] = useState<boolean>(false);
  const [showInvitation, setShowInvitation] = useState<boolean>(false);

  // Fade in animation on mount
  useEffect(() => {
    const timer = setTimeout(() => setShowInvitation(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleAccept = () => {
    setHasAccepted(true);
  };

  const handleReset = () => {
    setHasAccepted(false);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center p-4 bg-rose-50">
      <FloatingBackground />
      
      <div className={`transition-all duration-1000 transform ${showInvitation ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        {!hasAccepted ? (
          <ValentineInvitation onAccept={handleAccept} />
        ) : (
          <LoveCard onReset={handleReset} />
        )}
      </div>

      {/* Decorative corner accents */}
      <div className="fixed top-4 left-4 text-rose-300">
        <Heart size={32} className="animate-pulse" />
      </div>
      <div className="fixed bottom-4 right-4 text-rose-300">
        <Flower size={32} className="animate-bounce" />
      </div>
    </div>
  );
};

export default App;
