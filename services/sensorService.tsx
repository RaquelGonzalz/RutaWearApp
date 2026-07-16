import { Accelerometer } from "expo-sensors";

export function startAccelerometer(
  callback: (data: { x: number; y: number; z: number }) => void
) {
  Accelerometer.setUpdateInterval(500);
  return Accelerometer.addListener(callback);
}
