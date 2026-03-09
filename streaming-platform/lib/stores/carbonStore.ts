import { create } from 'zustand';
interface CarbonState {
  totalSaved: number;
  streamingTime: number;
}
export const useCarbonStore = create<CarbonState>((set) => ({
  totalSaved: 0,
  streamingTime: 0
}));