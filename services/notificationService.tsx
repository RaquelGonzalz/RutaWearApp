import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { apiRequest } from "@/services/api";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function configureNotifications() {
  const current = await Notifications.getPermissionsAsync();

  let status = current.status;

  if (status !== "granted") {
    const requested = await Notifications.requestPermissionsAsync();
    status = requested.status;
  }

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("rutawear", {
      name: "RutaWear",
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      sound: "default",
    });
  }

  return status === "granted";
}

export async function showLocalNotification(
  title: string,
  body: string
) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      sound: "default",
    },
    trigger: null,
  });
}

export async function markNotificationAsRead(
  notificationId: string,
  deviceId: string
) {
  return apiRequest(`/notifications/${notificationId}/read`, {
    method: "PUT",
    body: JSON.stringify({ deviceId }),
  });
}
