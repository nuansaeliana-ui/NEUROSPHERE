
import React, { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Certificate from './components/Certificate';
import { AppState, UserIdentity, TMData } from './types';
import { generateSovereignHash } from './services/tmService';

const App: React.FC = () => {
  const [view, setView] = useState<AppState>(AppState.SPLASH);
  const [user, setUser] = useState<UserIdentity>({
    iid: 'IID-N2M20E127',
    holder: 'INDIE-Founder',
    status: 'Active Sovereign',
    lastHash: '0x776f8821a92'
  });
  const [tmData, setTmData] = useState<TMData>({
    enpe: 500,
    luv: 350,
    stable: 420
  });

  useEffect(() => {
    // Handle splash screen timeout
    if (view === AppState.SPLASH) {
      const timer = setTimeout(() => {
        setView(AppState.AUTH);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [view]);

  const handleLogin = () => {
    setView(AppState.DASHBOARD);
  };

  const handleLogout = () => {
    setView(AppState.AUTH);
  };

  const openCertificate = () => {
    setView(AppState.CERTIFICATE);
  };

  const closeCertificate = () => {
    setView(AppState.DASHBOARD);
  };

  const handleTransaction = (type: 'SEND' | 'RECEIVE' | 'DEPOSIT', amount: number) => {
    const newHash = generateSovereignHash(`${type}-${amount}`);
    setUser(prev => ({ ...prev, lastHash: newHash }));
    
    setTmData(prev => {
      const multiplier = type === 'SEND' ? -1 : 1;
      return { ...prev, stable: prev.stable + (amount * multiplier) };
    });

    alert(`${type} Success!\nHash: ${newHash}`);
  };

  return (
    <div className="min-h-screen bg-black text-[#00ff88] overflow-hidden">
      {view === AppState.SPLASH && <SplashScreen />}
      
      {view === AppState.AUTH && (
        <Auth onLogin={handleLogin} />
      )}
      
      {view === AppState.DASHBOARD && (
        <Dashboard 
          user={user} 
          tmData={tmData} 
          onLogout={handleLogout} 
          onOpenCert={openCertificate}
          onTransaction={handleTransaction}
        />
      )}
      
      {view === AppState.CERTIFICATE && (
        <Certificate user={user} tmData={tmData} onBack={closeCertificate} />
      )}
    </div>
  );
};

export default App;
