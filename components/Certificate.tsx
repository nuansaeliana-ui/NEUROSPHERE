
import React from 'react';
import { UserIdentity, TMData } from '../types';
import { calculateTotalTM, formatTM } from '../services/tmService';
import { ChevronLeft, Award, QrCode, ShieldCheck } from 'lucide-react';

interface CertificateProps {
  user: UserIdentity;
  tmData: TMData;
  onBack: () => void;
}

const Certificate: React.FC<CertificateProps> = ({ user, tmData, onBack }) => {
  const totalTM = calculateTotalTM(tmData.enpe, tmData.luv, tmData.stable);

  return (
    <div className="min-h-screen bg-black p-6 animate-[fadeIn_0.5s_ease-out]">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-[#00ff88]/60 hover:text-[#00ff88] transition-colors mb-8"
      >
        <ChevronLeft className="w-5 h-5" />
        <span className="text-sm font-bold tracking-widest uppercase">Return to Vault</span>
      </button>

      <div className="max-w-md mx-auto relative">
        {/* Certificate Card */}
        <div className="bg-[#111] border-2 border-[#00ff88] p-8 rounded-3xl relative overflow-hidden shadow-[0_0_50px_rgba(0,255,136,0.2)]">
          {/* Watermark Background */}
          <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
            <Award className="w-64 h-64 text-[#00ff88]" />
          </div>

          <div className="relative z-10">
            <div className="flex justify-between items-start mb-12">
              <div className="p-2 border border-[#00ff88] rounded-lg">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <div className="text-right">
                <h3 className="text-xs font-black tracking-[0.2em] mb-1">NEUROSPHERE</h3>
                <p className="text-[8px] opacity-60 uppercase tracking-widest">Sovereign Asset Certificate</p>
              </div>
            </div>

            <div className="space-y-12">
              <div className="text-center">
                <p className="text-[10px] uppercase tracking-[0.4em] opacity-50 mb-4">Certified Holder</p>
                <h2 className="text-2xl font-black tracking-tight underline decoration-[#00ff88] decoration-2 underline-offset-8">
                  {user.holder}
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-[8px] uppercase tracking-[0.3em] opacity-50 mb-2">Unique Identity</p>
                  <p className="font-mono text-xs">{user.iid}</p>
                </div>
                <div>
                  <p className="text-[8px] uppercase tracking-[0.3em] opacity-50 mb-2">Trust Metric Value</p>
                  <p className="font-bold text-[#00ff88]">{formatTM(totalTM)}</p>
                </div>
              </div>

              <div className="pt-8 border-t border-[#00ff88]/20">
                <div className="flex justify-between items-end">
                  <div className="space-y-4">
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.3em] opacity-50 mb-1">Verification Hash</p>
                      <p className="font-mono text-[9px] break-all max-w-[180px]">{user.lastHash}</p>
                    </div>
                    <div>
                        <p className="text-[8px] uppercase tracking-[0.3em] opacity-50 mb-1">Status</p>
                        <span className="px-2 py-0.5 border border-[#00ff88] text-[9px] font-bold rounded uppercase">
                            {user.status}
                        </span>
                    </div>
                  </div>
                  <div className="bg-white p-2 rounded-lg">
                    <QrCode className="w-16 h-16 text-black" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-[8px] mt-8 text-emerald-900 uppercase tracking-[0.5em]">
          Endorsed by NeuroSphere Decentralized Ledger v.0.9
        </p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default Certificate;
