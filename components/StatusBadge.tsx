import { StyleSheet, Text, View } from "react-native";
import { colors } from "@/constants/colors";

type Type = "success" | "warning" | "danger" | "info";

export function StatusBadge({ label, type = "info" }: { label: string; type?: Type }) {
  const badgeColor =
    type === "success"
      ? colors.primary
      : type === "warning"
        ? colors.warning
        : type === "danger"
          ? colors.danger
          : colors.secondary;

  return (
    <View style={[styles.badge, { borderColor: badgeColor }]}>
      <View style={[styles.dot, { backgroundColor: badgeColor }]} />
      <Text style={[styles.text, { color: badgeColor }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    flexDirection: "row",
    alignItems: "center",
  },
  dot: { width: 7, height: 7, borderRadius: 4, marginRight: 7 },
  text: { fontSize: 11, fontWeight: "800", textTransform: "uppercase" },
});
