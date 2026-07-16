import AsyncStorage from "@react-native-async-storage/async-storage";
import { APP_CONFIG } from "@/constants/config";

const TOKEN_KEY = "@rutawear_token";

interface ApiOptions extends RequestInit {
  authenticated?: boolean;
}

export async function apiRequest<T>(
  endpoint: string,
  options: ApiOptions = {}
): Promise<T> {
  const { authenticated = true, headers, ...requestOptions } = options;

  const finalHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...(headers as Record<string, string> | undefined),
  };

  if (authenticated) {
    const token = await AsyncStorage.getItem(TOKEN_KEY);

    if (!token) {
      throw new Error("No existe una sesión activa.");
    }

    finalHeaders.Authorization = `Bearer ${token}`;
  }

  let response: Response;

  try {
    response = await fetch(`${APP_CONFIG.apiUrl}${endpoint}`, {
      ...requestOptions,
      headers: finalHeaders,
    });
  } catch {
    throw new Error("No se pudo conectar con el servidor.");
  }

  let data: any = null;

  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(data?.message ?? `Error HTTP ${response.status}`);
  }

  return data as T;
}
