
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from "react-native";

import { useCart } from "../context/CartContext";

export default function CartTest() {
  const {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartCount,
    cartTotal,
  } = useCart();

  const testProduct = {
    name: "Fresh Tomatoes",
    price: "₹30",
    unit: "kg",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337",
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>KhetAura Cart Test</Text>

      <Text style={styles.info}>Cart Items: {cartCount}</Text>
      <Text style={styles.info}>Total: ₹{cartTotal}</Text>

      <Pressable
        style={styles.button}
        onPress={() => addToCart(testProduct)}
      >
        <Text style={styles.buttonText}>Add Tomatoes</Text>
      </Pressable>

      {cartItems.map((item) => (
        <View key={item.name} style={styles.card}>
          <Text style={styles.product}>{item.name}</Text>
          <Text>Price: {item.price}</Text>
          <Text>Quantity: {item.quantity}</Text>

          <View style={styles.row}>
            <Pressable
              style={styles.smallButton}
              onPress={() =>
                updateQuantity(item.name, item.quantity - 1)
              }
            >
              <Text style={styles.buttonText}>-</Text>
            </Pressable>

            <Pressable
              style={styles.smallButton}
              onPress={() =>
                updateQuantity(item.name, item.quantity + 1)
              }
            >
              <Text style={styles.buttonText}>+</Text>
            </Pressable>

            <Pressable
              style={styles.removeButton}
              onPress={() => removeFromCart(item.name)}
            >
              <Text style={styles.buttonText}>Remove</Text>
            </Pressable>
          </View>
        </View>
      ))}

      <Pressable style={styles.clearButton} onPress={clearCart}>
        <Text style={styles.buttonText}>Clear Cart</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 60,
    backgroundColor: "#F6F8F2",
  },
  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: "#245B38",
    marginBottom: 20,
  },
  info: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#245B38",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: 15,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
  },
  product: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
  },
  smallButton: {
    backgroundColor: "#245B38",
    padding: 12,
    borderRadius: 8,
  },
  removeButton: {
    backgroundColor: "#B83A3A",
    padding: 12,
    borderRadius: 8,
  },
  clearButton: {
    backgroundColor: "#555555",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 15,
  },
});
