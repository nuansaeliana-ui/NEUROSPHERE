
import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black transition-opacity duration-1000">
      <div className="relative">
        {/* Glowing Aura behind logo */}
        <div className="absolute inset-0 bg-[#00ff88] blur-[80px] opacity-20 rounded-full animate-pulse"></div>
        
        <div className="relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-[0.2em] animate-[pulse_2s_infinite]">
            NEUROSPHERE
          </h1>
          <div className="mt-8 space-y-2 opacity-0 animate-[fadeIn_1s_ease-out_forwards_1s]">
            <p className="text-xl tracking-[0.5em] font-light">IDENTITY</p>
            <p className="text-xl tracking-[0.5em] font-light">VALUE</p>
            <p className="text-xl tracking-[0.5em] font-light">SOVEREIGNTY</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 w-full text-center opacity-0 animate-[fadeIn_1s_ease-out_forwards_2s]">
        <div className="inline-block w-48 h-[1px] bg-gradient-to-r from-transparent via-[#00ff88] to-transparent"></div>
        <p className="text-xs mt-4 tracking-widest text-emerald-500">INITIALIZING SOVEREIGN ACCESS...</p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
