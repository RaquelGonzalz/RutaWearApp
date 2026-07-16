import * as Battery from "expo-battery";
import { useEffect, useState } from "react";

export function useBattery() {
  const [batteryLevel, setBatteryLevel] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    let subscription: Battery.Subscription | null = null;

    const loadBattery = async () => {
      try {
        const available = await Battery.isAvailableAsync();

        if (!mounted) return;

        if (!available) {
          setError("Nivel de batería no disponible.");
          return;
        }

        const level = await Battery.getBatteryLevelAsync();

        if (mounted) {
          setBatteryLevel(Math.max(0, Math.round(level * 100)));
          setError(null);
        }

        subscription = Battery.addBatteryLevelListener(({ batteryLevel }) => {
          if (!mounted) return;
          setBatteryLevel(Math.max(0, Math.round(batteryLevel * 100)));
        });
      } catch {
        if (mounted) {
          setError("No fue posible leer la batería.");
        }
      }
    };

    void loadBattery();

    return () => {
      mounted = false;
      subscription?.remove();
    };
  }, []);

  return { batteryLevel, error };
}
