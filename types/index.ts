export type OrderStatus =
  | "Asignado"
  | "Aceptado"
  | "En camino"
  | "Llegué"
  | "Entregado"
  | "No entregado";

export interface User {
  id: string;
  name: string;
  email: string;
  role?: "admin" | "courier";
  deviceId?: string;
}

export interface Device {
  _id: string;
  code: string;
  name: string;
  platform: string;
  battery: number;
  connected: boolean;
  lastSeenAt: string | null;
  active: boolean;
  courierId?:
    | string
    | {
        _id: string;
        name?: string;
        email?: string;
      };
}

export interface DeliveryOrder {
  id: string;
  backendId: string;
  customer: string;
  phone: string;
  address: string;
  description: string;
  etaMinutes: number;
  status: OrderStatus;
  priority: "Baja" | "Media" | "Alta";
  courierId?: string;
  deviceId?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: "order" | "route" | "message" | "alert";
}

export interface DeliveryHistory {
  id: string;
  address: string;
  completedAt: string;
}

export interface BackendOrder {
  _id: string;
  folio: string;
  customer: string;
  phone: string;
  address: string;
  description: string;
  etaMinutes: number;
  status: OrderStatus;
  priority: "Baja" | "Media" | "Alta";
  courierId?: string | { _id: string; name?: string; email?: string };
  deviceId?: string | { _id: string; code?: string; name?: string };
}

export interface TelemetryPayload {
  deviceId: string;
  orderId?: string | null;
  latitude: number;
  longitude: number;
  speed: number;
  accuracy: number;
  isMoving: boolean;
  accelerationMagnitude: number;
  battery: number;
}
