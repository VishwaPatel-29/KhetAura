import React, { useCallback, useEffect, useRef, useState } from "react";
import { Animated, Image, StyleSheet, Text, View } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { CartProvider } from "../context/CartContext";
import { AuthProvider, useAuth } from "../context/AuthContext";

SplashScreen.setOptions({ duration: 350, fade: true });
SplashScreen.preventAutoHideAsync().catch((error) => {
  console.warn("Could not keep the native splash screen visible:", error);
});

function AppShell() {
  const { loading } = useAuth();
  const [splashVisible, setSplashVisible] = useState(true);
  const splashOpacity = useRef(new Animated.Value(0)).current;
  const nativeSplashHidden = useRef(false);

  useEffect(() => {
    const animation = Animated.timing(splashOpacity, {
      toValue: loading ? 1 : 0,
      duration: loading ? 400 : 300,
      useNativeDriver: true,
    });

    animation.start(({ finished }) => {
      if (finished && !loading) {
        setSplashVisible(false);
      }
    });

    return () => animation.stop();
  }, [loading, splashOpacity]);

  const hideNativeSplash = useCallback(() => {
    if (nativeSplashHidden.current) {
      return;
    }

    nativeSplashHidden.current = true;
    requestAnimationFrame(() => {
      SplashScreen.hideAsync().catch((error) => {
        console.error("Could not hide the native splash screen:", error);
      });
    });
  }, []);

  return (
    <View style={styles.root} onLayout={hideNativeSplash}>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      />
      {splashVisible && (
        <Animated.View
          style={[styles.splash, { opacity: splashOpacity }]}
        >
          <StatusBar style="light" />
          <Image
            source={require("../assets/khetaura-logo.png")}
            style={styles.logo}
            resizeMode="contain"
            accessibilityLabel="KhetAura"
          />
          <View style={styles.accent} />
          <Text style={styles.tagline}>Growing Together, Farming Smarter.</Text>
        </Animated.View>
      )}
    </View>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  splash: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 10,
    elevation: 10,
    backgroundColor: "#103B2C",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  logo: {
    width: 320,
    maxWidth: "100%",
    height: 214,
  },
  accent: {
    width: 42,
    height: 2,
    borderRadius: 2,
    backgroundColor: "#D5B45B",
    marginTop: 24,
    marginBottom: 16,
  },
  tagline: {
    color: "#F5F2E6",
    fontSize: 15,
    fontWeight: "500",
    letterSpacing: 0.4,
    textAlign: "center",
  },
});
