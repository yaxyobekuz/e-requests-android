import { ActivityIndicator, View } from "react-native";
import { WebView } from "react-native-webview";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1 }}>
      <WebView
        source={{ uri: "https://www.domaineasy.com/buy-domain/pineapple.com" }}
        startInLoadingState
        renderLoading={() => <ActivityIndicator size="large" />}
      />
    </View>
  );
}
