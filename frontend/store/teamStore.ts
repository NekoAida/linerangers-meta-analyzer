import { create } from 'zustand';

export interface Ranger {
  id: number;
  name: string;
  element: string;
  type: string;
  mineral_cost: number;
  move_speed: number;
  attack_range: number;
}

interface TeamState {
  teamA: (Ranger | null)[];
  teamB: (Ranger | null)[];
  setSlot: (team: 'teamA' | 'teamB', index: number, ranger: Ranger | null) => void;
  clearSlot: (team: 'teamA' | 'teamB', index: number) => void;
  getTotalCost: () => number;
}

export const useTeamStore = create<TeamState>((set, get) => ({
  teamA: Array(5).fill(null),
  teamB: Array(5).fill(null),
  
  setSlot: (team, index, ranger) => set((state) => {
    const newTeam = [...state[team]];
    newTeam[index] = ranger;
    return { [team]: newTeam };
  }),
  
  clearSlot: (team, index) => set((state) => {
    const newTeam = [...state[team]];
    newTeam[index] = null;
    return { [team]: newTeam };
  }),
  
  getTotalCost: () => {
    const state = get();
    let cost = 0;
    state.teamA.forEach(r => { if (r) cost += (r.mineral_cost || 0); });
    state.teamB.forEach(r => { if (r) cost += (r.mineral_cost || 0); });
    return cost;
  }
}));
