import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/constants/colors";

interface Props {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value: string;
  detail: string;
  active?: boolean;
}

export function SensorCard({ icon, title, value, detail, active = false }: Props) {
  return (
    <View style={styles.card}>
      <View style={[styles.icon, active && styles.iconActive]}>
        <Ionicons name={icon} size={22} color={active ? "#06111D" : colors.textMuted} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.value} numberOfLines={1}>{value}</Text>
        <Text style={styles.detail} numberOfLines={2}>{detail}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: colors.surfaceLight,
    borderRadius: 22,
    padding: 13,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  iconActive: { backgroundColor: colors.primary },
  content: { flex: 1, marginLeft: 11 },
  title: { color: colors.textMuted, fontSize: 11 },
  value: { color: colors.text, fontSize: 15, fontWeight: "800", marginTop: 2 },
  detail: { color: colors.textMuted, fontSize: 10, marginTop: 3 },
});
