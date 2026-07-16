import { WatchButton } from "@/components/WatchButton";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function LoginScreen() {
  const { login, loading } = useAuth();
  const [email, setEmail] = useState("repartidor@rutawear.com");
  const [password, setPassword] = useState("123456");

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Datos incompletos", "Ingresa correo y contraseña.");
      return;
    }

    const result = await login(
      email.trim(),
      password
    );

    if (!result.ok) {
      Alert.alert(
        "Acceso denegado",
        result.message ??
          "Verifica tus credenciales."
      );

      return;
    }

    router.replace("/(tabs)");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.watch}>
        <View style={styles.logo}>
          <Ionicons name="navigate-circle" size={54} color={colors.primary} />
        </View>

        <Text style={styles.title}>RutaWear</Text>
        <Text style={styles.subtitle}>Entregas conectadas</Text>

        <View style={styles.inputBox}>
          <Ionicons name="mail-outline" size={18} color={colors.textMuted} />
          <TextInput
            style={styles.input}
            placeholder="Correo"
            placeholderTextColor={colors.textMuted}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.inputBox}>
          <Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} />
          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            placeholderTextColor={colors.textMuted}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <WatchButton
          title={loading ? "Ingresando..." : "Iniciar sesión"}
          icon="log-in-outline"
          onPress={handleLogin}
          disabled={loading}
        />

        <Text style={styles.demo}>Demo: repartidor@rutawear.com / 123456</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
  },
  watch: {
    width: "100%",
    maxWidth: 390,
    minHeight: 600,
    borderRadius: 70,
    backgroundColor: colors.surface,
    borderWidth: 8,
    borderColor: "#17263A",
    padding: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 15,
    elevation: 12,
  },
  logo: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.surfaceLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: "800",
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    marginBottom: 28,
  },
  inputBox: {
    width: "100%",
    minHeight: 52,
    borderRadius: 18,
    backgroundColor: colors.surfaceLight,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 15,
    marginLeft: 10,
  },
  demo: {
    color: colors.textMuted,
    fontSize: 11,
    textAlign: "center",
    marginTop: 16,
  },
});
