import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { router } from "expo-router";
import {
  Users,
  Search,
  Filter,
  ChevronRight,
  RefreshCw,
  ShieldCheck,
  Sprout,
  ShoppingBag,
} from "lucide-react-native";

import AppLogo from "../../components/common/AppLogo";
import BackButton from "../../components/common/BackButton";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

export default function AdminUsersScreen() {
  const { token } = useAuth();
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState("all");

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [searchQuery, filterRole, users]);

  const loadUsers = async () => {
    try {
      const result = await api.getAllUsers(token);
      if (result.data) {
        setUsers(result.data);
      }
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const filterUsers = () => {
    let filtered = users;

    if (filterRole !== "all") {
      filtered = filtered.filter((user) => user.role === filterRole);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (user) =>
          user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.email?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredUsers(filtered);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadUsers();
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case "admin":
        return ShieldCheck;
      case "farmer":
        return Sprout;
      case "buyer":
        return ShoppingBag;
      default:
        return Users;
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "admin":
        return "#14532D";
      case "farmer":
        return "#237A43";
      case "buyer":
        return "#398C50";
      default:
        return "#89968B";
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#14532D" />
        <Text style={styles.loadingText}>Loading users...</Text>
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
          <Text style={styles.eyebrow}>USER MANAGEMENT</Text>
          <Text style={styles.heading}>All Users</Text>
          <Text style={styles.subtitle}>
            Manage platform users
          </Text>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Search size={18} color="#89968B" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search users..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#89968B"
          />
        </View>

        {/* Filter */}
        <View style={styles.filterContainer}>
          <Pressable
            style={[
              styles.filterChip,
              filterRole === "all" && styles.filterChipActive,
            ]}
            onPress={() => setFilterRole("all")}
          >
            <Text
              style={[
                styles.filterText,
                filterRole === "all" && styles.filterTextActive,
              ]}
            >
              All
            </Text>
          </Pressable>
          <Pressable
            style={[
              styles.filterChip,
              filterRole === "buyer" && styles.filterChipActive,
            ]}
            onPress={() => setFilterRole("buyer")}
          >
            <Text
              style={[
                styles.filterText,
                filterRole === "buyer" && styles.filterTextActive,
              ]}
            >
              Buyers
            </Text>
          </Pressable>
          <Pressable
            style={[
              styles.filterChip,
              filterRole === "farmer" && styles.filterChipActive,
            ]}
            onPress={() => setFilterRole("farmer")}
          >
            <Text
              style={[
                styles.filterText,
                filterRole === "farmer" && styles.filterTextActive,
              ]}
            >
              Farmers
            </Text>
          </Pressable>
          <Pressable
            style={[
              styles.filterChip,
              filterRole === "admin" && styles.filterChipActive,
            ]}
            onPress={() => setFilterRole("admin")}
          >
            <Text
              style={[
                styles.filterText,
                filterRole === "admin" && styles.filterTextActive,
              ]}
            >
              Admins
            </Text>
          </Pressable>
        </View>

        {/* User Count */}
        <Text style={styles.countText}>
          {filteredUsers.length} {filteredUsers.length === 1 ? "user" : "users"}
        </Text>

        {/* Users List */}
        {filteredUsers.length === 0 ? (
          <View style={styles.emptyCard}>
            <Users size={48} color="#568363" />
            <Text style={styles.emptyTitle}>No users found</Text>
            <Text style={styles.emptyText}>
              {searchQuery || filterRole !== "all"
                ? "Try adjusting your search or filters"
                : "No users registered yet"}
            </Text>
          </View>
        ) : (
          filteredUsers.map((user) => {
            const RoleIcon = getRoleIcon(user.role);
            return (
              <View key={user.id} style={styles.userCard}>
                <View style={styles.userIcon}>
                  <RoleIcon size={22} color={getRoleColor(user.role)} />
                </View>
                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{user.name}</Text>
                  <Text style={styles.userEmail}>{user.email}</Text>
                  <Text style={styles.userRole}>{user.role.toUpperCase()}</Text>
                </View>
                <View style={styles.userMeta}>
                  <Text style={styles.userLocation}>{user.location || "N/A"}</Text>
                  <Text style={styles.userDate}>
                    {new Date(user.created_at).toLocaleDateString()}
                  </Text>
                </View>
                <ChevronRight size={20} color="#89968B" />
              </View>
            );
          })
        )}

        <Text style={styles.footer}>
          KHETAURA · ADMIN PANEL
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
    fontSize: 28,
    fontWeight: "900",
    color: "#1E452D",
  },
  subtitle: {
    color: "#849187",
    fontSize: 13,
    marginTop: 5,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#E9EFE6",
    marginBottom: 16,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#254B32",
  },
  filterContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E9EFE6",
  },
  filterChipActive: {
    backgroundColor: "#14532D",
    borderColor: "#14532D",
  },
  filterText: {
    fontSize: 12,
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
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E9EFE6",
    marginBottom: 12,
  },
  userIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: "#EAF2E5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 15,
    fontWeight: "800",
    color: "#254B32",
  },
  userEmail: {
    fontSize: 12,
    color: "#89958B",
    marginTop: 3,
  },
  userRole: {
    fontSize: 10,
    fontWeight: "800",
    color: "#14532D",
    marginTop: 4,
  },
  userMeta: {
    alignItems: "flex-end",
    marginRight: 14,
  },
  userLocation: {
    fontSize: 11,
    color: "#89958B",
  },
  userDate: {
    fontSize: 10,
    color: "#A0AAA0",
    marginTop: 4,
  },
  footer: {
    textAlign: "center",
    color: "#A0AAA0",
    fontSize: 10,
    marginTop: 18,
  },
});
