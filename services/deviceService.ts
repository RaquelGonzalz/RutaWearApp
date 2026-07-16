import { apiRequest } from "@/services/api";
import { Device } from "@/types";

interface DevicesResponse {
  ok: boolean;
  devices: Device[];
}

function getCourierId(device: Device): string | undefined {
  if (!device.courierId) return undefined;

  return typeof device.courierId === "string"
    ? device.courierId
    : device.courierId._id;
}

export async function getAssignedDevice(
  courierId: string
): Promise<Device | null> {
  const response = await apiRequest<DevicesResponse>("/devices");

  return (
    response.devices.find(
      (device) =>
        device.active &&
        getCourierId(device) === courierId
    ) ?? null
  );
}
