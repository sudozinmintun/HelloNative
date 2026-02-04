import { appTheme } from "@/constants/theme";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native";
import { Provider as PaperProvider } from "react-native-paper";


const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider theme={appTheme}>
        <SafeAreaView
          style={{
            flex: 1,
            backgroundColor: appTheme.colors.background,
          }}
        >
          <Stack>
            <Stack.Screen
              name="(main)"
              options={{ headerShown: false }}
            />
          </Stack>
        </SafeAreaView>
      </PaperProvider>
    </QueryClientProvider>
  );
}
