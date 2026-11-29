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
  Plus,
  Image as ImageIcon,
  X,
  Save,
  Package,
} from "lucide-react-native";

import AppLogo from "../../components/common/AppLogo";
import BackButton from "../../components/common/BackButton";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

export default function AddProductScreen() {
  const { user, token } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("kg");
  const [stock, setStock] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSave = async () => {
    if (!name.trim() || !category.trim() || !price.trim() || !stock.trim()) {
      Alert.alert("Validation Error", "Please fill in all required fields.");
      return;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      Alert.alert("Invalid Price", "Please enter a valid price.");
      return;
    }

    const stockNum = parseInt(stock);
    if (isNaN(stockNum) || stockNum < 0) {
      Alert.alert("Invalid Stock", "Please enter a valid stock quantity.");
      return;
    }

    setLoading(true);

    const productData = {
      name,
      description,
      category,
      price: priceNum,
      unit,
      stock: stockNum,
      image_url: imageUrl || null,
      location: user?.location || "",
    };

    try {
      const result = await api.createProduct(productData, token);
      
      if (result.success) {
        Alert.alert(
          "Product Added!",
          "Your product has been listed successfully.",
          [
            {
              text: "OK",
              onPress: () => router.back(),
            },
          ]
        );
      }
    } catch (error) {
      Alert.alert("Error", error.message || "Failed to add product. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const units = ["kg", "g", "piece", "bunch", "dozen", "liter", "ml"];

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

        <BackButton fallback="/(farmer)/dashboard" />

        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.eyebrow}>ADD NEW PRODUCT</Text>
          <Text style={styles.heading}>List Your Harvest</Text>
          <Text style={styles.subtitle}>
            Add your agricultural products to the marketplace
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Product Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Fresh Tomatoes"
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Category *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Vegetables"
              value={category}
              onChangeText={setCategory}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Description</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Describe your product..."
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, styles.half]}>
              <Text style={styles.inputLabel}>Price (₹) *</Text>
              <TextInput
                style={styles.input}
                placeholder="40"
                value={price}
                onChangeText={setPrice}
                keyboardType="decimal-pad"
              />
            </View>

            <View style={[styles.inputGroup, styles.half]}>
              <Text style={styles.inputLabel}>Unit *</Text>
              <TextInput
                style={styles.input}
                placeholder="kg"
                value={unit}
                onChangeText={setUnit}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Stock Quantity *</Text>
            <TextInput
              style={styles.input}
              placeholder="100"
              value={stock}
              onChangeText={setStock}
              keyboardType="number-pad"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Image URL (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="https://example.com/image.jpg"
              value={imageUrl}
              onChangeText={setImageUrl}
              autoCapitalize="none"
            />
          </View>

          {/* Unit Suggestions */}
          <View style={styles.suggestionSection}>
            <Text style={styles.suggestionTitle}>Common Units:</Text>
            <View style={styles.suggestionContainer}>
              {units.map((u) => (
                <Pressable
                  key={u}
                  style={[
                    styles.suggestionChip,
                    unit === u && styles.suggestionChipActive,
                  ]}
                  onPress={() => setUnit(u)}
                >
                  <Text
                    style={[
                      styles.suggestionText,
                      unit === u && styles.suggestionTextActive,
                    ]}
                  >
                    {u}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Save Button */}
          <Pressable
            style={({ pressed }) => [
              styles.saveButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleSave}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Save size={19} color="#FFFFFF" />
                <Text style={styles.saveButtonText}>List Product</Text>
              </>
            )}
          </Pressable>
        </View>

        <Text style={styles.footer}>
          KHETAURA · FARMER PORTAL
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
    paddingBottom: 45,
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
  form: {
    marginBottom: 25,
  },
  inputGroup: {
    marginBottom: 18,
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  half: {
    flex: 1,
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
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  suggestionSection: {
    marginBottom: 24,
  },
  suggestionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#89958B",
    marginBottom: 10,
  },
  suggestionContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  suggestionChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E9EFE6",
  },
  suggestionChipActive: {
    backgroundColor: "#14532D",
    borderColor: "#14532D",
  },
  suggestionText: {
    fontSize: 12,
    color: "#89958B",
    fontWeight: "600",
  },
  suggestionTextActive: {
    color: "#FFFFFF",
  },
  saveButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#14532D",
    paddingVertical: 17,
    borderRadius: 14,
    gap: 12,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  footer: {
    textAlign: "center",
    color: "#A0AAA0",
    fontSize: 10,
  },
});
