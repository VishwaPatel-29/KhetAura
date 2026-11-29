import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { router } from "expo-router";
import {
  Package,
  ShoppingCart,
  MapPin,
  Phone,
  ChevronRight,
  RefreshCw,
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

export default function FarmerOrdersScreen() {
  const { user, token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const result = await api.getFarmerOrders(token);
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
        Alert.alert("Success", `Order status updated to ${confirmAction}`);
      }
    } catch (error) {
      Alert.alert("Error", error.message || "Failed to update order status");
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

  const getAvailableActions = (status) => {
    switch (status) {
      case 'pending':
        return [
          { label: 'Confirm', value: 'confirmed', type: 'info' },
          { label: 'Cancel', value: 'cancelled', type: 'danger' },
        ];
      case 'confirmed':
        return [
          { label: 'Process', value: 'processing', type: 'info' },
          { label: 'Cancel', value: 'cancelled', type: 'danger' },
        ];
      case 'processing':
        return [
          { label: 'Ship', value: 'shipped', type: 'info' },
        ];
      case 'shipped':
        return [
          { label: 'Mark Delivered', value: 'delivered', type: 'info' },
        ];
      default:
        return [];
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

        <BackButton fallback="/(farmer)/dashboard" />

        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.eyebrow}>FARMER ORDERS</Text>
          <Text style={styles.heading}>Manage Orders</Text>
          <Text style={styles.subtitle}>
            View and manage incoming orders
          </Text>
        </View>

        {orders.length === 0 ? (
          /* Empty State */
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <ShoppingCart size={48} color="#568363" />
            </View>

            <Text style={styles.emptyTitle}>No orders yet</Text>
            <Text style={styles.emptyText}>
              Orders from buyers will appear here
            </Text>
          </View>
        ) : (
          /* Orders List */
          <>
            {orders.map((order) => {
              const statusConfig = getStatusConfig(order.status);
              const StatusIcon = statusConfig.icon;
              const actions = getAvailableActions(order.status);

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

                  {actions.length > 0 && (
                    <View style={styles.actionsContainer}>
                      {actions.map((action) => (
                        <Pressable
                          key={action.value}
                          style={[
                            styles.actionButton,
                            action.type === 'danger' && styles.actionButtonDanger,
                          ]}
                          onPress={() => handleUpdateStatus(order, action.value)}
                        >
                          <Text style={[
                            styles.actionButtonText,
                            action.type === 'danger' && styles.actionButtonTextDanger,
                          ]}>
                            {action.label}
                          </Text>
                        </Pressable>
                      ))}
                    </View>
                  )}
                </View>
              );
            })}
          </>
        )}

        <Text style={styles.footer}>
          KHETAURA · FARMER PORTAL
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
        type={confirmAction === 'cancelled' ? 'danger' : 'info'}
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
    marginBottom: 12,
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
  actionsContainer: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#E9EFE6",
  },
  actionButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#14532D",
    alignItems: "center",
  },
  actionButtonDanger: {
    backgroundColor: "#DC2626",
  },
  actionButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  actionButtonTextDanger: {
    color: "#FFFFFF",
  },
  footer: {
    textAlign: "center",
    color: "#A0AAA0",
    fontSize: 10,
    marginTop: 18,
  },
});
