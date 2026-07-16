import { WatchFrame } from "@/components/WatchFrame";
import { WatchScreen } from "@/components/WatchScreen";
import { useDelivery } from "@/context/DeliveryContext";
import { OrderStatus } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const flow: OrderStatus[] = [
  "Asignado",
  "Aceptado",
  "En camino",
  "Llegué",
  "Entregado",
];

export default function OrderScreen() {
  const {
    currentOrder,
    updateCurrentOrderStatus,
    orderError,
  } = useDelivery();

  if (!currentOrder) {
    return (
      <View style={styles.page}>
        <WatchFrame>
          <WatchScreen title="Pedido actual">
            <View style={styles.empty}>
              <Ionicons
                name="cube-outline"
                size={44}
                color="#F43F5E"
              />
              <Text style={styles.emptyTitle}>
                Sin pedido
              </Text>
              <Text style={styles.emptyText}>
                No hay entregas activas.
              </Text>
            </View>
          </WatchScreen>
        </WatchFrame>
      </View>
    );
  }

  const index = flow.indexOf(currentOrder.status);

  const nextStatus =
    flow[Math.min(index + 1, flow.length - 1)];

  const changeStatus = async () => {
    if (currentOrder.status === "Entregado") {
      Alert.alert(
        "Pedido finalizado",
        "Este pedido ya fue entregado."
      );
      return;
    }

    const ok =
      await updateCurrentOrderStatus(nextStatus);

    if (!ok) {
      Alert.alert(
        "No se pudo actualizar",
        orderError ??
          "Verifica la conexión con el servidor."
      );
    }
  };

  return (
    <View style={styles.page}>
      <WatchFrame>
        <WatchScreen
          title="Pedido actual"
          subtitle={currentOrder.id}
        >
          <View style={styles.detailCard}>
            <Row
              icon="person-outline"
              text={currentOrder.customer}
            />
            <Row
              icon="location-outline"
              text={currentOrder.address}
            />
            <Row
              icon="call-outline"
              text={currentOrder.phone}
            />
            <Row
              icon="cube-outline"
              text={currentOrder.description}
            />
          </View>

          <View style={styles.statusCard}>
            <Text style={styles.statusLabel}>
              ESTADO
            </Text>
            <Text style={styles.status}>
              {currentOrder.status}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={changeStatus}
            activeOpacity={0.75}
          >
            <Ionicons
              name="checkmark-circle-outline"
              size={18}
              color="#FFFFFF"
            />
            <Text style={styles.buttonText}>
              {currentOrder.status === "Entregado"
                ? "Pedido finalizado"
                : `Marcar ${nextStatus}`}
            </Text>
          </TouchableOpacity>

          <View style={styles.extraCard}>
            <Text style={styles.extraTitle}>
              Información adicional
            </Text>
            <Text style={styles.extraText}>
              Tiempo estimado:{" "}
              {currentOrder.etaMinutes} minutos
            </Text>
            <Text style={styles.extraText}>
              Prioridad: {currentOrder.priority}
            </Text>
            <Text style={styles.extraText}>
              Desliza hacia abajo para consultar
              toda la información.
            </Text>
          </View>
        </WatchScreen>
      </WatchFrame>
    </View>
  );
}

function Row({
  icon,
  text,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
}) {
  return (
    <View style={styles.row}>
      <Ionicons
        name={icon}
        size={17}
        color="#F43F5E"
      />
      <Text style={styles.rowText}>{text}</Text>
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

  detailCard: {
    width: "100%",
    borderRadius: 18,
    backgroundColor: "#171717",
    padding: 13,
    borderWidth: 1,
    borderColor: "#282828",
  },

  row: {
    minHeight: 34,
    flexDirection: "row",
    alignItems: "center",
  },

  rowText: {
    flex: 1,
    color: "#E7E7E7",
    fontSize: 11,
    lineHeight: 15,
    marginLeft: 9,
  },

  statusCard: {
    marginTop: 10,
    alignItems: "center",
  },

  statusLabel: {
    color: "#727B88",
    fontSize: 9,
    letterSpacing: 1,
  },

  status: {
    color: "#FBBF24",
    fontSize: 18,
    fontWeight: "800",
  },

  button: {
    marginTop: 10,
    minWidth: 185,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#16833D",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
    marginLeft: 7,
  },

  extraCard: {
    width: "100%",
    marginTop: 12,
    borderRadius: 16,
    backgroundColor: "#101820",
    padding: 12,
  },

  extraTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 6,
  },

  extraText: {
    color: "#8FA0B4",
    fontSize: 10,
    lineHeight: 15,
    marginBottom: 3,
  },

  empty: {
    flex: 1,
    minHeight: 220,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "800",
    marginTop: 8,
  },

  emptyText: {
    color: "#7E8795",
    fontSize: 10,
    marginTop: 4,
  },
});
