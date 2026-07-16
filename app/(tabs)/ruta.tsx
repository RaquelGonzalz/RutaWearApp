import { WatchFrame } from "@/components/WatchFrame";
import { WatchScreen } from "@/components/WatchScreen";
import { useTelemetry } from "@/context/TelemetryContext";
import { useAccelerometer } from "@/hooks/useAccelerometer";
import { useLocation } from "@/hooks/useLocation";
import { Ionicons } from "@expo/vector-icons";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function RouteScreen() {
  const location = useLocation();
  const motion = useAccelerometer();

  const {
    device,
    lastSentAt,
    telemetryError,
    sending,
    batteryLevel,
    sendCurrentTelemetry,
  } = useTelemetry();

  const send = async () => {
    if (!location.coords) {
      Alert.alert(
        "Ubicación no disponible",
        location.error ??
          "Activa la ubicación y concede el permiso."
      );
      return;
    }

    const ok = await sendCurrentTelemetry();

    Alert.alert(
      ok ? "Datos enviados" : "Error",
      ok
        ? "GPS, acelerómetro y batería se guardaron."
        : telemetryError ??
            "No fue posible enviar los datos."
    );
  };

  return (
    <View style={styles.page}>
      <WatchFrame>
        <WatchScreen
          title="Ruta y sensores"
          subtitle="Monitoreo del wearable"
        >
          <View style={styles.grid}>
            <Sensor
              icon="location"
              value={
                location.coords
                  ? "Activo"
                  : "Sin señal"
              }
              label="GPS"
              color="#3B82F6"
            />

            <Sensor
              icon="speedometer"
              value={
                motion.isAvailable
                  ? motion.isMoving
                    ? "Moviendo"
                    : "Quieto"
                  : "No disponible"
              }
              label="Acelerómetro"
              color="#F59E0B"
            />

            <Sensor
              icon="battery-half"
              value={`${batteryLevel}%`}
              label="Batería"
              color="#10B981"
            />

            <Sensor
              icon="watch"
              value={device?.code ?? "Sin asignar"}
              label="Dispositivo"
              color="#8B5CF6"
            />
          </View>

          <View style={styles.locationCard}>
            <Text style={styles.cardTitle}>
              Ubicación actual
            </Text>
            <Text style={styles.coords}>
              {location.coords
                ? `${location.coords.latitude.toFixed(
                    6
                  )}, ${location.coords.longitude.toFixed(
                    6
                  )}`
                : location.error ??
                  "Buscando ubicación..."}
            </Text>
          </View>

          {!!lastSentAt && (
            <Text style={styles.lastSent}>
              Último envío:{" "}
              {new Date(lastSentAt).toLocaleTimeString(
                "es-MX"
              )}
            </Text>
          )}

          <TouchableOpacity
            style={styles.button}
            onPress={send}
            disabled={sending}
          >
            <Ionicons
              name="cloud-upload-outline"
              size={18}
              color="#FFFFFF"
            />
            <Text style={styles.buttonText}>
              {sending ? "Enviando..." : "Enviar datos"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={location.refresh}
          >
            <Ionicons
              name="refresh-outline"
              size={17}
              color="#FFFFFF"
            />
            <Text style={styles.buttonText}>
              Actualizar ubicación
            </Text>
          </TouchableOpacity>

          <View style={styles.infoCard}>
            <Text style={styles.cardTitle}>
              Lecturas completas
            </Text>
            <Text style={styles.infoText}>
              Velocidad:{" "}
              {Math.max(
                0,
                location.coords?.speed ?? 0
              ).toFixed(2)}{" "}
              m/s
            </Text>
            <Text style={styles.infoText}>
              Precisión:{" "}
              {Math.round(
                location.coords?.accuracy ?? 0
              )}{" "}
              m
            </Text>
            <Text style={styles.infoText}>
              Magnitud: {motion.magnitude.toFixed(3)}
            </Text>
          </View>
        </WatchScreen>
      </WatchFrame>
    </View>
  );
}

function Sensor({
  icon,
  value,
  label,
  color,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  label: string;
  color: string;
}) {
  return (
    <View style={styles.sensorCard}>
      <Ionicons
        name={icon}
        size={26}
        color={color}
      />
      <Text
        style={styles.sensorValue}
        numberOfLines={1}
      >
        {value}
      </Text>
      <Text style={styles.sensorLabel}>
        {label}
      </Text>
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

  grid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  sensorCard: {
    width: "48%",
    height: 92,
    borderRadius: 17,
    backgroundColor: "#171717",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },

  sensorValue: {
    maxWidth: "92%",
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
    marginTop: 3,
  },

  sensorLabel: {
    color: "#7E8795",
    fontSize: 9,
  },

  locationCard: {
    width: "100%",
    marginTop: 7,
    borderRadius: 16,
    backgroundColor: "#111923",
    padding: 12,
  },

  infoCard: {
    width: "100%",
    marginTop: 10,
    borderRadius: 16,
    backgroundColor: "#111923",
    padding: 12,
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 5,
  },

  coords: {
    color: "#A8B4C2",
    fontSize: 10,
  },

  infoText: {
    color: "#A8B4C2",
    fontSize: 10,
    marginBottom: 4,
  },

  lastSent: {
    color: "#10B981",
    fontSize: 9,
    marginTop: 7,
  },

  button: {
    marginTop: 10,
    minWidth: 175,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#16833D",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 17,
  },

  secondaryButton: {
    marginTop: 8,
    minWidth: 175,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#252A33",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 17,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
    marginLeft: 7,
  },
});
