
import React, { useState } from 'react';
import { Lock, Cpu, Fingerprint } from 'lucide-react';

interface AuthProps {
  onLogin: () => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    // Simulate auth check
    setTimeout(() => {
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-950/20 via-black to-black">
      <div className="w-full max-w-md bg-black/40 border border-[#00ff88]/30 p-8 rounded-2xl backdrop-blur-xl shadow-[0_0_40px_rgba(0,255,136,0.1)]">
        <div className="flex justify-center mb-8">
          <div className="p-4 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20">
            <Cpu className="w-12 h-12 text-[#00ff88]" />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-center mb-2 tracking-tight">SOVEREIGN ACCESS</h2>
        <p className="text-center text-sm text-emerald-500/60 mb-8 uppercase tracking-widest">Digital Kedaulatan Nation</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-[#00ff88]/60 ml-1">Universal Identity Email</label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="founder@neurosphere.id"
                className="w-full bg-black/60 border border-[#00ff88]/30 rounded-lg py-3 px-4 pl-12 text-[#00ff88] focus:border-[#00ff88] focus:ring-1 focus:ring-[#00ff88] transition-all outline-none placeholder:text-emerald-900"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00ff88]/40" />
            </div>
          </div>

          <button
            type="submit"
            disabled={isVerifying}
            className="w-full bg-[#00ff88] hover:bg-[#00ffbb] text-black font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-transform active:scale-95 disabled:opacity-50"
          >
            {isVerifying ? (
              <span className="animate-pulse">VERIFYING IID...</span>
            ) : (
              <>
                <Fingerprint className="w-5 h-5" />
                ENTER THE VAULT
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-[10px] text-emerald-900 uppercase tracking-[0.3em]">Authorized Personnel Only</p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
