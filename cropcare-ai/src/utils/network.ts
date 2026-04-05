import NetInfo, { NetInfoState } from "@react-native-community/netinfo";

export type NetworkQuality = "poor" | "moderate" | "good" | "unknown";

export type NetworkState = {
  isConnected: boolean;
  isInternetReachable: boolean;
  quality: NetworkQuality;
};

function mapQuality(state: NetInfoState): NetworkQuality {
  const cellularGeneration = state.details && "cellularGeneration" in state.details
    ? state.details.cellularGeneration
    : null;

  if (!state.isConnected) return "poor";
  if (!state.isInternetReachable) return "poor";

  if (cellularGeneration === "2g") return "poor";
  if (cellularGeneration === "3g") return "moderate";
  if (cellularGeneration === "4g" || cellularGeneration === "5g") return "good";

  return "good";
}

export async function getNetworkState(): Promise<NetworkState> {
  try {
    const state = await NetInfo.fetch();

    return {
      isConnected: !!state.isConnected,
      isInternetReachable: !!state.isInternetReachable,
      quality: mapQuality(state),
    };
  } catch {
    return {
      isConnected: true,
      isInternetReachable: true,
      quality: "unknown",
    };
  }
}

export function subscribeToNetworkChanges(
  callback: (state: NetworkState) => void
): () => void {
  const unsubscribe = NetInfo.addEventListener((state) => {
    callback({
      isConnected: !!state.isConnected,
      isInternetReachable: !!state.isInternetReachable,
      quality: mapQuality(state),
    });
  });

  return unsubscribe;
}

export function getNetworkMessage(quality: NetworkQuality): string {
  switch (quality) {
    case "poor":
      return "⚠️ Slow internet connection";
    case "moderate":
      return "📶 Moderate network";
    case "good":
      return "✅ Good internet connection";
    case "unknown":
    default:
      return "🌐 Checking network...";
  }
}