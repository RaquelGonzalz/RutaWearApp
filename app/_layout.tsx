import { AuthProvider } from "@/context/AuthContext";
import { DeliveryProvider } from "@/context/DeliveryContext";
import { NotificationProvider } from "@/context/NotificationContext";
import { TelemetryProvider } from "@/context/TelemetryContext";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <AuthProvider>
      <DeliveryProvider>
        <TelemetryProvider>
          <NotificationProvider>
            <StatusBar style="light" />

            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: {
                  backgroundColor: "#000000",
                },
                animation: "fade",
              }}
            />
          </NotificationProvider>
        </TelemetryProvider>
      </DeliveryProvider>
    </AuthProvider>
  );
}
