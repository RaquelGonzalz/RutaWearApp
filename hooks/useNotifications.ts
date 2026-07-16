import { useState } from "react";
import { AppNotification } from "@/types";

const initialNotifications: AppNotification[] = [
  {
    id: "NOT-001",
    title: "Nuevo pedido asignado",
    message: "Se asignó el pedido PED-001.",
    time: "10:35",
    read: false,
    type: "order",
  },
  {
    id: "NOT-002",
    title: "Cambio de ruta",
    message: "Utiliza Av. Tecnológico por menor tráfico.",
    time: "10:42",
    read: false,
    type: "route",
  },
  {
    id: "NOT-003",
    title: "Administrador",
    message: "Confirma cuando llegues con el cliente.",
    time: "10:50",
    read: true,
    type: "message",
  },
];

export function useNotifications() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const markAsRead = (id: string) => {
    setNotifications((previous) =>
      previous.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  };

  return { notifications, markAsRead };
}
