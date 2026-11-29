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
  Sprout,
  Package,
  ShoppingCart,
  TrendingUp,
  Plus,
  LogOut,
  User,
  ChevronRight
} from "lucide-react-native";

import AppLogo from "../../components/common/AppLogo";
import BackButton from "../../components/common/BackButton";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

export default function FarmerDashboard() {
  const { user, logout, token } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Get farmer's products
      const productsRes = await api.getFarmerProducts(token);
      const products = productsRes.data || [];
      
      // Get farmer's orders
      const ordersRes = await api.getFarmerOrders(token);
      const orders = ordersRes.data || [];
      
      // Calculate revenue
      const revenue = orders.reduce((sum, order) => {
        if (order.status === 'delivered') {
          return sum + parseFloat(order.total_amount);
        }
        return sum;
      }, 0);

      setStats({
        totalProducts: products.length,
        totalOrders: orders.length,
        totalRevenue: revenue,
      });
      
      setRecentOrders(orders.slice(0, 5));
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await logout();
            router.replace("/");
          },
        },
      ]
    );
  };

  const handleAddProduct = () => {
    router.push("/(farmer)/add-product");
  };

  const handleViewOrders = () => {
    router.push("/(farmer)/orders");
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#14532D" />
        <Text style={styles.loadingText}>Loading dashboard...</Text>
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
          
          <Pressable style={styles.logoutButton} onPress={handleLogout}>
            <LogOut size={20} color="#14532D" />
          </Pressable>
        </View>

        <BackButton fallback="/" />

        {/* Welcome */}
        <View style={styles.welcomeSection}>
          <View style={styles.welcomeBadge}>
            <Sprout size={14} color="#237A43" />
            <Text style={styles.welcomeBadgeText}>FARMER DASHBOARD</Text>
          </View>
          
          <Text style={styles.welcomeTitle}>
            Welcome back,{"\n"}
            <Text style={styles.welcomeName}>{user?.name || "Farmer"}</Text>
          </Text>
          
          <Text style={styles.welcomeSubtitle}>
            {user?.farm_name || "Your Farm"} • {user?.location || "Location"}
          </Text>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Package size={24} color="#14532D" />
            </View>
            <View>
              <Text style={styles.statValue}>{stats.totalProducts}</Text>
              <Text style={styles.statLabel}>Products</Text>
            </View>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <ShoppingCart size={24} color="#14532D" />
            </View>
            <View>
              <Text style={styles.statValue}>{stats.totalOrders}</Text>
              <Text style={styles.statLabel}>Orders</Text>
            </View>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <TrendingUp size={24} color="#14532D" />
            </View>
            <View>
              <Text style={styles.statValue}>₹{stats.totalRevenue.toFixed(0)}</Text>
              <Text style={styles.statLabel}>Revenue</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <Pressable style={styles.actionCard} onPress={handleAddProduct}>
            <View style={styles.actionIcon}>
              <Plus size={22} color="#FFFFFF" />
            </View>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Add New Product</Text>
              <Text style={styles.actionSubtitle}>List your harvest</Text>
            </View>
            <ChevronRight size={20} color="#89968B" />
          </Pressable>

          <Pressable style={styles.actionCard} onPress={handleViewOrders}>
            <View style={[styles.actionIcon, styles.actionIconSecondary]}>
              <ShoppingCart size={22} color="#14532D" />
            </View>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>View Orders</Text>
              <Text style={styles.actionSubtitle}>Manage incoming orders</Text>
            </View>
            <ChevronRight size={20} color="#89968B" />
          </Pressable>
        </View>

        {/* Recent Orders */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Orders</Text>
            <Pressable onPress={handleViewOrders}>
              <Text style={styles.seeAll}>View All</Text>
            </Pressable>
          </View>

          {recentOrders.length === 0 ? (
            <View style={styles.emptyState}>
              <Package size={40} color="#89968B" />
              <Text style={styles.emptyTitle}>No orders yet</Text>
              <Text style={styles.emptyText}>
                Orders from buyers will appear here
              </Text>
            </View>
          ) : (
            recentOrders.map((order) => (
              <View key={order.id} style={styles.orderCard}>
                <View>
                  <Text style={styles.orderId}>Order #{order.id}</Text>
                  <Text style={styles.orderDate}>
                    {new Date(order.created_at).toLocaleDateString()}
                  </Text>
                </View>
                <View style={styles.orderRight}>
                  <Text style={styles.orderAmount}>
                    ₹{parseFloat(order.total_amount).toFixed(0)}
                  </Text>
                  <View style={[
                    styles.statusBadge,
                    styles[`status${order.status.charAt(0).toUpperCase()}${order.status.slice(1)}`]
                  ]}>
                    <Text style={styles.statusText}>{order.status}</Text>
                  </View>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Profile Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile</Text>
          
          <Pressable style={styles.profileCard}>
            <View style={styles.profileIcon}>
              <User size={22} color="#14532D" />
            </View>
            <View style={styles.profileContent}>
              <Text style={styles.profileName}>{user?.name}</Text>
              <Text style={styles.profileEmail}>{user?.email}</Text>
            </View>
            <ChevronRight size={20} color="#89968B" />
          </Pressable>
        </View>

        <Text style={styles.footer}>
          KHETAURA · GROWING TOGETHER
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F7F8F1",
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 35,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F7F8F1",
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
  logoutButton: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8EDE5",
    justifyContent: "center",
    alignItems: "center",
  },
  welcomeSection: {
    marginBottom: 28,
  },
  welcomeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "#E7F2E4",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginBottom: 15,
  },
  welcomeBadgeText: {
    color: "#237A43",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  welcomeTitle: {
    color: "#173D2A",
    fontSize: 28,
    fontWeight: "900",
    lineHeight: 36,
  },
  welcomeName: {
    color: "#398C50",
  },
  welcomeSubtitle: {
    color: "#89968B",
    fontSize: 13,
    marginTop: 8,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E8EDE5",
    alignItems: "center",
  },
  statIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#EAF2E5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  statValue: {
    color: "#14532D",
    fontSize: 22,
    fontWeight: "900",
  },
  statLabel: {
    color: "#89968B",
    fontSize: 11,
    marginTop: 4,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    color: "#21452E",
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 15,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  seeAll: {
    color: "#237A43",
    fontSize: 12,
    fontWeight: "800",
  },
  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E8EDE5",
    marginBottom: 12,
  },
  actionIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: "#14532D",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  actionIconSecondary: {
    backgroundColor: "#EAF2E5",
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    color: "#21452E",
    fontSize: 15,
    fontWeight: "800",
  },
  actionSubtitle: {
    color: "#89968B",
    fontSize: 12,
    marginTop: 3,
  },
  emptyState: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E8EDE5",
  },
  emptyTitle: {
    color: "#21452E",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 12,
  },
  emptyText: {
    color: "#89968B",
    fontSize: 12,
    marginTop: 6,
    textAlign: "center",
  },
  orderCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E8EDE5",
    marginBottom: 10,
  },
  orderId: {
    color: "#21452E",
    fontSize: 14,
    fontWeight: "800",
  },
  orderDate: {
    color: "#89968B",
    fontSize: 11,
    marginTop: 4,
  },
  orderRight: {
    alignItems: "flex-end",
  },
  orderAmount: {
    color: "#14532D",
    fontSize: 16,
    fontWeight: "900",
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    marginTop: 6,
  },
  statusPending: {
    backgroundColor: "#FEF3C7",
  },
  statusConfirmed: {
    backgroundColor: "#DBEAFE",
  },
  statusDelivered: {
    backgroundColor: "#D1FAE5",
  },
  statusCancelled: {
    backgroundColor: "#FEE2E2",
  },
  statusText: {
    fontSize: 10,
    fontWeight: "800",
    textTransform: "capitalize",
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E8EDE5",
  },
  profileIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: "#EAF2E5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  profileContent: {
    flex: 1,
  },
  profileName: {
    color: "#21452E",
    fontSize: 15,
    fontWeight: "800",
  },
  profileEmail: {
    color: "#89968B",
    fontSize: 12,
    marginTop: 3,
  },
  footer: {
    color: "#A0AAA0",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
    textAlign: "center",
    marginTop: 10,
  },
});
