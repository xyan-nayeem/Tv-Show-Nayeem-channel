import { create } from 'zustand';

const useStore = create((set) => ({
  channels: [],
  setChannels: (newChannels) => set({ channels: newChannels }),
  activeChannel: null,
  setActiveChannel: (channel) => set({ activeChannel: channel }),
  isPlayerLoading: false,
  setPlayerLoading: (status) => set({ isPlayerLoading: status })
}));

export default useStore;