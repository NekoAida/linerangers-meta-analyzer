import React, { useEffect, useState } from 'react';
import { Ranger } from '../store/teamStore';
import { X, Loader, Shield, Sword, Gem } from 'lucide-react';

export default function RangerModal({ ranger, onClose }: { ranger: Ranger, onClose: () => void }) {
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/gears/recommend/${ranger.id}`)
      .then(res => res.json())
      .then(data => {
        setRecommendations(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [ranger.id]);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass-panel rounded-xl max-w-2xl w-full flex flex-col relative animate-in fade-in zoom-in duration-200">
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-white">
          <X size={24} />
        </button>
        
        <div className="p-6 border-b border-slate-700/50">
          <h2 className="text-2xl font-bold text-cyber-blue">{ranger.name}</h2>
          <div className="flex gap-4 text-sm mt-2 text-gray-300">
            <span className="bg-slate-800 px-2 py-1 rounded">Type: {ranger.type || 'Unknown'}</span>
            <span className="bg-slate-800 px-2 py-1 rounded">Element: {ranger.element || 'Unknown'}</span>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4 tracking-wider text-gray-200">RECOMMENDED GEARS</h3>
          
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader className="animate-spin text-cyber-blue" size={32} />
            </div>
          ) : recommendations ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <GearCard title="WEAPON" icon={<Sword size={20} />} gear={recommendations.weapon} color="border-red-500/30" />
              <GearCard title="ARMOR" icon={<Shield size={20} />} gear={recommendations.armor} color="border-blue-500/30" />
              <GearCard title="ACCESSORY" icon={<Gem size={20} />} gear={recommendations.accessory} color="border-yellow-500/30" />
            </div>
          ) : (
            <div className="text-center text-gray-400 py-8">No recommendations found.</div>
          )}
        </div>
      </div>
    </div>
  );
}

function GearCard({ title, icon, gear, color }: { title: string, icon: React.ReactNode, gear: any, color: string }) {
  if (!gear) return (
    <div className={`border border-dashed ${color} rounded-lg p-4 bg-slate-800/20 text-center opacity-50 flex flex-col items-center justify-center h-40`}>
       <span className="mb-2 text-gray-500">{icon}</span>
       <span className="text-xs font-bold text-gray-600">{title}</span>
       <span className="text-sm mt-1">Not Found</span>
    </div>
  );

  return (
    <div className={`border ${color} rounded-lg p-4 bg-slate-800/40 relative overflow-hidden group`}>
      <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity text-cyber-blue">
        {icon}
      </div>
      <h4 className="text-xs font-bold text-gray-400 tracking-wider mb-2">{title}</h4>
      <p className="font-semibold text-white truncate" title={gear.name}>{gear.name}</p>
      <div className="mt-4 flex flex-col gap-1">
        {gear.effects?.map((eff: any, i: number) => (
          <div key={i} className="text-xs flex justify-between border-t border-slate-700/50 pt-1 mt-1">
            <span className="text-gray-400 truncate pr-2">{eff.stat_name}</span>
            <span className="text-cyber-blue font-mono">{eff.max_value || eff.base_value || 0}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
