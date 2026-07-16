import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  size?: "small" | "medium" | "large";
  onPress: () => void;
}

export function WatchAppIcon({
  title,
  icon,
  color,
  size = "medium",
  onPress,
}: Props) {
  const iconSize =
    size === "large" ? 34 : size === "small" ? 24 : 29;

  const bubbleSize =
    size === "large" ? 76 : size === "small" ? 54 : 64;

  return (
    <TouchableOpacity
      style={styles.item}
      onPress={onPress}
      activeOpacity={0.75}
      hitSlop={5}
    >
      <View
        style={[
          styles.bubble,
          {
            width: bubbleSize,
            height: bubbleSize,
            borderRadius: bubbleSize / 2,
            backgroundColor: color,
          },
        ]}
      >
        <Ionicons
          name={icon}
          size={iconSize}
          color="#FFFFFF"
        />
      </View>

      <Text
        style={styles.label}
        numberOfLines={1}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 5,
    marginVertical: 4,
  },

  bubble: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.20)",
    shadowColor: "#000000",
    shadowOpacity: 0.45,
    shadowRadius: 8,
    elevation: 8,
  },

  label: {
    maxWidth: 78,
    color: "#DDE7F2",
    fontSize: 9,
    marginTop: 4,
    textAlign: "center",
  },
});
