import { useNetInfo } from "@react-native-community/netinfo";
import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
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
    <View style={{ flex: 1, paddingTop: 30, paddingBottom: 50 }}>
      <WebView
        source={{ uri: "https://www.xamidov.uz" }}
        startInLoadingState
        renderLoading={() => <ActivityIndicator size="large" />}
      />
    </View>
  );
}
