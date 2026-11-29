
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
import { router, useLocalSearchParams } from "expo-router";
import {
  User,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Sprout,
  ShoppingBasket,
  MapPin,
  Store,
} from "lucide-react-native";

import AppLogo from "../../components/common/AppLogo";
import BackButton from "../../components/common/BackButton";
import { useAuth } from "../../context/AuthContext";

export default function RegisterScreen() {
  const { role } = useLocalSearchParams();
  const roleParam = Array.isArray(role) ? role[0] : role;

  const selectedRole = roleParam === "farmer" ? "farmer" : "buyer";

  const isFarmer = selectedRole === "farmer";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [farmName, setFarmName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();

  const handleRegister = async () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !location.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (isFarmer && !farmName.trim()) {
      setError("Please enter your farm name.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (phone.replace(/\D/g, "").length !== 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setError("");
    setLoading(true);

    const userData = {
      name,
      email,
      phone,
      location,
      password,
      role: selectedRole,
      farm_name: isFarmer ? farmName : undefined,
    };

    const result = await register(userData);
    setLoading(false);

    if (result.success) {
      if (selectedRole === "buyer") {
        router.replace("/(buyer)/home");
      } else {
        router.replace("/(farmer)/dashboard");
      }
    } else {
      setError(result.error || "Registration failed. Please try again.");
    }
  };

  const renderInput = (
    label,
    placeholder,
    value,
    onChangeText,
    Icon,
    options = {}
  ) => (
    <>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputContainer}>
        <Icon size={19} color="#789080" />

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#A0ADA3"
          value={value}
          onChangeText={onChangeText}
          keyboardType={options.keyboardType || "default"}
          autoCapitalize={options.autoCapitalize || "sentences"}
          secureTextEntry={options.secureTextEntry || false}
          autoCorrect={false}
        />

        {options.password ? (
          <Pressable onPress={options.onToggle}>
            {options.visible ? (
              <EyeOff size={19} color="#789080" />
            ) : (
              <Eye size={19} color="#789080" />
            )}
          </Pressable>
        ) : null}
      </View>
    </>
  );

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
        <View style={styles.decoration} />

        <View style={styles.header}>
          <AppLogo size="small" />

          <BackButton fallback="/role-selection" />

          <View style={styles.header}></View>

          <View style={styles.roleBadge}>
            {isFarmer ? (
              <Sprout size={15} color="#237A43" />
            ) : (
              <ShoppingBasket size={15} color="#237A43" />
            )}

            <Text style={styles.roleBadgeText}>
              {isFarmer ? "FARMER ACCOUNT" : "BUYER ACCOUNT"}
            </Text>
          </View>

          <Text style={styles.heading}>
            {isFarmer ? "Join as a Farmer" : "Join as a Buyer"}
          </Text>

          <Text style={styles.subtitle}>
            {isFarmer
              ? "Bring your harvest closer to the right buyers."
              : "Discover fresh produce directly from farmers."}
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Create your account</Text>

          <Text style={styles.formSubtitle}>
            Let's get to know you better.
          </Text>

          {renderInput(
            "Full name",
            "Enter your full name",
            name,
            setName,
            User
          )}

          {isFarmer
            ? renderInput(
                "Farm name",
                "Enter your farm or business name",
                farmName,
                setFarmName,
                Store
              )
            : null}

          {renderInput(
            "Email address",
            "you@example.com",
            email,
            setEmail,
            Mail,
            {
              keyboardType: "email-address",
              autoCapitalize: "none",
            }
          )}

          {renderInput(
            "Phone number",
            "Enter your 10-digit number",
            phone,
            setPhone,
            Phone,
            {
              keyboardType: "phone-pad",
            }
          )}

          {renderInput(
            "Location",
            "City or village",
            location,
            setLocation,
            MapPin
          )}

          {renderInput(
            "Password",
            "Create a password",
            password,
            setPassword,
            LockKeyhole,
            {
              secureTextEntry: !showPassword,
              password: true,
              visible: showPassword,
              onToggle: () => setShowPassword(!showPassword),
            }
          )}

          {renderInput(
            "Confirm password",
            "Enter your password again",
            confirmPassword,
            setConfirmPassword,
            LockKeyhole,
            {
              secureTextEntry: !showConfirmPassword,
              password: true,
              visible: showConfirmPassword,
              onToggle: () =>
                setShowConfirmPassword(!showConfirmPassword),
            }
          )}

          <View style={styles.passwordHint}>
            <LockKeyhole size={14} color="#789080" />
            <Text style={styles.hintText}>
              Use at least 6 characters for your password.
            </Text>
          </View>

          {error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : null}

          <Pressable
            style={({ pressed }) => [
              styles.registerButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.registerButtonText}>
                  Create Account
                </Text>
                <ArrowRight size={19} color="#FFFFFF" />
              </>
            )}
          </Pressable>

          <View style={styles.loginRow}>
            <Text style={styles.loginText}>
              Already have an account?
            </Text>

            <Pressable onPress={() => router.push("/login")}>
              <Text style={styles.loginLink}>Sign in</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.footer}>
          Growing stronger together with KhetAura.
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
    paddingTop: 22,
    paddingBottom: 30,
  },
  decoration: {
    position: "absolute",
    top: -100,
    right: -110,
    width: 270,
    height: 270,
    borderRadius: 150,
    backgroundColor: "#E3EFDD",
  },
  header: {
    width: "100%",
    maxWidth: 440,
    alignItems: "center",
    marginBottom: 22,
    zIndex: 1,
  },
  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "#E7F2E4",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 30,
    marginTop: 12,
  },
  roleBadgeText: {
    color: "#237A43",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.4,
  },
  heading: {
    color: "#173D2A",
    fontSize: 28,
    fontWeight: "800",
    marginTop: 15,
  },
  subtitle: {
    color: "#718176",
    fontSize: 13,
    textAlign: "center",
    marginTop: 7,
    lineHeight: 20,
  },
  formCard: {
    width: "100%",
    maxWidth: 440,
    backgroundColor: "#FFFFFF",
    padding: 24,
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
    marginBottom: 12,
  },
  label: {
    color: "#304A39",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 9,
    marginTop: 16,
  },
  inputContainer: {
    height: 53,
    borderWidth: 1,
    borderColor: "#E1E9DF",
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    backgroundColor: "#FAFCF9",
    gap: 11,
  },
  input: {
    flex: 1,
    height: "100%",
    color: "#203D2B",
    fontSize: 13,
    outlineStyle: "none",
  },
  passwordHint: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 14,
  },
  hintText: {
    color: "#89968B",
    fontSize: 11,
  },
  errorText: {
    color: "#C0392B",
    fontSize: 12,
    marginTop: 14,
  },
  registerButton: {
    height: 55,
    backgroundColor: "#176638",
    borderRadius: 14,
    marginTop: 23,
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
  registerButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 23,
  },
  loginText: {
    color: "#829087",
    fontSize: 12,
  },
  loginLink: {
    color: "#237A43",
    fontSize: 13,
    fontWeight: "800",
  },
  footer: {
    color: "#89968B",
    fontSize: 11,
    marginTop: 22,
    textAlign: "center",
  },
});
