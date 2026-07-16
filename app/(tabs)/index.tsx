import { WatchAppIcon } from "@/components/WatchAppIcon";
import { WatchFrame } from "@/components/WatchFrame";
import { useAuth } from "@/context/AuthContext";
import { useNotifications } from "@/context/NotificationContext";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function WatchMenuScreen() {
  const { user } = useAuth();
  const { unreadCount } = useNotifications();

  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString("es-MX", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };

    update();

    const timer = setInterval(update, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <WatchFrame>
        <View style={styles.menuScreen}>
          <Text style={styles.time}>{time}</Text>

          <Text style={styles.greeting}>
            Hola, {user?.name ?? "Repartidor"}
          </Text>

          <View style={styles.menuGrid}>
            <View style={styles.row}>
              <WatchAppIcon
                title="Pedido"
                icon="cube"
                color="#F43F5E"
                size="medium"
                onPress={() =>
                  router.push("/(tabs)/pedido")
                }
              />

              <WatchAppIcon
                title="Ruta"
                icon="navigate"
                color="#3B82F6"
                size="large"
                onPress={() =>
                  router.push("/(tabs)/ruta")
                }
              />

              <WatchAppIcon
                title="Avisos"
                icon={
                  unreadCount > 0
                    ? "notifications"
                    : "notifications-outline"
                }
                color="#8B5CF6"
                size="medium"
                onPress={() =>
                  router.push(
                    "/(tabs)/notificaciones"
                  )
                }
              />
            </View>

            <View style={styles.row}>
              <WatchAppIcon
                title="Perfil"
                icon="person"
                color="#F97316"
                size="small"
                onPress={() =>
                  router.push("/(tabs)/perfil")
                }
              />

              <WatchAppIcon
                title="Historial"
                icon="time"
                color="#10B981"
                size="medium"
                onPress={() =>
                  router.push("/historial")
                }
              />

              <WatchAppIcon
                title="Estado"
                icon="pulse"
                color="#EC4899"
                size="small"
                onPress={() =>
                  router.push("/(tabs)/ruta")
                }
              />
            </View>

            <View style={styles.row}>
              <WatchAppIcon
                title="Batería"
                icon="battery-half"
                color="#14B8A6"
                size="small"
                onPress={() =>
                  router.push("/(tabs)/perfil")
                }
              />

              <WatchAppIcon
                title="Entregas"
                icon="checkmark-done-circle"
                color="#22C55E"
                size="medium"
                onPress={() =>
                  router.push("/historial")
                }
              />

              <WatchAppIcon
                title="Cerrar"
                icon="power"
                color="#EF4444"
                size="small"
                onPress={() =>
                  router.push("/(tabs)/perfil")
                }
              />
            </View>
          </View>
        </View>
      </WatchFrame>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flexGrow: 1,
    minHeight: "100%",
    backgroundColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
    paddingVertical: 6,
  },

  menuScreen: {
    flex: 1,
    width: "100%",
    paddingTop: 27,
    paddingHorizontal: 20,
    paddingBottom: 25,
    alignItems: "center",
  },

  time: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
  },

  greeting: {
    color: "#92A0B2",
    fontSize: 10,
    marginTop: 2,
    marginBottom: 9,
  },

  menuGrid: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },

  row: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
});
