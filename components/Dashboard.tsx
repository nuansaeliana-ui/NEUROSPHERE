
import React, { useState, useEffect } from 'react';
import { UserIdentity, TMData } from '../types';
import { 
  calculateTotalTM, 
  convertTMtoIDR, 
  formatCurrency, 
  formatTM 
} from '../services/tmService';
import { 
  Send, 
  Download, 
  Plus, 
  LogOut, 
  ShieldCheck, 
  Zap, 
  Clock,
  ExternalLink
} from 'lucide-react';

interface DashboardProps {
  user: UserIdentity;
  tmData: TMData;
  onLogout: () => void;
  onOpenCert: () => void;
  onTransaction: (type: 'SEND' | 'RECEIVE' | 'DEPOSIT', amount: number) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, tmData, onLogout, onOpenCert, onTransaction }) => {
  const [time, setTime] = useState(new Date());
  
  const totalTM = calculateTotalTM(tmData.enpe, tmData.luv, tmData.stable);
  const idrValue = convertTMtoIDR(totalTM);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 md:py-12 pb-32">
      {/* Header */}
      <div className="flex justify-between items-start mb-12">
        <div>
          <h2 className="text-xs uppercase tracking-[0.4em] text-emerald-500/60 mb-1">Vault Status</h2>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse"></div>
            <span className="text-sm font-bold tracking-widest uppercase">Secured</span>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="p-2 border border-red-500/30 text-red-500 hover:bg-red-500/10 transition-colors rounded-lg"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>

      {/* Living Aura Identity */}
      <div className="relative mb-12 flex flex-col items-center">
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
             {/* Complex Aura Animation */}
             <div className="w-48 h-48 border border-[#00ff88] rounded-full animate-[spin_10s_linear_infinite]"></div>
             <div className="absolute w-56 h-56 border border-[#00ff88]/40 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
        </div>
        
        <div className="relative z-10 w-40 h-40 rounded-full bg-gradient-to-br from-[#00ff88] to-emerald-950 flex items-center justify-center shadow-[0_0_60px_rgba(0,255,136,0.4)] transition-all duration-500 hover:scale-105">
          <div className="text-black text-center">
            <span className="text-[10px] font-bold uppercase tracking-tighter">Value Ratio</span>
            <div className="text-3xl font-black">{(totalTM/100).toFixed(1)}x</div>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">{formatTM(totalTM)}</h1>
          <p className="text-xl text-emerald-500/80 font-light mt-2">{formatCurrency(idrValue)}</p>
        </div>
      </div>

      {/* Info Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-emerald-950/20 border border-[#00ff88]/20 p-5 rounded-xl">
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="w-5 h-5 text-[#00ff88]" />
            <span className="text-xs uppercase tracking-widest font-bold">Identity Node</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-emerald-500/50">IID:</span>
              <span className="font-mono">{user.iid}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-emerald-500/50">Holder:</span>
              <span>{user.holder}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-emerald-500/50">Status:</span>
              <span className="text-[#00ff88]">{user.status}</span>
            </div>
          </div>
        </div>

        <div className="bg-emerald-950/20 border border-[#00ff88]/20 p-5 rounded-xl">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="w-5 h-5 text-[#00ff88]" />
            <span className="text-xs uppercase tracking-widest font-bold">Real-time Feed</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-emerald-500/50">Timestamp:</span>
              <span className="font-mono text-[10px]">{time.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-emerald-500/50">Session Hash:</span>
              <span className="font-mono text-[10px] truncate max-w-[100px]">{user.lastHash}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-emerald-500/50">Network:</span>
              <span className="text-[#00ff88] uppercase text-[10px]">Living-Net v4</span>
            </div>
          </div>
        </div>
      </div>

      {/* Asset Breakdown */}
      <div className="bg-emerald-950/10 border border-[#00ff88]/10 rounded-xl overflow-hidden mb-8">
        <div className="p-4 border-b border-[#00ff88]/10 bg-emerald-950/20">
            <span className="text-[10px] font-bold uppercase tracking-widest">Asset Composition</span>
        </div>
        <div className="p-4 space-y-4">
            {[
                { label: 'ENPE (Energy)', value: tmData.enpe, color: '#00ff88' },
                { label: 'LUV (Legacy)', value: tmData.luv, color: '#00cc66' },
                { label: 'STABLE (Eur-Ind)', value: tmData.stable, color: '#009944' }
            ].map((asset, idx) => (
                <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs">
                        <span>{asset.label}</span>
                        <span className="font-bold">{asset.value} TM</span>
                    </div>
                    <div className="w-full bg-black h-1.5 rounded-full overflow-hidden">
                        <div 
                            className="h-full rounded-full" 
                            style={{ 
                                width: `${(asset.value / totalTM) * 100}%`,
                                backgroundColor: asset.color,
                                boxShadow: `0 0 10px ${asset.color}44`
                            }}
                        ></div>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Certificate Link */}
      <div 
        onClick={onOpenCert}
        className="group relative cursor-pointer overflow-hidden rounded-xl border border-[#00ff88]/30 bg-gradient-to-r from-emerald-950/40 to-black p-6 transition-all hover:border-[#00ff88] hover:shadow-[0_0_20px_rgba(0,255,136,0.1)] mb-12"
      >
        <div className="absolute right-0 top-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
            <ExternalLink className="w-5 h-5" />
        </div>
        <div className="flex items-center gap-4">
            <div className="p-3 bg-[#00ff88]/10 rounded-lg">
                <ShieldCheck className="w-8 h-8 text-[#00ff88]" />
            </div>
            <div>
                <h4 className="text-lg font-bold">SOVEREIGN CERTIFICATE</h4>
                <p className="text-xs text-emerald-500/60 uppercase tracking-widest">NFT Walking Identity & Metadata</p>
            </div>
        </div>
      </div>

      {/* Persistent Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-black/80 backdrop-blur-md border-t border-[#00ff88]/20 z-40">
        <div className="max-w-2xl mx-auto grid grid-cols-3 gap-4">
            <button 
                onClick={() => onTransaction('SEND', 50)}
                className="flex flex-col items-center justify-center p-3 bg-red-950/20 border border-red-500/20 rounded-xl hover:bg-red-500/20 transition-all group"
            >
                <Send className="w-6 h-6 text-red-500 group-hover:-translate-y-1 transition-transform" />
                <span className="text-[10px] mt-1 font-bold tracking-tighter uppercase">Send</span>
            </button>
            <button 
                onClick={() => onTransaction('RECEIVE', 100)}
                className="flex flex-col items-center justify-center p-3 bg-emerald-950/20 border border-[#00ff88]/20 rounded-xl hover:bg-[#00ff88]/20 transition-all group"
            >
                <Download className="w-6 h-6 text-[#00ff88] group-hover:translate-y-1 transition-transform" />
                <span className="text-[10px] mt-1 font-bold tracking-tighter uppercase">Receive</span>
            </button>
            <button 
                onClick={() => onTransaction('DEPOSIT', 500)}
                className="flex flex-col items-center justify-center p-3 bg-blue-950/20 border border-blue-500/20 rounded-xl hover:bg-blue-500/20 transition-all group"
            >
                <Plus className="w-6 h-6 text-blue-500 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] mt-1 font-bold tracking-tighter uppercase">Deposit</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
