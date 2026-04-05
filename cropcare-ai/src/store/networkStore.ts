import { create } from "zustand";
import type { NetworkQuality } from "../utils/network";

type NetworkStoreState = {
  isConnected: boolean;
  quality: NetworkQuality;
  setNetworkState: (payload: {
    isConnected: boolean;
    quality: NetworkQuality;
  }) => void;
};

export const useNetworkStore = create<NetworkStoreState>((set) => ({
  isConnected: true,
  quality: "unknown",
  setNetworkState: ({ isConnected, quality }) =>
    set({ isConnected, quality }),
}));