import { useNetInfo } from "@react-native-community/netinfo";
import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

export default function HomeScreen() {
  const netInfo = useNetInfo();

  useEffect(() => {
    if (netInfo.isConnected === false) {
      router.replace("/offline");
    }
  }, [netInfo.isConnected]);

  if (netInfo.isConnected === false) {
    return null;
  }

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
      <WebView
        source={{ uri: "https://e-murojaat.netlify.app" }}
        startInLoadingState
        renderLoading={() => <ActivityIndicator size="large" />}
      />
    </SafeAreaView>
  );
}
