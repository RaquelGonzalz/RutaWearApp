import * as Location from "expo-location";

export async function getCurrentLocation() {
  const permission = await Location.requestForegroundPermissionsAsync();
  if (permission.status !== "granted") {
    throw new Error("Permiso de ubicación no concedido");
  }

  return Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });
}
