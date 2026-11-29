
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Leaf,
} from "lucide-react-native";

import AppLogo from "../../components/common/AppLogo";
import BackButton from "../../components/common/BackButton";
import { useAuth } from "../../context/AuthContext";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setLoading(true);

    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      const userRole = JSON.parse(await AsyncStorage.getItem('khetaura_user'))?.role;
      if (userRole === 'buyer') {
        router.replace('/(buyer)/home');
      } else if (userRole === 'farmer') {
        router.replace('/(farmer)/dashboard');
      } else if (userRole === 'admin') {
        router.replace('/(admin)/dashboard');
      }
    } else {
      setError(result.error || "Login failed. Please try again.");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topDecoration}>
          <View style={styles.circleOne} />
          <View style={styles.circleTwo} />
        </View>

        <View style={styles.header}>
          <AppLogo size="small" />

          <BackButton fallback="/" />

          <View style={styles.header}></View>

          <View style={styles.welcomeBadge}>
            <Leaf size={14} color="#237A43" />
            <Text style={styles.badgeText}>GROW TOGETHER</Text>
          </View>

          <Text style={styles.heading}>Welcome back!</Text>
          <Text style={styles.subtitle}>
            Your farm-to-market journey continues here.
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Sign in to KhetAura</Text>
          <Text style={styles.formSubtitle}>
            Enter your details to access your account.
          </Text>

          <Text style={styles.label}>Email address</Text>
          <View style={styles.inputContainer}>
            <Mail size={19} color="#789080" />
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor="#A0ADA3"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputContainer}>
            <LockKeyhole size={19} color="#789080" />
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#A0ADA3"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              {showPassword ? (
                <EyeOff size={19} color="#789080" />
              ) : (
                <Eye size={19} color="#789080" />
              )}
            </Pressable>
          </View>

          <Pressable
            style={styles.forgotButton}
            onPress={() =>
              Alert.alert(
                "Forgot password",
                "Password recovery will be available after backend integration."
              )
            }
          >
            <Text style={styles.forgotText}>Forgot password?</Text>
          </Pressable>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <Pressable
            style={({ pressed }) => [
              styles.loginButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.loginButtonText}>Sign In</Text>
                <ArrowRight size={19} color="#FFFFFF" />
              </>
            )}
          </Pressable>

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.orText}>NEW TO KHETAURA?</Text>
            <View style={styles.divider} />
          </View>

          <Pressable
            style={styles.createButton}
            onPress={() => router.push("/role-selection")}
          >
            <Text style={styles.createButtonText}>Create an account</Text>
          </Pressable>
        </View>

        <Text style={styles.footer}>
          Connecting farmers and buyers, one harvest at a time.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F7F8F1",
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 30,
  },
  topDecoration: {
    position: "absolute",
    top: -90,
    right: -100,
    width: 260,
    height: 260,
  },
  circleOne: {
    position: "absolute",
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: "#E5F0DF",
  },
  circleTwo: {
    position: "absolute",
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "#D8E9D0",
    top: 40,
    left: 35,
  },
  header: {
    width: "100%",
    maxWidth: 440,
    alignItems: "center",
    marginBottom: 22,
    zIndex: 1,
  },
  welcomeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E7F2E4",
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 30,
    gap: 7,
    marginTop: 12,
  },
  badgeText: {
    color: "#237A43",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  heading: {
    fontSize: 30,
    fontWeight: "800",
    color: "#173D2A",
    marginTop: 16,
  },
  subtitle: {
    color: "#718176",
    fontSize: 14,
    marginTop: 7,
    textAlign: "center",
    lineHeight: 21,
  },
  formCard: {
    width: "100%",
    maxWidth: 440,
    backgroundColor: "#FFFFFF",
    padding: 25,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#E8EDE5",
    shadowColor: "#234B30",
    shadowOpacity: 0.07,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  formTitle: {
    color: "#183C29",
    fontSize: 22,
    fontWeight: "800",
  },
  formSubtitle: {
    color: "#829087",
    fontSize: 13,
    marginTop: 7,
    marginBottom: 25,
  },
  label: {
    color: "#304A39",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 9,
    marginTop: 15,
  },
  inputContainer: {
    height: 55,
    borderWidth: 1,
    borderColor: "#E1E9DF",
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    backgroundColor: "#FAFCF9",
    gap: 11,
  },
  input: {
    flex: 1,
    height: "100%",
    color: "#203D2B",
    fontSize: 14,
    outlineStyle: "none",
  },
  forgotButton: {
    alignSelf: "flex-end",
    marginTop: 13,
  },
  forgotText: {
    color: "#27804A",
    fontSize: 12,
    fontWeight: "700",
  },
  errorText: {
    color: "#C0392B",
    fontSize: 12,
    marginTop: 13,
  },
  loginButton: {
    height: 55,
    backgroundColor: "#176638",
    borderRadius: 14,
    marginTop: 24,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    shadowColor: "#176638",
    shadowOpacity: 0.2,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginVertical: 25,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#E8EDE5",
  },
  orText: {
    color: "#9AA79C",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  createButton: {
    height: 52,
    borderWidth: 1.5,
    borderColor: "#237A43",
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  createButtonText: {
    color: "#237A43",
    fontSize: 14,
    fontWeight: "800",
  },
  footer: {
    maxWidth: 330,
    textAlign: "center",
    color: "#89968B",
    fontSize: 11,
    marginTop: 24,
    lineHeight: 18,
  },
});
