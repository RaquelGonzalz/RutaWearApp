import { Accelerometer, AccelerometerMeasurement } from "expo-sensors";
import { useEffect, useMemo, useState } from "react";
import { Platform } from "react-native";

interface Acceleration {
  x: number;
  y: number;
  z: number;
}

export function useAccelerometer() {
  const [data, setData] = useState<Acceleration>({ x: 0, y: 0, z: 1 });
  const [isAvailable, setIsAvailable] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let subscription: { remove: () => void } | null = null;
    let mounted = true;

    const startSensor = async () => {
      // Evita llamar al módulo nativo cuando se ejecuta con `npm run web`.
      if (Platform.OS === "web") {
        if (mounted) {
          setIsAvailable(false);
          setError("El acelerómetro se prueba desde Expo Go en un teléfono físico.");
        }
        return;
      }

      try {
        const available = await Accelerometer.isAvailableAsync();

        if (!mounted) return;

        if (!available) {
          setIsAvailable(false);
          setError("Este dispositivo no tiene acelerómetro disponible.");
          return;
        }

        setIsAvailable(true);
        setError(null);
        Accelerometer.setUpdateInterval(500);

        subscription = Accelerometer.addListener(
          (measurement: AccelerometerMeasurement) => {
            if (!mounted) return;

            setData({
              x: measurement.x,
              y: measurement.y,
              z: measurement.z,
            });
          }
        );
      } catch (sensorError) {
        console.error("Error al iniciar el acelerómetro:", sensorError);

        if (mounted) {
          setIsAvailable(false);
          setError("No fue posible iniciar el acelerómetro.");
        }
      }
    };

    void startSensor();

    return () => {
      mounted = false;
      subscription?.remove();
    };
  }, []);

  const magnitude = useMemo(
    () => Math.sqrt(data.x ** 2 + data.y ** 2 + data.z ** 2),
    [data]
  );

  const isMoving = isAvailable && Math.abs(magnitude - 1) > 0.12;

  return {
    data,
    magnitude,
    isMoving,
    isAvailable,
    error,
  };
}