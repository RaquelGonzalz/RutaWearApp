import { WatchFrame } from "@/components/WatchFrame";
import { WatchScreen } from "@/components/WatchScreen";
import { useNotifications } from "@/context/NotificationContext";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function NotificationsScreen() {
  const {
    notifications,
    unreadCount,
    notificationError,
    markAsRead,
  } = useNotifications();

  return (
    <View style={styles.page}>
      <WatchFrame>
        <WatchScreen
          title="Notificaciones"
          subtitle={`${unreadCount} sin leer`}
        >
          {!!notificationError && (
            <Text style={styles.errorText}>
              {notificationError}
            </Text>
          )}

          {notifications.length === 0 ? (
            <View style={styles.empty}>
              <Ionicons
                name="notifications-off-outline"
                size={42}
                color="#657184"
              />
              <Text style={styles.emptyTitle}>
                Sin avisos
              </Text>
              <Text style={styles.emptyText}>
                Las notificaciones enviadas desde
                la web aparecerán aquí.
              </Text>
            </View>
          ) : (
            notifications.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.card,
                  !item.read && styles.unreadCard,
                ]}
                onPress={() =>
                  void markAsRead(item.id)
                }
                activeOpacity={0.75}
              >
                <View style={styles.iconBox}>
                  <Ionicons
                    name={
                      item.type === "route"
                        ? "navigate"
                        : item.type === "order"
                          ? "cube"
                          : item.type === "alert"
                            ? "warning"
                            : "chatbubble"
                    }
                    size={20}
                    color="#FFFFFF"
                  />
                </View>

                <View style={styles.content}>
                  <Text style={styles.cardTitle}>
                    {item.title}
                  </Text>
                  <Text style={styles.message}>
                    {item.message}
                  </Text>
                  <Text style={styles.time}>
                    {item.time}
                  </Text>
                </View>

                {!item.read && (
                  <View style={styles.dot} />
                )}
              </TouchableOpacity>
            ))
          )}
        </WatchScreen>
      </WatchFrame>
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

  card: {
    width: "100%",
    minHeight: 74,
    borderRadius: 17,
    backgroundColor: "#171717",
    borderWidth: 1,
    borderColor: "#272727",
    padding: 11,
    marginBottom: 9,
    flexDirection: "row",
    alignItems: "center",
  },

  unreadCard: {
    borderColor: "#8B5CF6",
  },

  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#8B5CF6",
    alignItems: "center",
    justifyContent: "center",
  },

  content: {
    flex: 1,
    marginLeft: 9,
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },

  message: {
    color: "#A6AFBC",
    fontSize: 10,
    lineHeight: 14,
    marginTop: 2,
  },

  time: {
    color: "#697382",
    fontSize: 8,
    marginTop: 4,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#8B5CF6",
  },

  errorText: {
    color: "#F87171",
    fontSize: 9,
    marginBottom: 8,
  },

  empty: {
    minHeight: 230,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 8,
  },

  emptyText: {
    maxWidth: 210,
    color: "#7E8795",
    fontSize: 10,
    textAlign: "center",
    marginTop: 4,
  },
});
