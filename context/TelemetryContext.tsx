import {
  createContext,
  PropsWithChildren,
  useContext,
} from "react";
import { Device } from "@/types";
import { useTelemetrySync } from "@/hooks/useTelemetrySync";

interface TelemetryContextValue {
  device: Device | null;
  lastSentAt: string | null;
  telemetryError: string | null;
  sending: boolean;
  batteryLevel: number;
  sendCurrentTelemetry: () => Promise<boolean>;
}

const TelemetryContext =
  createContext<TelemetryContextValue | undefined>(
    undefined
  );

export function TelemetryProvider({
  children,
}: PropsWithChildren) {
  const telemetry = useTelemetrySync();

  return (
    <TelemetryContext.Provider value={telemetry}>
      {children}
    </TelemetryContext.Provider>
  );
}

export function useTelemetry() {
  const context = useContext(TelemetryContext);

  if (!context) {
    throw new Error(
      "useTelemetry debe utilizarse dentro de TelemetryProvider"
    );
  }

  return context;
}
