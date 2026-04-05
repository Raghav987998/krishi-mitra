import { useEffect } from "react";
import { useNetworkStore } from "../store/networkStore";
import { getNetworkState, subscribeToNetworkChanges } from "../utils/network";

export function useNetworkStatus() {
  const { isConnected, quality, setNetworkState } = useNetworkStore();

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    const init = async () => {
      const state = await getNetworkState();

      setNetworkState({
        isConnected: state.isConnected,
        quality: state.quality,
      });

      unsubscribe = subscribeToNetworkChanges((nextState) => {
        setNetworkState({
          isConnected: nextState.isConnected,
          quality: nextState.quality,
        });
      });
    };

    init();

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [setNetworkState]);

  return {
    isConnected,
    quality,
  };
}