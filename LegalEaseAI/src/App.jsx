import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';

function App() {
  const [view, setView] = useState('landing');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-[#f5f0e8]">
      {view === 'landing' ? (
        <LandingPage onExplore={() => setView('dashboard')} />
      ) : (
        <Dashboard onBack={() => setView('landing')} />
      )}
      
      <button 
        onClick={() => setView(view === 'landing' ? 'dashboard' : 'landing')}
        className="fixed bottom-8 right-8 z-[1000] bg-[#1a2540] border border-[#c9a84c]/30 text-[#c9a84c] px-6 py-3 rounded-full font-medium shadow-2xl hover:bg-[#243050] transition-all"
      >
        {view === 'landing' ? '⬛ View Dashboard' : '🏠 Back to Landing'}
      </button>
    </div>
  );
}

export default App;