import { apiRequest } from "@/services/api";
import { TelemetryPayload } from "@/types";

interface TelemetryResponse {
  ok: boolean;
  telemetry: {
    _id: string;
    recordedAt: string;
  };
}

export async function sendTelemetry(
  payload: TelemetryPayload
): Promise<TelemetryResponse> {
  return apiRequest<TelemetryResponse>("/telemetry", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
