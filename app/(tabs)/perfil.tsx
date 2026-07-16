import { WatchFrame } from "@/components/WatchFrame";
import { WatchScreen } from "@/components/WatchScreen";
import { useAuth } from "@/context/AuthContext";
import { useTelemetry } from "@/context/TelemetryContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { device, batteryLevel, lastSentAt } =
    useTelemetry();

  const closeSession = async () => {
    await logout();
    router.replace("/login");
  };

  return (
    <View style={styles.page}>
      <WatchFrame>
        <WatchScreen
          title="Mi perfil"
          subtitle="Información del repartidor"
        >
          <View style={styles.avatar}>
            <Ionicons
              name="person"
              size={42}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.role}>Repartidor</Text>

          <View style={styles.infoCard}>
            <Row
              icon="mail-outline"
              label="Correo"
              value={user?.email ?? ""}
            />
            <Row
              icon="watch-outline"
              label="Dispositivo"
              value={device?.code ?? "Sin asignar"}
            />
            <Row
              icon="battery-half-outline"
              label="Batería"
              value={`${batteryLevel}%`}
            />
            <Row
              icon="wifi-outline"
              label="Estado"
              value={
                device?.connected
                  ? "En línea"
                  : "Conectado desde app"
              }
            />
          </View>

          {!!lastSentAt && (
            <View style={styles.extraCard}>
              <Text style={styles.extraTitle}>
                Última sincronización
              </Text>
              <Text style={styles.extraText}>
                {new Date(lastSentAt).toLocaleString(
                  "es-MX"
                )}
              </Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.logout}
            onPress={closeSession}
          >
            <Ionicons
              name="power"
              size={18}
              color="#FFFFFF"
            />
            <Text style={styles.logoutText}>
              Cerrar sesión
            </Text>
          </TouchableOpacity>
        </WatchScreen>
      </WatchFrame>
    </View>
  );
}

function Row({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.row}>
      <Ionicons
        name={icon}
        size={20}
        color="#3B82F6"
      />
      <View style={styles.rowText}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
  },

  avatar: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: "#F97316",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.18)",
  },

  name: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
    marginTop: 8,
  },

  role: {
    color: "#7E8795",
    fontSize: 10,
    marginBottom: 10,
  },

  infoCard: {
    width: "100%",
    borderRadius: 18,
    backgroundColor: "#171717",
    padding: 12,
  },

  row: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
  },

  rowText: {
    flex: 1,
    marginLeft: 10,
  },

  label: {
    color: "#6F7885",
    fontSize: 9,
  },

  value: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 1,
  },

  extraCard: {
    width: "100%",
    marginTop: 10,
    borderRadius: 16,
    backgroundColor: "#111923",
    padding: 12,
  },

  extraTitle: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
  },

  extraText: {
    color: "#8FA0B4",
    fontSize: 10,
    marginTop: 4,
  },

  logout: {
    marginTop: 12,
    minWidth: 170,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#DC2626",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  logoutText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
    marginLeft: 7,
  },
});
