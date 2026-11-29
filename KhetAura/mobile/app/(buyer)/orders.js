import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import {
  ShoppingBag,
  Package,
  MapPin,
  Phone,
  ChevronRight,
  RefreshCw,
} from "lucide-react-native";

import AppLogo from "../../components/common/AppLogo";
import BackButton from "../../components/common/BackButton";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

export default function OrdersScreen() {
  const { user, token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const result = await api.getMyOrders(token);
      if (result.data) {
        setOrders(result.data);
      }
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadOrders();
  };

  const handleViewOrder = (orderId) => {
    router.push(`/order-details?orderId=${orderId}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#FEF3C7';
      case 'confirmed':
        return '#DBEAFE';
      case 'processing':
        return '#E0E7FF';
      case 'shipped':
        return '#F3E8FF';
      case 'delivered':
        return '#D1FAE5';
      case 'cancelled':
        return '#FEE2E2';
      default:
        return '#E5E7EB';
    }
  };

  const getStatusTextColor = (status) => {
    switch (status) {
      case 'pending':
        return '#92400E';
      case 'confirmed':
        return '#1E40AF';
      case 'processing':
        return '#3730A3';
      case 'shipped':
        return '#6B21A8';
      case 'delivered':
        return '#065F46';
      case 'cancelled':
        return '#991B1B';
      default:
        return '#374151';
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#14532D" />
        <Text style={styles.loadingText}>Loading orders...</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <AppLogo size="header" />
          <Pressable style={styles.refreshButton} onPress={handleRefresh}>
            <RefreshCw size={20} color="#245B38" />
          </Pressable>
        </View>

        <BackButton fallback="/(buyer)/home" />

        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.eyebrow}>YOUR PURCHASES</Text>
          <Text style={styles.heading}>My Orders</Text>
          <Text style={styles.subtitle}>
            Track and manage your orders
          </Text>
        </View>

        {orders.length === 0 ? (
          /* Empty State */
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <ShoppingBag size={48} color="#568363" />
            </View>

            <Text style={styles.emptyTitle}>No orders yet</Text>
            <Text style={styles.emptyText}>
              You haven't placed any orders. Start shopping to see your orders here.
            </Text>

            <Pressable
              style={styles.shopButton}
              onPress={() => router.push("/(buyer)/marketplace")}
            >
              <Text style={styles.shopButtonText}>Browse Products</Text>
              <ChevronRight size={18} color="#FFFFFF" />
            </Pressable>
          </View>
        ) : (
          /* Orders List */
          <>
            {orders.map((order) => (
              <Pressable
                key={order.id}
                style={styles.orderCard}
                onPress={() => handleViewOrder(order.id)}
              >
                <View style={styles.orderHeader}>
                  <View>
                    <Text style={styles.orderId}>Order #{order.id}</Text>
                    <Text style={styles.orderDate}>
                      {new Date(order.created_at).toLocaleDateString()}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: getStatusColor(order.status) },
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        { color: getStatusTextColor(order.status) },
                      ]}
                    >
                      {order.status.toUpperCase()}
                    </Text>
                  </View>
                </View>

                <View style={styles.orderDivider} />

                <View style={styles.orderDetails}>
                  <View style={styles.detailRow}>
                    <Package size={16} color="#89968B" />
                    <Text style={styles.detailLabel}>Items:</Text>
                    <Text style={styles.detailValue}>{order.item_count || 0}</Text>
                  </View>

                  <View style={styles.detailRow}>
                    <MapPin size={16} color="#89968B" />
                    <Text style={styles.detailLabel}>Location:</Text>
                    <Text style={styles.detailValue}>{order.delivery_city}</Text>
                  </View>

                  <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Total</Text>
                    <Text style={styles.totalValue}>
                      ₹{parseFloat(order.total_amount).toFixed(0)}
                    </Text>
                  </View>
                </View>

                <ChevronRight size={20} color="#89968B" style={styles.chevron} />
              </Pressable>
            ))}
          </>
        )}

        <Text style={styles.footer}>
          KHETAURA · FRESH FROM FARMS
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F6F8F2",
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 45,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F6F8F2",
  },
  loadingText: {
    color: "#89968B",
    fontSize: 14,
    marginTop: 12,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  refreshButton: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2EADF",
    justifyContent: "center",
    alignItems: "center",
  },
  titleSection: {
    marginBottom: 25,
  },
  eyebrow: {
    color: "#719078",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 7,
  },
  heading: {
    fontSize: 32,
    fontWeight: "900",
    color: "#1E452D",
  },
  subtitle: {
    color: "#849187",
    fontSize: 13,
    marginTop: 5,
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 23,
    paddingHorizontal: 25,
    paddingVertical: 42,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E9EFE6",
  },
  emptyIcon: {
    width: 105,
    height: 105,
    borderRadius: 35,
    backgroundColor: "#EAF2E7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 22,
  },
  emptyTitle: {
    color: "#254B32",
    fontSize: 22,
    fontWeight: "900",
    textAlign: "center",
  },
  emptyText: {
    color: "#879287",
    fontSize: 13,
    lineHeight: 21,
    textAlign: "center",
    marginTop: 12,
    marginBottom: 25,
  },
  shopButton: {
    backgroundColor: "#245B38",
    paddingHorizontal: 22,
    paddingVertical: 15,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  shopButtonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 13,
  },
  orderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E9EFE6",
    marginBottom: 14,
    position: "relative",
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  orderId: {
    fontSize: 15,
    fontWeight: "800",
    color: "#254B32",
  },
  orderDate: {
    fontSize: 11,
    color: "#89958B",
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "800",
  },
  orderDivider: {
    height: 1,
    backgroundColor: "#E9EFE6",
    marginBottom: 12,
  },
  orderDetails: {
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 12,
    color: "#89958B",
  },
  detailValue: {
    fontSize: 12,
    fontWeight: "700",
    color: "#254B32",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#E9EFE6",
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: "800",
    color: "#254B32",
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "900",
    color: "#245B38",
  },
  chevron: {
    position: "absolute",
    right: 18,
    top: "50%",
    marginTop: -10,
  },
  footer: {
    textAlign: "center",
    color: "#A0AAA0",
    fontSize: 10,
    marginTop: 18,
  },
});
