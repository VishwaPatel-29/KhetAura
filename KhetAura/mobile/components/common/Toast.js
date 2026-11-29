import React, { useEffect } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { CheckCircle, XCircle, AlertCircle, Info } from "lucide-react-native";

export default function Toast({ message, type = "success", visible, onHide }) {
  const opacity = new Animated.Value(0);

  useEffect(() => {
    if (visible) {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
      
      const timer = setTimeout(() => {
        Animated.timing(opacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start(() => onHide?.());
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [visible, opacity, onHide]);

  if (!visible) return null;

  const getIcon = () => {
    switch (type) {
      case "success":
        return <CheckCircle size={20} color="#065F46" />;
      case "error":
        return <XCircle size={20} color="#991B1B" />;
      case "warning":
        return <AlertCircle size={20} color="#92400E" />;
      case "info":
        return <Info size={20} color="#1E40AF" />;
      default:
        return <CheckCircle size={20} color="#065F46" />;
    }
  };

  const getBackgroundColor = () => {
    switch (type) {
      case "success":
        return "#D1FAE5";
      case "error":
        return "#FEE2E2";
      case "warning":
        return "#FEF3C7";
      case "info":
        return "#DBEAFE";
      default:
        return "#D1FAE5";
    }
  };

  const getTextColor = () => {
    switch (type) {
      case "success":
        return "#065F46";
      case "error":
        return "#991B1B";
      case "warning":
        return "#92400E";
      case "info":
        return "#1E40AF";
      default:
        return "#065F46";
    }
  };

  return (
    <Animated.View style={[styles.container, { opacity }]}>
      <View style={[styles.toast, { backgroundColor: getBackgroundColor() }]}>
        {getIcon()}
        <Text style={[styles.message, { color: getTextColor() }]}>{message}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 1000,
    paddingHorizontal: 20,
  },
  toast: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  message: {
    fontSize: 14,
    fontWeight: "600",
    flex: 1,
  },
});
