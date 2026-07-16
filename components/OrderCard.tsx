import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/constants/colors";
import { DeliveryOrder } from "@/types";
import { StatusBadge } from "./StatusBadge";

export function OrderCard({ order }: { order: DeliveryOrder }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.label}>Folio</Text>
          <Text style={styles.id}>{order.id}</Text>
        </View>
        <StatusBadge label={order.status} type={order.status === "Entregado" ? "success" : "warning"} />
      </View>

      <Info icon="person-outline" text={order.customer} />
      <Info icon="location-outline" text={order.address} />
      <Info icon="call-outline" text={order.phone} />
      <Info icon="time-outline" text={`${order.etaMinutes} minutos estimados`} />
      <Info icon="cube-outline" text={order.description} />
    </View>
  );
}

function Info({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
  return (
    <View style={styles.row}>
      <Ionicons name={icon} size={17} color={colors.primary} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    borderRadius: 24,
    backgroundColor: colors.surfaceLight,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  label: { color: colors.textMuted, fontSize: 10 },
  id: { color: colors.text, fontSize: 21, fontWeight: "800" },
  row: { flexDirection: "row", alignItems: "center", marginVertical: 6 },
  text: { flex: 1, color: colors.text, fontSize: 12, marginLeft: 9 },
});
