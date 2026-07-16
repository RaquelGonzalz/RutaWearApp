import { io, Socket } from "socket.io-client";
import { APP_CONFIG } from "@/constants/config";

let socket: Socket | null = null;

export function getSocket() {
  if (!socket) {
    socket = io(APP_CONFIG.socketUrl, {
      transports: ["websocket"],
      autoConnect: false,
      reconnection: true,
    });
  }

  return socket;
}

export function disconnectSocket() {
  socket?.disconnect();
}
