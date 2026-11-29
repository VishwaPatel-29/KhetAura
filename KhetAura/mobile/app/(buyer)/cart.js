
import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Leaf,
  Truck,
  ShieldCheck,
  ArrowRight,
  ShoppingBasket,
} from "lucide-react-native";
import { router } from "expo-router";

import AppLogo from "../../components/common/AppLogo";
import BackButton from "../../components/common/BackButton";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

export default function CartScreen() {
  const {
    cartItems,
    cartCount,
    cartTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const formatPrice = (price) => {
    const number = Number(String(price).replace(/[^\d.]/g, ""));
    return `₹${number.toFixed(0)}`;
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      Alert.alert(
        "Login Required",
        "Please login to proceed with checkout",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Login", onPress: () => router.push("/login") },
        ]
      );
      return;
    }
    router.push("/(buyer)/checkout");
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <AppLogo size="header" />
          <View style={styles.headerIcon}>
            <ShoppingBag size={21} color="#245B38" />
          </View>
        </View>

        <BackButton fallback="/(buyer)/marketplace" />

        {/* Title */}
        <View style={styles.titleSection}>
          <View>
            <Text style={styles.eyebrow}>YOUR SELECTION</Text>
            <Text style={styles.heading}>My Cart</Text>
            <Text style={styles.subtitle}>
              Fresh from farms, ready for you.
            </Text>
          </View>

          <View style={styles.countBadge}>
            <ShoppingBasket size={17} color="#245B38" />
            <Text style={styles.countText}>{cartCount} items</Text>
          </View>
        </View>

        {cartItems.length === 0 ? (
          /* Empty Cart */
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <ShoppingBasket size={48} color="#568363" />
            </View>

            <Text style={styles.emptyTitle}>Your cart is waiting!</Text>
            <Text style={styles.emptyText}>
              Looks like you haven't added anything yet.
              Explore fresh farm products and find something you love.
            </Text>

            <Pressable
              style={styles.shopButton}
              onPress={() => router.push("/(buyer)/marketplace")}
            >
              <Text style={styles.shopButtonText}>Explore Marketplace</Text>
              <ArrowRight size={18} color="#FFFFFF" />
            </Pressable>
          </View>
        ) : (
          <>
            {/* Cart Items */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Your Products</Text>

              <Pressable
                onPress={() =>
                  Alert.alert(
                    "Clear Cart",
                    "Remove all products from your cart?",
                    [
                      { text: "Cancel", style: "cancel" },
                      {
                        text: "Clear",
                        style: "destructive",
                        onPress: clearCart,
                      },
                    ]
                  )
                }
              >
                <Text style={styles.clearText}>Clear all</Text>
              </Pressable>
            </View>

            {cartItems.map((item) => (
              <View key={item.name} style={styles.productCard}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.productImage}
                  resizeMode="cover"
                />

                <View style={styles.productDetails}>
                  <Text style={styles.productName} numberOfLines={2}>
                    {item.name}
                  </Text>

                  <Text style={styles.farmerName} numberOfLines={1}>
                    {item.farmer || "Local Farm"}
                  </Text>

                  <Text style={styles.productPrice}>
                    {formatPrice(item.price)}
                    <Text style={styles.unitText}>
                      {" "}/ {item.unit || "unit"}
                    </Text>
                  </Text>

                  <View style={styles.quantityRow}>
                    <View style={styles.quantityControl}>
                      <Pressable
                        style={styles.quantityButton}
                        onPress={() =>
                          updateQuantity(item.name, item.quantity - 1)
                        }
                      >
                        <Minus size={15} color="#245B38" />
                      </Pressable>

                      <Text style={styles.quantityText}>
                        {item.quantity}
                      </Text>

                      <Pressable
                        style={styles.quantityButton}
                        onPress={() =>
                          updateQuantity(item.name, item.quantity + 1)
                        }
                      >
                        <Plus size={15} color="#245B38" />
                      </Pressable>
                    </View>

                    <Pressable
                      style={styles.deleteButton}
                      onPress={() =>
                        removeFromCart(item.name)
                      }
                    >
                      <Trash2 size={17} color="#C04C43" />
                    </Pressable>
                  </View>
                </View>
              </View>
            ))}

            {/* Delivery Information */}
            <View style={styles.deliveryCard}>
              <View style={styles.deliveryIcon}>
                <Truck size={22} color="#245B38" />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.deliveryTitle}>
                  Freshness at your doorstep
                </Text>
                <Text style={styles.deliverySubtitle}>
                  Delivery details will be confirmed at checkout.
                </Text>
              </View>
            </View>

            {/* Price Summary */}
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Order Summary</Text>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Total items</Text>
                <Text style={styles.summaryValue}>{cartCount}</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryValue}>
                  ₹{cartTotal.toFixed(0)}
                </Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Delivery fee</Text>
                <Text style={styles.freeText}>To be calculated</Text>
              </View>

              <View style={styles.summaryDivider} />

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Estimated Total</Text>
                <Text style={styles.totalPrice}>
                  ₹{cartTotal.toFixed(0)}
                </Text>
              </View>

              <Text style={styles.taxNote}>
                Delivery charges and final amount will be confirmed before
                payment.
              </Text>

              <Pressable
                style={({ pressed }) => [
                  styles.checkoutButton,
                  pressed && { opacity: 0.85 },
                ]}
                onPress={handleCheckout}
              >
                <Text style={styles.checkoutText}>Proceed to Checkout</Text>
                <ArrowRight size={19} color="#FFFFFF" />
              </Pressable>

              <View style={styles.secureRow}>
                <ShieldCheck size={16} color="#568363" />
                <Text style={styles.secureText}>
                  Secure shopping with KhetAura
                </Text>
              </View>
            </View>
          </>
        )}

        {/* Bottom Trust Section */}
        <View style={styles.trustCard}>
          <Leaf size={20} color="#568363" />
          <Text style={styles.trustText}>
            Supporting local farmers. Bringing fresh produce to your home.
          </Text>
        </View>

        <Text style={styles.footer}>Grown with care. Delivered with trust.</Text>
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
    maxWidth: 900,
    width: "100%",
    alignSelf: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: "#E8F0E6",
    justifyContent: "center",
    alignItems: "center",
  },
  titleSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
  countBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E7F0E5",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 6,
  },
  countText: {
    color: "#245B38",
    fontSize: 12,
    fontWeight: "800",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#254B32",
  },
  clearText: {
    color: "#B84D43",
    fontSize: 13,
    fontWeight: "700",
  },
  productCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    padding: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#EAF0E7",
    shadowColor: "#254B32",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  productImage: {
    width: 112,
    height: 125,
    borderRadius: 14,
    backgroundColor: "#E8EEE5",
  },
  productDetails: {
    flex: 1,
    paddingLeft: 14,
    justifyContent: "space-between",
    paddingVertical: 3,
  },
  productName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#254B32",
  },
  farmerName: {
    fontSize: 11,
    color: "#89958B",
    marginTop: 4,
  },
  productPrice: {
    fontSize: 19,
    color: "#245B38",
    fontWeight: "900",
    marginTop: 6,
  },
  unitText: {
    fontSize: 11,
    color: "#89958B",
    fontWeight: "500",
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
  },
  quantityControl: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFF4EC",
    borderRadius: 10,
    padding: 3,
    gap: 13,
  },
  quantityButton: {
    width: 27,
    height: 27,
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#245B38",
  },
  deleteButton: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: "#FFF0EE",
    justifyContent: "center",
    alignItems: "center",
  },
  deliveryCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EAF2E7",
    padding: 16,
    borderRadius: 16,
    marginTop: 8,
    marginBottom: 20,
    gap: 13,
  },
  deliveryIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  deliveryTitle: {
    fontSize: 13,
    color: "#245B38",
    fontWeight: "800",
  },
  deliverySubtitle: {
    fontSize: 11,
    color: "#78877A",
    marginTop: 4,
  },
  summaryCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E9EFE6",
  },
  summaryTitle: {
    fontSize: 19,
    color: "#254B32",
    fontWeight: "900",
    marginBottom: 18,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  summaryLabel: {
    color: "#89958B",
    fontSize: 13,
  },
  summaryValue: {
    color: "#334A38",
    fontSize: 13,
    fontWeight: "700",
  },
  freeText: {
    color: "#8A8F72",
    fontSize: 11,
    fontWeight: "700",
  },
  summaryDivider: {
    height: 1,
    backgroundColor: "#E9EFE6",
    marginVertical: 7,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 8,
  },
  totalLabel: {
    color: "#254B32",
    fontSize: 15,
    fontWeight: "800",
  },
  totalPrice: {
    color: "#245B38",
    fontSize: 24,
    fontWeight: "900",
  },
  taxNote: {
    fontSize: 10,
    lineHeight: 16,
    color: "#929B91",
    marginBottom: 18,
  },
  checkoutButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#245B38",
    paddingVertical: 17,
    borderRadius: 14,
    gap: 12,
    shadowColor: "#245B38",
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  checkoutText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  secureRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
    marginTop: 15,
  },
  secureText: {
    color: "#839187",
    fontSize: 11,
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 23,
    paddingHorizontal: 25,
    paddingVertical: 42,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E9EFE6",
    marginTop: 5,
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
  trustCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: 16,
    marginTop: 22,
    backgroundColor: "#EAF2E7",
    borderRadius: 15,
  },
  trustText: {
    flex: 1,
    color: "#66806C",
    fontSize: 11,
    lineHeight: 17,
  },
  footer: {
    textAlign: "center",
    color: "#A0AAA0",
    fontSize: 10,
    marginTop: 18,
  },
});
