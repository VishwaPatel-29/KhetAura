import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import {
  Package,
  MapPin,
  Phone,
  Calendar,
  Truck,
  CheckCircle2,
  Clock,
  XCircle,
  ChevronRight,
  ArrowLeft,
} from "lucide-react-native";

import AppLogo from "../../components/common/AppLogo";
import BackButton from "../../components/common/BackButton";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

export default function OrderDetailsScreen() {
  const { orderId } = useLocalSearchParams();
  const { token } = useAuth();
  
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (orderId) {
      loadOrderDetails();
    }
  }, [orderId]);

  const loadOrderDetails = async () => {
    try {
      setLoading(true);
      const result = await api.getOrder(orderId, token);
      if (result.data) {
        setOrder(result.data);
      }
    } catch (error) {
      console.error('Error loading order:', error);
    } finally {
      setLoading(false);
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
        <Text style={styles.loadingText}>Loading order details...</Text>
      </View>
    );
  }

  if (!order) {
    return (
      <View style={styles.errorContainer}>
        <BackButton fallback="/(buyer)/orders" />
        <Package size={48} color="#89968B" />
        <Text style={styles.errorTitle}>Order not found</Text>
        <Text style={styles.errorText}>Please try again later.</Text>
      </View>
    );
  }

  const statusConfig = getStatusConfig(order.status);
  const StatusIcon = statusConfig.icon;

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <AppLogo size="header" />
        </View>

        <BackButton fallback="/(buyer)/orders" />

        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.eyebrow}>ORDER DETAILS</Text>
          <Text style={styles.heading}>Order #{order.id}</Text>
          <Text style={styles.subtitle}>
            Placed on {new Date(order.created_at).toLocaleDateString()}
          </Text>
        </View>

        {/* Status Card */}
        <View style={[styles.statusCard, { backgroundColor: statusConfig.bgColor }]}>
          <View style={styles.statusIcon}>
            <StatusIcon size={24} color={statusConfig.color} />
          </View>
          <View>
            <Text style={[styles.statusText, { color: statusConfig.color }]}>
              {statusConfig.label}
            </Text>
            <Text style={styles.statusSubtitle}>
              {order.status === 'delivered' 
                ? 'Your order has been delivered' 
                : order.status === 'cancelled'
                ? 'This order was cancelled'
                : 'Your order is being processed'}
            </Text>
          </View>
        </View>

        {/* Delivery Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Information</Text>
          
          <View style={styles.infoRow}>
            <MapPin size={18} color="#89968B" />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Address</Text>
              <Text style={styles.infoValue}>{order.delivery_address}</Text>
              <Text style={styles.infoSubValue}>{order.delivery_city}</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Phone size={18} color="#89968B" />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Contact Number</Text>
              <Text style={styles.infoValue}>{order.delivery_phone}</Text>
            </View>
          </View>
        </View>

        {/* Order Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Items</Text>
          
          {order.items && order.items.map((item, index) => (
            <View key={index} style={styles.itemCard}>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.product_name || `Product #${item.product_id}`}</Text>
                <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
              </View>
              <Text style={styles.itemPrice}>
                ₹{parseFloat(item.price_at_order * item.quantity).toFixed(0)}
              </Text>
            </View>
          ))}

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>
              ₹{parseFloat(order.total_amount).toFixed(0)}
            </Text>
          </View>
        </View>

        {/* Order Timeline */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Timeline</Text>
          
          <View style={styles.timeline}>
            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>Order Placed</Text>
                <Text style={styles.timelineDate}>
                  {new Date(order.created_at).toLocaleString()}
                </Text>
              </View>
            </View>

            {order.status !== 'pending' && (
              <View style={styles.timelineItem}>
                <View style={[styles.timelineDot, styles.timelineDotActive]} />
                <View style={styles.timelineContent}>
                  <Text style={styles.timelineTitle}>Order Confirmed</Text>
                </View>
              </View>
            )}

            {order.status === 'shipped' || order.status === 'delivered' ? (
              <View style={styles.timelineItem}>
                <View style={[styles.timelineDot, styles.timelineDotActive]} />
                <View style={styles.timelineContent}>
                  <Text style={styles.timelineTitle}>Order Shipped</Text>
                </View>
              </View>
            ) : null}

            {order.status === 'delivered' ? (
              <View style={styles.timelineItem}>
                <View style={[styles.timelineDot, styles.timelineDotActive]} />
                <View style={styles.timelineContent}>
                  <Text style={styles.timelineTitle}>Order Delivered</Text>
                </View>
              </View>
            ) : null}
          </View>
        </View>

        <Text style={styles.footer}>
          KHETAURA · ORDER DETAILS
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
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F6F8F2",
    paddingHorizontal: 22,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#254B32",
    marginTop: 16,
  },
  errorText: {
    fontSize: 14,
    color: "#89958B",
    marginTop: 8,
  },
  header: {
    marginBottom: 20,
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
  statusCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    padding: 16,
    marginBottom: 25,
    gap: 14,
  },
  statusIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  statusText: {
    fontSize: 16,
    fontWeight: "900",
  },
  statusSubtitle: {
    fontSize: 12,
    color: "#89958B",
    marginTop: 4,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#254B32",
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E9EFE6",
    marginBottom: 10,
    gap: 14,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    color: "#89958B",
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#254B32",
  },
  infoSubValue: {
    fontSize: 12,
    color: "#89958B",
    marginTop: 2,
  },
  itemCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E9EFE6",
    marginBottom: 10,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#254B32",
  },
  itemQuantity: {
    fontSize: 11,
    color: "#89958B",
    marginTop: 4,
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: "800",
    color: "#245B38",
  },
  divider: {
    height: 1,
    backgroundColor: "#E9EFE6",
    marginVertical: 12,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "800",
    color: "#254B32",
  },
  totalValue: {
    fontSize: 20,
    fontWeight: "900",
    color: "#245B38",
  },
  timeline: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E9EFE6",
  },
  timelineItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#E9EFE6",
    marginRight: 14,
    marginTop: 4,
  },
  timelineDotActive: {
    backgroundColor: "#14532D",
  },
  timelineContent: {
    flex: 1,
  },
  timelineTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#254B32",
  },
  timelineDate: {
    fontSize: 11,
    color: "#89958B",
    marginTop: 2,
  },
  footer: {
    textAlign: "center",
    color: "#A0AAA0",
    fontSize: 10,
    marginTop: 18,
  },
});
