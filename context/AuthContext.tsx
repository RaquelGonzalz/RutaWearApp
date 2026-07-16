import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";

import { APP_CONFIG } from "@/constants/config";
import { User } from "@/types";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (
    email: string,
    password: string
  ) => Promise<{
    ok: boolean;
    message?: string;
  }>;
  logout: () => Promise<void>;
}

interface LoginResponse {
  ok: boolean;
  message?: string;
  token?: string;
  user?: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

const AuthContext =
  createContext<AuthContextValue | undefined>(
    undefined
  );

const USER_KEY = "@rutawear_user";
const TOKEN_KEY = "@rutawear_token";

export function AuthProvider({
  children,
}: PropsWithChildren) {
  const [user, setUser] =
    useState<User | null>(null);

  const [token, setToken] =
    useState<string | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadSession();
  }, []);

  const loadSession = async () => {
    try {
      const [storedUser, storedToken] =
        await Promise.all([
          AsyncStorage.getItem(USER_KEY),
          AsyncStorage.getItem(TOKEN_KEY),
        ]);

      if (storedUser && storedToken) {
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
      }
    } catch (error) {
      console.error(
        "Error al recuperar la sesión:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  const login = async (
    email: string,
    password: string
  ) => {
    setLoading(true);

    try {
      const response = await fetch(
        `${APP_CONFIG.apiUrl}/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            password,
          }),
        }
      );

      const data: LoginResponse =
        await response.json();

      console.log(data);

      if (
        !response.ok ||
        !data.ok ||
        !data.token ||
        !data.user
      ) {
        return {
          ok: false,
          message:
            data.message ??
            "No fue posible iniciar sesión.",
        };
      }

      const authenticatedUser: User = {
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
        deviceId: "",
      };

      setUser(authenticatedUser);
      setToken(data.token);

      await Promise.all([
        AsyncStorage.setItem(
          USER_KEY,
          JSON.stringify(
            authenticatedUser
          )
        ),
        AsyncStorage.setItem(
          TOKEN_KEY,
          data.token
        ),
      ]);

      return { ok: true };
    } catch (error) {
      console.error(
        "Error de conexión:",
        error
      );

      return {
        ok: false,
        message:
          "No se pudo conectar con el servidor.",
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setUser(null);
    setToken(null);

    await Promise.all([
      AsyncStorage.removeItem(USER_KEY),
      AsyncStorage.removeItem(TOKEN_KEY),
    ]);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context =
    useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth debe utilizarse dentro de AuthProvider"
    );
  }

  return context;
}