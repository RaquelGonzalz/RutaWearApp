import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";
import { AppNotification } from "@/types";
import { getSocket } from "@/services/socketService";
import {
  configureNotifications,
  markNotificationAsRead,
  showLocalNotification,
} from "@/services/notificationService";
import { useTelemetry } from "@/context/TelemetryContext";
import { useAuth } from "@/context/AuthContext";

interface BackendNotification {
  _id: string;
  title: string;
  message: string;
  type: "order" | "route" | "message" | "alert";
  createdAt?: string;
}

interface NotificationContextValue {
  notifications: AppNotification[];
  unreadCount: number;
  notificationError: string | null;
  markAsRead: (id: string) => Promise<void>;
}

const NotificationContext =
  createContext<NotificationContextValue | undefined>(
    undefined
  );

export function NotificationProvider({
  children,
}: PropsWithChildren) {
  const { token } = useAuth();
  const { device } = useTelemetry();

  const [notifications, setNotifications] = useState<
    AppNotification[]
  >([]);

  const [notificationError, setNotificationError] =
    useState<string | null>(null);

  useEffect(() => {
    void configureNotifications().catch(() => {
      setNotificationError(
        "No fue posible habilitar las notificaciones del teléfono."
      );
    });
  }, []);

  useEffect(() => {
    if (!token || !device?._id) return;

    const socket = getSocket();

    const handleNotification = async (
      incoming: BackendNotification
    ) => {
      const item: AppNotification = {
        id: incoming._id,
        title: incoming.title,
        message: incoming.message,
        type: incoming.type,
        read: false,
        time: incoming.createdAt
          ? new Date(incoming.createdAt).toLocaleTimeString(
              "es-MX",
              {
                hour: "2-digit",
                minute: "2-digit",
              }
            )
          : new Date().toLocaleTimeString("es-MX", {
              hour: "2-digit",
              minute: "2-digit",
            }),
      };

      setNotifications((previous) => {
        const exists = previous.some(
          (notification) =>
            notification.id === item.id
        );

        return exists
          ? previous
          : [item, ...previous];
      });

      try {
        await showLocalNotification(
          incoming.title,
          incoming.message
        );
      } catch {
        setNotificationError(
          "La notificación llegó, pero no pudo mostrarse fuera de la aplicación."
        );
      }
    };

    if (!socket.connected) {
      socket.connect();
    }

    socket.emit("device:register", {
      deviceId: device._id,
    });

    socket.on(
      "notification:new",
      handleNotification
    );

    return () => {
      socket.off(
        "notification:new",
        handleNotification
      );
    };
  }, [token, device?._id]);

  const markAsRead = async (id: string) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, read: true }
          : item
      )
    );

    if (!device?._id) return;

    try {
      await markNotificationAsRead(
        id,
        device._id
      );
    } catch (error) {
      setNotificationError(
        error instanceof Error
          ? error.message
          : "No fue posible marcar la notificación como leída."
      );
    }
  };

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        notificationError,
        markAsRead,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(
    NotificationContext
  );

  if (!context) {
    throw new Error(
      "useNotifications debe utilizarse dentro de NotificationProvider"
    );
  }

  return context;
}
