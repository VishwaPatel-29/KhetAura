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
  ShoppingCart,
  RefreshCw,
  ChevronRight,
  MapPin,
  Package,
  CheckCircle2,
  XCircle,
  Clock,
  Truck,
} from "lucide-react-native";

import AppLogo from "../../components/common/AppLogo";
import BackButton from "../../components/common/BackButton";
import ConfirmModal from "../../components/common/ConfirmModal";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

export default function AdminOrdersScreen() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    loadOrders();
  }, []);

  useEffect(() => {
    filterOrders();
  }, [filterStatus, orders]);

  const loadOrders = async () => {
    try {
      const result = await api.getAllOrders(token);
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

  const filterOrders = () => {
    if (filterStatus === "all") {
      setFilteredOrders(orders);
      return;
    }

    const filtered = orders.filter((order) => order.status === filterStatus);
    setFilteredOrders(filtered);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadOrders();
  };

  const handleUpdateStatus = (order, newStatus) => {
    setSelectedOrder(order);
    setConfirmAction(newStatus);
    setShowConfirmModal(true);
  };

  const confirmStatusUpdate = async () => {
    if (!selectedOrder || !confirmAction) return;

    try {
      const result = await api.updateOrderStatus(
        selectedOrder.id,
        { status: confirmAction },
        token
      );

      if (result.success) {
        setShowConfirmModal(false);
        loadOrders();
      }
    } catch (error) {
      console.error('Error updating order:', error);
    }
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case 'pending':
        return {
          icon: Clock,
          color: '#92400E',
          bgColor: '#FEF3C7',
          label: 'Pending',
        };
      case 'confirmed':
        return {
          icon: CheckCircle2,
          color: '#1E40AF',
          bgColor: '#DBEAFE',
          label: 'Confirmed',
        };
      case 'processing':
        return {
          icon: Package,
          color: '#3730A3',
          bgColor: '#E0E7FF',
          label: 'Processing',
        };
      case 'shipped':
        return {
          icon: Truck,
          color: '#6B21A8',
          bgColor: '#F3E8FF',
          label: 'Shipped',
        };
      case 'delivered':
        return {
          icon: CheckCircle2,
          color: '#065F46',
          bgColor: '#D1FAE5',
          label: 'Delivered',
        };
      case 'cancelled':
        return {
          icon: XCircle,
          color: '#991B1B',
          bgColor: '#FEE2E2',
          label: 'Cancelled',
        };
      default:
        return {
          icon: Clock,
          color: '#374151',
          bgColor: '#E5E7EB',
          label: status,
        };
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

        <BackButton fallback="/(admin)/dashboard" />

        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.eyebrow}>ORDER MANAGEMENT</Text>
          <Text style={styles.heading}>All Orders</Text>
          <Text style={styles.subtitle}>
            Monitor and manage all platform orders
          </Text>
        </View>

        {/* Filter */}
        <View style={styles.filterContainer}>
          {["all", "pending", "confirmed", "processing", "shipped", "delivered", "cancelled"].map((status) => (
            <Pressable
              key={status}
              style={[
                styles.filterChip,
                filterStatus === status && styles.filterChipActive,
              ]}
              onPress={() => setFilterStatus(status)}
            >
              <Text
                style={[
                  styles.filterText,
                  filterStatus === status && styles.filterTextActive,
                ]}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Order Count */}
        <Text style={styles.countText}>
          {orders.length} {orders.length === 1 ? "order" : "orders"}
        </Text>

        {/* Orders List */}
        {orders.length === 0 ? (
          <View style={styles.emptyCard}>
            <ShoppingCart size={48} color="#568363" />
            <Text style={styles.emptyTitle}>No orders found</Text>
            <Text style={styles.emptyText}>
              No orders match the current filter
            </Text>
          </View>
        ) : (
          filteredOrders.map((order) => {
            const statusConfig = getStatusConfig(order.status);
            const StatusIcon = statusConfig.icon;

            return (
              <View key={order.id} style={styles.orderCard}>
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
                      { backgroundColor: statusConfig.bgColor },
                    ]}
                  >
                    <StatusIcon size={14} color={statusConfig.color} />
                    <Text
                      style={[
                        styles.statusText,
                        { color: statusConfig.color },
                      ]}
                    >
                      {statusConfig.label}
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
                    <Text style={styles.detailLabel}>Delivery:</Text>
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
              </View>
            );
          })
        )}

        <Text style={styles.footer}>
          KHETAURA · ADMIN PANEL
        </Text>
      </ScrollView>

      <ConfirmModal
        visible={showConfirmModal}
        title="Update Order Status"
        message={`Are you sure you want to change the order status to "${confirmAction}"?`}
        confirmText="Update"
        cancelText="Cancel"
        onConfirm={confirmStatusUpdate}
        onCancel={() => setShowConfirmModal(false)}
        type="info"
      />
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
    fontSize: 28,
    fontWeight: "900",
    color: "#1E452D",
  },
  subtitle: {
    color: "#849187",
    fontSize: 13,
    marginTop: 5,
  },
  filterContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E9EFE6",
  },
  filterChipActive: {
    backgroundColor: "#14532D",
    borderColor: "#14532D",
  },
  filterText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#89958B",
  },
  filterTextActive: {
    color: "#FFFFFF",
  },
  countText: {
    fontSize: 12,
    color: "#89958B",
    marginBottom: 16,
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
  emptyTitle: {
    color: "#254B32",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 16,
  },
  emptyText: {
    color: "#879287",
    fontSize: 13,
    lineHeight: 21,
    textAlign: "center",
    marginTop: 8,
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
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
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
