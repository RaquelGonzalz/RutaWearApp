import { WatchFrame } from "@/components/WatchFrame";
import { WatchScreen } from "@/components/WatchScreen";
import { useDelivery } from "@/context/DeliveryContext";
import { Ionicons } from "@expo/vector-icons";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function HistoryScreen() {
  const { history } = useDelivery();

  return (
    <View style={styles.page}>
      <WatchFrame>
        <WatchScreen
          title="Historial"
          subtitle="Entregas realizadas"
        >
          {history.length === 0 ? (
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIcon}>
                <Ionicons
                  name="time-outline"
                  size={38}
                  color="#10B981"
                />
              </View>

              <Text style={styles.emptyTitle}>
                Sin entregas
              </Text>

              <Text style={styles.emptyText}>
                Las entregas completadas aparecerán
                en esta sección.
              </Text>
            </View>
          ) : (
            <View style={styles.list}>
              {history.map((item) => (
                <View
                  key={item.id}
                  style={styles.card}
                >
                  <View style={styles.iconContainer}>
                    <Ionicons
                      name="checkmark-done"
                      size={21}
                      color="#FFFFFF"
                    />
                  </View>

                  <View style={styles.cardContent}>
                    <View style={styles.cardHeader}>
                      <Text style={styles.orderId}>
                        {item.id}
                      </Text>

                      <View style={styles.statusBadge}>
                        <Text style={styles.statusText}>
                          Entregado
                        </Text>
                      </View>
                    </View>

                    <View style={styles.infoRow}>
                      <Ionicons
                        name="location-outline"
                        size={14}
                        color="#10B981"
                      />

                      <Text
                        style={styles.address}
                        numberOfLines={2}
                      >
                        {item.address}
                      </Text>
                    </View>

                    <View style={styles.infoRow}>
                      <Ionicons
                        name="calendar-outline"
                        size={14}
                        color="#718096"
                      />

                      <Text style={styles.date}>
                        {item.completedAt}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}

              <View style={styles.summaryCard}>
                <Ionicons
                  name="analytics-outline"
                  size={22}
                  color="#3B82F6"
                />

                <View style={styles.summaryText}>
                  <Text style={styles.summaryTitle}>
                    Total de entregas
                  </Text>

                  <Text style={styles.summaryValue}>
                    {history.length}
                  </Text>
                </View>
              </View>
            </View>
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

  list: {
    width: "100%",
  },

  card: {
    width: "100%",
    minHeight: 92,
    borderRadius: 18,
    backgroundColor: "#171717",
    borderWidth: 1,
    borderColor: "#282828",

    flexDirection: "row",
    alignItems: "center",

    padding: 12,
    marginBottom: 10,
  },

  iconContainer: {
    width: 43,
    height: 43,
    borderRadius: 22,

    backgroundColor: "#16833D",

    alignItems: "center",
    justifyContent: "center",
  },

  cardContent: {
    flex: 1,
    marginLeft: 10,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  orderId: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },

  statusBadge: {
    borderRadius: 10,
    backgroundColor: "#153C30",
    paddingHorizontal: 8,
    paddingVertical: 3,
  },

  statusText: {
    color: "#4ADE80",
    fontSize: 8,
    fontWeight: "800",
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  address: {
    flex: 1,
    color: "#C5CFDC",
    fontSize: 10,
    lineHeight: 14,
    marginLeft: 6,
  },

  date: {
    color: "#768294",
    fontSize: 9,
    marginLeft: 6,
  },

  summaryCard: {
    width: "100%",
    minHeight: 70,
    borderRadius: 17,

    backgroundColor: "#111B28",

    flexDirection: "row",
    alignItems: "center",

    paddingHorizontal: 15,
    marginTop: 2,
  },

  summaryText: {
    flex: 1,
    marginLeft: 10,
  },

  summaryTitle: {
    color: "#8290A3",
    fontSize: 10,
  },

  summaryValue: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "800",
    marginTop: 1,
  },

  emptyContainer: {
    minHeight: 260,
    width: "100%",

    alignItems: "center",
    justifyContent: "center",
  },

  emptyIcon: {
    width: 76,
    height: 76,
    borderRadius: 38,

    backgroundColor: "#112A24",

    alignItems: "center",
    justifyContent: "center",
  },

  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "800",
    marginTop: 10,
  },

  emptyText: {
    maxWidth: 210,

    color: "#7E8795",
    fontSize: 10,
    lineHeight: 15,

    textAlign: "center",
    marginTop: 5,
  },
});