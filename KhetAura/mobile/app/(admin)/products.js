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
  Package,
  Search,
  RefreshCw,
  ChevronRight,
  Sprout,
  MapPin,
  Trash2,
} from "lucide-react-native";

import AppLogo from "../../components/common/AppLogo";
import BackButton from "../../components/common/BackButton";
import ConfirmModal from "../../components/common/ConfirmModal";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

export default function AdminProductsScreen() {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [searchQuery, products]);

  const loadProducts = async () => {
    try {
      const result = await api.getProducts();
      if (result.data) {
        setProducts(result.data);
      }
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const filterProducts = () => {
    if (!searchQuery) {
      setFilteredProducts(products);
      return;
    }

    const filtered = products.filter(
      (product) =>
        product.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.farmer_name?.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredProducts(filtered);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadProducts();
  };

  const handleDelete = (product) => {
    setSelectedProduct(product);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!selectedProduct) return;

    try {
      const result = await api.deleteProduct(selectedProduct.id, token);
      
      if (result.success) {
        setShowDeleteModal(false);
        loadProducts();
      }
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#14532D" />
        <Text style={styles.loadingText}>Loading products...</Text>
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
          <Text style={styles.eyebrow}>PRODUCT MANAGEMENT</Text>
          <Text style={styles.heading}>All Products</Text>
          <Text style={styles.subtitle}>
            Review and moderate platform products
          </Text>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Search size={18} color="#89968B" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#89968B"
          />
        </View>

        {/* Product Count */}
        <Text style={styles.countText}>
          {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
        </Text>

        {/* Products List */}
        {filteredProducts.length === 0 ? (
          <View style={styles.emptyCard}>
            <Package size={48} color="#568363" />
            <Text style={styles.emptyTitle}>No products found</Text>
            <Text style={styles.emptyText}>
              {searchQuery ? "Try adjusting your search" : "No products listed yet"}
            </Text>
          </View>
        ) : (
          filteredProducts.map((product) => (
            <View key={product.id} style={styles.productCard}>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{product.name}</Text>
                <View style={styles.productMeta}>
                  <View style={styles.metaItem}>
                    <Sprout size={14} color="#89968B" />
                    <Text style={styles.metaText}>{product.category_name || product.category || "N/A"}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <MapPin size={14} color="#89968B" />
                    <Text style={styles.metaText}>{product.location || "N/A"}</Text>
                  </View>
                </View>
                <Text style={styles.farmerName}>
                  By: {product.farmer_name || "Unknown Farmer"}
                </Text>
              </View>
              <View style={styles.productRight}>
                <Text style={styles.productPrice}>
                  ₹{parseFloat(product.price).toFixed(0)}
                </Text>
                <Text style={styles.productStock}>
                  Stock: {product.stock || 0}
                </Text>
              </View>
              <Pressable
                style={styles.deleteButton}
                onPress={() => handleDelete(product)}
              >
                <Trash2 size={18} color="#DC2626" />
              </Pressable>
            </View>
          ))
        )}

        <Text style={styles.footer}>
          KHETAURA · ADMIN PANEL
        </Text>
      </ScrollView>

      <ConfirmModal
        visible={showDeleteModal}
        title="Delete Product"
        message={`Are you sure you want to delete "${selectedProduct?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteModal(false)}
        type="danger"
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
  productCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E9EFE6",
    marginBottom: 12,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 15,
    fontWeight: "800",
    color: "#254B32",
    marginBottom: 6,
  },
  productMeta: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 6,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    color: "#89958B",
  },
  farmerName: {
    fontSize: 11,
    color: "#89958B",
  },
  productRight: {
    alignItems: "flex-end",
    marginRight: 12,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: "900",
    color: "#245B38",
  },
  productStock: {
    fontSize: 11,
    color: "#89958B",
    marginTop: 4,
  },
  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
  },
  footer: {
    textAlign: "center",
    color: "#A0AAA0",
    fontSize: 10,
    marginTop: 18,
  },
});
