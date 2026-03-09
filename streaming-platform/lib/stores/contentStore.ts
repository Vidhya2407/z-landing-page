import { create } from 'zustand';  
  
interface ContentState {  
  currentlyPlaying: any;  
  playlist: any[];  
  setCurrentlyPlaying: (content: any) => void;  
  addToPlaylist: (content: any) => void;  
}  
  
export const useContentStore = create<ContentState>((set) => ({  
  currentlyPlaying: null,  
  playlist: [],  
  setCurrentlyPlaying: (content) => set({ currentlyPlaying: content }),  
  addToPlaylist: (content) => set((state) => ({ playlist: [...state.playlist, content] }))  
}));