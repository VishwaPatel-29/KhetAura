import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  TextInput,
  Alert,
  ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import {
  MapPin,
  Phone,
  Truck,
  ShieldCheck,
  ArrowRight,
  ShoppingBasket,
} from "lucide-react-native";

import AppLogo from "../../components/common/AppLogo";
import BackButton from "../../components/common/BackButton";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

export default function CheckoutScreen() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user, token } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [deliveryCity, setDeliveryCity] = useState(user?.location || "");
  const [deliveryPhone, setDeliveryPhone] = useState(user?.phone || "");

  const handlePlaceOrder = async () => {
    if (!deliveryAddress.trim()) {
      Alert.alert("Address Required", "Please enter your delivery address.");
      return;
    }

    if (!deliveryCity.trim()) {
      Alert.alert("City Required", "Please enter your city.");
      return;
    }

    if (!deliveryPhone.trim() || deliveryPhone.replace(/\D/g, "").length !== 10) {
      Alert.alert("Invalid Phone", "Please enter a valid 10-digit phone number.");
      return;
    }

    if (cartItems.length === 0) {
      Alert.alert("Empty Cart", "Your cart is empty.");
      return;
    }

    setLoading(true);

    const orderData = {
      items: cartItems.map(item => ({
        product_id: item.id,
        quantity: item.quantity,
      })),
      delivery_address: deliveryAddress,
      delivery_city: deliveryCity,
      delivery_phone: deliveryPhone,
    };

    try {
      const result = await api.createOrder(orderData, token);
      
      if (result.success) {
        clearCart();
        Alert.alert(
          "Order Placed Successfully!",
          "Your order has been received. Thank you for shopping with KhetAura!",
          [
            {
              text: "View Orders",
              onPress: () => router.replace("/(buyer)/orders"),
            },
            {
              text: "Continue Shopping",
              onPress: () => router.replace("/(buyer)/home"),
            },
          ]
        );
      }
    } catch (error) {
      Alert.alert("Order Failed", error.message || "Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    const number = Number(String(price).replace(/[^\d.]/g, ""));
    return `₹${number.toFixed(0)}`;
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
          <View style={styles.cartIcon}>
            <ShoppingBasket size={21} color="#245B38" />
          </View>
        </View>

        <BackButton fallback="/(buyer)/cart" />

        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.eyebrow}>COMPLETE YOUR PURCHASE</Text>
          <Text style={styles.heading}>Checkout</Text>
          <Text style={styles.subtitle}>
            Review your order and enter delivery details
          </Text>
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          
          {cartItems.map((item) => (
            <View key={item.name} style={styles.orderItem}>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
              </View>
              <Text style={styles.itemPrice}>
                {formatPrice(item.price * item.quantity)}
              </Text>
            </View>
          ))}

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(cartTotal)}</Text>
          </View>
        </View>

        {/* Delivery Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Details</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Delivery Address</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your full address"
              value={deliveryAddress}
              onChangeText={setDeliveryAddress}
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>City</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your city"
              value={deliveryCity}
              onChangeText={setDeliveryCity}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Phone Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your phone number"
              value={deliveryPhone}
              onChangeText={setDeliveryPhone}
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>
        </View>

        {/* Delivery Info */}
        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Truck size={22} color="#245B38" />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Delivery Information</Text>
            <Text style={styles.infoText}>
              Delivery will be arranged based on your location. You will be contacted to confirm delivery timing.
            </Text>
          </View>
        </View>

        {/* Place Order Button */}
        <Pressable
          style={({ pressed }) => [
            styles.checkoutButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={handlePlaceOrder}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Text style={styles.checkoutButtonText}>Place Order</Text>
              <ArrowRight size={19} color="#FFFFFF" />
            </>
          )}
        </Pressable>

        {/* Security Note */}
        <View style={styles.securityRow}>
          <ShieldCheck size={16} color="#568363" />
          <Text style={styles.securityText}>
            Secure checkout with KhetAura
          </Text>
        </View>

        <Text style={styles.footer}>
          Thank you for supporting local farmers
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  cartIcon: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: "#E8F0E6",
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
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#254B32",
    marginBottom: 15,
  },
  orderItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E9EFE6",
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
    fontSize: 12,
    color: "#89958B",
    marginTop: 3,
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
  inputGroup: {
    marginBottom: 18,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#254B32",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E9EFE6",
    fontSize: 14,
    color: "#254B32",
  },
  infoCard: {
    flexDirection: "row",
    backgroundColor: "#EAF2E7",
    borderRadius: 14,
    padding: 14,
    marginBottom: 25,
    gap: 12,
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#245B38",
    marginBottom: 4,
  },
  infoText: {
    fontSize: 11,
    color: "#78877A",
    lineHeight: 16,
  },
  checkoutButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#245B38",
    paddingVertical: 17,
    borderRadius: 14,
    gap: 12,
    marginBottom: 15,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  checkoutButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  securityRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
    marginBottom: 15,
  },
  securityText: {
    color: "#839187",
    fontSize: 11,
  },
  footer: {
    textAlign: "center",
    color: "#A0AAA0",
    fontSize: 10,
  },
});
