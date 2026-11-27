
import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { router } from "expo-router";

export default function BackButton({ fallback = "/" }) {
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(fallback);
    }
  };

  return (
    <Pressable
      onPress={handleBack}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
      ]}
    >
      <ArrowLeft size={19} color="#245B38" />
      <Text style={styles.text}>Back</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    paddingHorizontal: 16,
    paddingVertical: 11,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2EADF",
    borderRadius: 13,
    marginBottom: 18,
    shadowColor: "#234B30",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  text: {
    color: "#245B38",
    fontSize: 13,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
});
