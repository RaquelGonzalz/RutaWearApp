import { useEffect, useRef, useState } from "react";
import { Platform } from "react-native";
import { APP_CONFIG } from "@/constants/config";
import { useAuth } from "@/context/AuthContext";
import { useDelivery } from "@/context/DeliveryContext";
import { useAccelerometer } from "@/hooks/useAccelerometer";
import { useBattery } from "@/hooks/useBattery";
import { useLocation } from "@/hooks/useLocation";
import { getAssignedDevice } from "@/services/deviceService";
import { getSocket } from "@/services/socketService";
import { sendTelemetry } from "@/services/telemetryService";
import { Device } from "@/types";

export function useTelemetrySync() {
  const { user, token } = useAuth();
  const { currentOrder } = useDelivery();

  const location = useLocation();
  const motion = useAccelerometer();
  const battery = useBattery();

  const [device, setDevice] = useState<Device | null>(null);
  const [lastSentAt, setLastSentAt] = useState<string | null>(null);
  const [telemetryError, setTelemetryError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const sendingRef = useRef(false);

  useEffect(() => {
    if (!token || !user?.id) {
      setDevice(null);
      return;
    }

    let cancelled = false;

    const loadDevice = async () => {
      try {
        const assignedDevice = await getAssignedDevice(user.id);

        if (cancelled) return;

        if (!assignedDevice) {
          setTelemetryError(
            "No existe un wearable asignado a este repartidor."
          );
          return;
        }

        setDevice(assignedDevice);
        setTelemetryError(null);

        const socket = getSocket();

        if (!socket.connected) {
          socket.connect();
        }

        socket.emit("device:register", {
          deviceId: assignedDevice._id,
        });
      } catch (error) {
        if (!cancelled) {
          setTelemetryError(
            error instanceof Error
              ? error.message
              : "No fue posible obtener el dispositivo."
          );
        }
      }
    };

    void loadDevice();

    return () => {
      cancelled = true;
    };
  }, [token, user?.id]);

  const sendCurrentTelemetry = async () => {
    if (
      !token ||
      !user ||
      !device ||
      !location.coords ||
      sendingRef.current
    ) {
      return false;
    }

    sendingRef.current = true;
    setSending(true);
    setTelemetryError(null);

    try {
      await sendTelemetry({
        deviceId: device._id,
        orderId: currentOrder?.backendId ?? null,
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        speed: Math.max(0, location.coords.speed ?? 0),
        accuracy: Math.max(0, location.coords.accuracy ?? 0),
        isMoving: motion.isMoving,
        accelerationMagnitude: motion.magnitude,
        battery: battery.batteryLevel,
      });

      setLastSentAt(new Date().toISOString());
      return true;
    } catch (error) {
      setTelemetryError(
        error instanceof Error
          ? error.message
          : "No fue posible enviar la telemetría."
      );
      return false;
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  };

  useEffect(() => {
    if (
      Platform.OS === "web" ||
      !token ||
      !device
    ) {
      return;
    }

    const interval = setInterval(async () => {
      await location.refresh();
      await sendCurrentTelemetry();
    }, APP_CONFIG.locationIntervalMs);

    return () => clearInterval(interval);
  }, [
    token,
    device?._id,
    currentOrder?.backendId,
    motion.isMoving,
    motion.magnitude,
    battery.batteryLevel,
    location.coords?.latitude,
    location.coords?.longitude,
  ]);

  return {
    device,
    lastSentAt,
    telemetryError,
    sending,
    sendCurrentTelemetry,
    batteryLevel: battery.batteryLevel,
  };
}
