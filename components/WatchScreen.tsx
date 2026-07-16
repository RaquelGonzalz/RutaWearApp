import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { PropsWithChildren } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface Props extends PropsWithChildren {
  title: string;
  subtitle?: string;
  showBack?: boolean;
}

export function WatchScreen({
  title,
  subtitle,
  showBack = true,
  children,
}: Props) {
  const goToMenu = () => {
    router.replace("/(tabs)");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {showBack ? (
          <TouchableOpacity
            style={styles.backButton}
            onPress={goToMenu}
            activeOpacity={0.75}
            hitSlop={{
              top: 12,
              bottom: 12,
              left: 12,
              right: 12,
            }}
          >
            <Ionicons
              name="grid-outline"
              size={19}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        ) : (
          <View style={styles.backSpace} />
        )}

        <View style={styles.headerText}>
          <Text style={styles.title}>
            {title}
          </Text>

          {!!subtitle && (
            <Text style={styles.subtitle}>
              {subtitle}
            </Text>
          )}
        </View>

        <View style={styles.backSpace} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled
        bounces
        overScrollMode="never"
        scrollEventThrottle={16}
      >
        {children}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    paddingTop: 24,
    paddingHorizontal: 22,
    paddingBottom: 18,
  },

  header: {
    width: "100%",
    minHeight: 46,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#171717",
    borderWidth: 1,
    borderColor: "#2A2A2A",
    zIndex: 10,
    elevation: 10,
  },

  backSpace: {
    width: 38,
    height: 38,
  },

  headerText: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 5,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "800",
    textAlign: "center",
  },

  subtitle: {
    color: "#7E8795",
    fontSize: 9,
    marginTop: 2,
    textAlign: "center",
  },

  scroll: {
    width: "100%",
    flex: 1,
  },

  content: {
    width: "100%",
    alignItems: "center",
    paddingBottom: 40,
  },
});