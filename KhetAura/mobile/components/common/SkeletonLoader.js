import React from "react";
import { View, StyleSheet } from "react-native";
import COLORS from "../../constants/colors";

export default function SkeletonLoader({ width, height, style }) {
  return (
    <View
      style={[
        styles.skeleton,
        { width: width || "100%", height: height || 20 },
        style,
      ]}
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <View style={styles.productCard}>
      <View style={[styles.skeleton, styles.productImage]} />
      <View style={styles.productContent}>
        <View style={[styles.skeleton, styles.title]} />
        <View style={[styles.skeleton, styles.subtitle]} />
        <View style={[styles.skeleton, styles.price]} />
      </View>
    </View>
  );
}

export function OrderCardSkeleton() {
  return (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <View style={[styles.skeleton, styles.orderId]} />
        <View style={[styles.skeleton, styles.status]} />
      </View>
      <View style={styles.divider} />
      <View style={[styles.skeleton, styles.orderDetail]} />
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: "#E5E7EB",
    borderRadius: 8,
  },
  productCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E9EFE6",
    marginBottom: 12,
  },
  productImage: {
    width: 112,
    height: 125,
    borderRadius: 14,
    marginBottom: 12,
  },
  productContent: {
    flex: 1,
  },
  title: {
    width: "80%",
    height: 16,
    marginBottom: 8,
  },
  subtitle: {
    width: "60%",
    height: 12,
    marginBottom: 12,
  },
  price: {
    width: "40%",
    height: 20,
  },
  orderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E9EFE6",
    marginBottom: 14,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  orderId: {
    width: 80,
    height: 15,
  },
  status: {
    width: 60,
    height: 20,
    borderRadius: 8,
  },
  divider: {
    height: 1,
    backgroundColor: "#E9EFE6",
    marginBottom: 12,
  },
  orderDetail: {
    width: "60%",
    height: 12,
  },
});
