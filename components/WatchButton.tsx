import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/constants/colors";

type Variant = "primary" | "secondary" | "danger";

interface Props {
  title: string;
  icon?: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  disabled?: boolean;
  variant?: Variant;
  style?: ViewStyle;
}

export function WatchButton({
  title,
  icon = "arrow-forward-outline",
  onPress,
  disabled = false,
  variant = "primary",
  style,
}: Props) {
  const background =
    variant === "danger"
      ? colors.danger
      : variant === "secondary"
        ? colors.surfaceLight
        : colors.primary;

  const textColor = variant === "primary" || variant === "danger" ? "#06111D" : colors.text;

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: background }, disabled && styles.disabled, style]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.82}
    >
      <Ionicons name={icon} size={20} color={textColor} />
      <Text style={[styles.text, { color: textColor }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    minHeight: 50,
    borderRadius: 25,
    marginTop: 10,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    paddingHorizontal: 18,
  },
  text: { fontSize: 14, fontWeight: "800", marginLeft: 8 },
  disabled: { opacity: 0.45 },
});
