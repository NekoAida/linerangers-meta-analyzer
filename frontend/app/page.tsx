"use client";
import React, { useState, useEffect } from 'react';
import { useTeamStore, Ranger } from '../store/teamStore';
import { Search, ShieldAlert } from 'lucide-react';
import RangerModal from '../components/RangerModal';
import AnalysisModal from '../components/AnalysisModal';

export default function Home() {
  const [rangers, setRangers] = useState<Ranger[]>([]);
  const [search, setSearch] = useState("");
  const [draggedRanger, setDraggedRanger] = useState<Ranger | null>(null);
  const [selectedRanger, setSelectedRanger] = useState<Ranger | null>(null);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  
  const teamA = useTeamStore((state) => state.teamA);
  const teamB = useTeamStore((state) => state.teamB);
  const setSlot = useTeamStore((state) => state.setSlot);
  const getTotalCost = useTeamStore((state) => state.getTotalCost);

  useEffect(() => {
    // Fetch rangers from backend API
    fetch('/api/rangers')
      .then(res => res.json())
      .then(data => setRangers(data))
      .catch(err => console.error("Failed to fetch rangers", err));
  }, []);

  const handleDragStart = (e: React.DragEvent, ranger: Ranger) => {
    setDraggedRanger(ranger);
  };

  const handleDrop = (e: React.DragEvent, team: 'teamA' | 'teamB', index: number) => {
    e.preventDefault();
    if (draggedRanger) {
      setSlot(team, index, draggedRanger);
      setDraggedRanger(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const analyzeTeam = async () => {
    const allRangers = [...teamA, ...teamB].filter(r => r !== null).map(r => r!.id);
    if (allRangers.length === 0) return;
    
    try {
      const res = await fetch('/api/team/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rangers: allRangers })
      });
      const data = await res.json();
      setAnalysisResult(data);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredRangers = rangers.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen p-6 flex flex-col md:flex-row gap-6">
      
      {/* Left Panel: Ranger Roster */}
      <div className="w-full md:w-1/3 glass-panel rounded-xl p-4 flex flex-col h-[90vh]">
        <h2 className="text-xl font-bold text-cyber-blue mb-4 flex items-center">
          <ShieldAlert className="mr-2" /> Ranger Roster
        </h2>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search rangers..." 
            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none focus:border-cyber-blue"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="overflow-y-auto flex-1 grid grid-cols-3 gap-2 pr-2">
          {filteredRangers.map(ranger => (
            <div 
              key={ranger.id}
              draggable
              onDragStart={(e) => handleDragStart(e, ranger)}
              className="bg-slate-800/80 border border-slate-700 hover:border-cyber-blue rounded p-2 text-center cursor-move text-xs flex flex-col items-center transition-colors"
            >
              <div className="w-12 h-12 bg-slate-700 rounded-full mb-2 flex items-center justify-center font-bold text-cyber-blue">
                {ranger.name.charAt(0)}
              </div>
              <span className="truncate w-full">{ranger.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel: Tactical Board */}
      <div className="w-full md:w-2/3 flex flex-col gap-6 h-[90vh]">
        <div className="glass-panel rounded-xl p-6 flex-1 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white tracking-wider">TACTICAL COMMAND CENTER</h2>
            <div className="text-right">
              <span className="text-sm text-gray-400 uppercase tracking-widest">Total Cost</span>
              <div className="text-2xl font-mono text-cyber-blue font-bold">{getTotalCost()}</div>
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-8 justify-center">
            {/* Team A */}
            <div>
              <h3 className="text-lg text-cyber-blue mb-3 font-semibold">TEAM A (Primary)</h3>
              <div className="flex gap-4">
                {teamA.map((slot, index) => (
                  <div 
                    key={`A-${index}`}
                    onDrop={(e) => handleDrop(e, 'teamA', index)}
                    onDragOver={handleDragOver}
                    onClick={() => slot && setSelectedRanger(slot)}
                    className={`flex-1 aspect-square rounded-lg border-2 border-dashed ${slot ? 'border-cyber-blue bg-blue-900/20 cursor-pointer hover:bg-blue-900/40' : 'border-slate-700 bg-slate-800/30'} flex flex-col items-center justify-center transition-all`}
                  >
                    {slot ? (
                      <>
                         <div className="w-16 h-16 bg-slate-700 rounded-full mb-2 flex items-center justify-center font-bold text-cyber-blue text-2xl">
                          {slot.name.charAt(0)}
                        </div>
                        <span className="text-xs text-center px-1 font-semibold">{slot.name}</span>
                      </>
                    ) : (
                      <span className="text-slate-600 text-sm">Empty</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Team B */}
            <div>
              <h3 className="text-lg text-cyber-blue mb-3 font-semibold">TEAM B (Secondary)</h3>
              <div className="flex gap-4">
                {teamB.map((slot, index) => (
                  <div 
                    key={`B-${index}`}
                    onDrop={(e) => handleDrop(e, 'teamB', index)}
                    onDragOver={handleDragOver}
                    onClick={() => slot && setSelectedRanger(slot)}
                    className={`flex-1 aspect-square rounded-lg border-2 border-dashed ${slot ? 'border-cyber-blue bg-blue-900/20 cursor-pointer hover:bg-blue-900/40' : 'border-slate-700 bg-slate-800/30'} flex flex-col items-center justify-center transition-all`}
                  >
                     {slot ? (
                      <>
                         <div className="w-16 h-16 bg-slate-700 rounded-full mb-2 flex items-center justify-center font-bold text-cyber-blue text-2xl">
                          {slot.name.charAt(0)}
                        </div>
                        <span className="text-xs text-center px-1 font-semibold">{slot.name}</span>
                      </>
                    ) : (
                      <span className="text-slate-600 text-sm">Empty</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button 
              onClick={analyzeTeam}
              className="alert-button px-6 py-3 rounded-lg font-bold tracking-wider flex items-center"
            >
              <ShieldAlert className="mr-2" size={20} /> ANALYZE TACTICAL FLAWS
            </button>
          </div>
        </div>
      </div>
      
      {selectedRanger && <RangerModal ranger={selectedRanger} onClose={() => setSelectedRanger(null)} />}
      {analysisResult && <AnalysisModal result={analysisResult} onClose={() => setAnalysisResult(null)} />}
    </div>
  );
}
