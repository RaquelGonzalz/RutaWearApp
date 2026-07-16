import { Ionicons } from "@expo/vector-icons";
import { router, usePathname } from "expo-router";
import { StyleSheet, TouchableOpacity, View } from "react-native";

const items = [
  { path: "/(tabs)", icon: "home-outline", activeIcon: "home" },
  { path: "/(tabs)/pedido", icon: "cube-outline", activeIcon: "cube" },
  { path: "/(tabs)/ruta", icon: "navigate-outline", activeIcon: "navigate" },
  { path: "/(tabs)/notificaciones", icon: "notifications-outline", activeIcon: "notifications" },
  { path: "/(tabs)/perfil", icon: "person-outline", activeIcon: "person" },
] as const;

export function WatchNav() {
  const pathname = usePathname();
  const isActive = (path: string) => path === "/(tabs)"
    ? pathname === "/" || pathname === "/(tabs)" || pathname === "/index"
    : pathname.includes(path.replace("/(tabs)", ""));

  return (
    <View pointerEvents="box-none" style={styles.container}>
      <View style={styles.nav}>
        {items.map((item) => {
          const active = isActive(item.path);
          return (
            <TouchableOpacity
              key={item.path}
              activeOpacity={0.72}
              hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}
              style={[styles.button, active && styles.activeButton]}
              onPress={() => router.replace(item.path)}
            >
              <Ionicons name={active ? item.activeIcon : item.icon} size={active ? 21 : 19} color={active ? "#FF4A4A" : "#78869C"} />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: "absolute", left: 18, right: 18, bottom: 10, height: 50, alignItems: "center", justifyContent: "center", zIndex: 50, elevation: 50 },
  nav: { width: "100%", maxWidth: 310, height: 50, borderRadius: 25, backgroundColor: "rgba(5,5,5,0.98)", borderWidth: 1, borderColor: "#292929", flexDirection: "row", alignItems: "center", justifyContent: "space-around", paddingHorizontal: 8 },
  button: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center" },
  activeButton: { backgroundColor: "#351719", borderWidth: 1, borderColor: "#6A292E" },
});
