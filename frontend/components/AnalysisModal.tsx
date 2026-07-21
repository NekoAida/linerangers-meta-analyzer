import React from 'react';
import { X, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function AnalysisModal({ result, onClose }: { result: any, onClose: () => void }) {
  const isPerfect = result.flaws.length === 0;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="glass-panel rounded-xl max-w-2xl w-full flex flex-col relative animate-in slide-in-from-bottom-4 duration-300 border border-slate-700">
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-white">
          <X size={24} />
        </button>
        
        <div className="p-6 border-b border-slate-700/50 flex justify-between items-center bg-slate-900/50 rounded-t-xl">
          <h2 className="text-2xl font-bold text-white tracking-wider">TACTICAL ANALYSIS</h2>
          <div className="text-right">
            <span className="text-sm text-gray-400 uppercase">Score</span>
            <div className={`text-3xl font-mono font-bold ${result.score > 80 ? 'text-green-400' : result.score > 50 ? 'text-yellow-400' : 'text-alert-red'}`}>
              {result.score}
            </div>
          </div>
        </div>

        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {isPerfect ? (
            <div className="flex flex-col items-center justify-center py-12 text-green-400">
              <ShieldCheck size={64} className="mb-4" />
              <h3 className="text-xl font-bold mb-2">Flawless Composition!</h3>
              <p className="text-gray-400 text-center">Your team perfectly aligns with current Meta Archetypes.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold text-alert-red flex items-center mb-2">
                <AlertTriangle size={20} className="mr-2" /> VULNERABILITIES DETECTED
              </h3>
              {result.flaws.map((flaw: any, index: number) => (
                <div key={index} className="bg-red-950/30 border border-red-900/50 rounded-lg p-4">
                  <h4 className="text-red-400 font-bold mb-1">{flaw.issue}</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">{flaw.suggestion}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
