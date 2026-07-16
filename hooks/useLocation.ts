import * as Location from "expo-location";
import { useCallback, useEffect, useState } from "react";

interface Coordinates {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  speed: number | null;
}

export function useLocation() {
  const [coords, setCoords] = useState<Coordinates | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== "granted") {
        setError("Permiso de ubicación rechazado.");
        setCoords(null);
        return;
      }

      const result = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setCoords({
        latitude: result.coords.latitude,
        longitude: result.coords.longitude,
        accuracy: result.coords.accuracy,
        speed: result.coords.speed,
      });
    } catch {
      setError("No fue posible obtener la ubicación.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { coords, error, loading, refresh };
}
