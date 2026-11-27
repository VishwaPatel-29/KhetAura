
import React from "react";
import { View, Image, StyleSheet } from "react-native";

export default function AppLogo({ size = "medium" }) {
  return (
    <View
      style={[
        styles.container,
        size === "header" && styles.headerContainer,
      ]}
    >
      <Image
        source={require("../../assets/khetaura-logo.png")}
        style={
          size === "header"
            ? styles.header
            : size === "small"
            ? styles.small
            : styles.large
        }
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  headerContainer: {
    width: 155,
    height: 58,
    alignItems: "flex-start",
  },
  header: {
    width: 150,
    height: 55,
  },
  large: {
    width: 320,
    height: 190,
  },
  small: {
    width: 180,
    height: 90,
  },
});
