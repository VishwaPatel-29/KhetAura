
import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";

import { useLocalSearchParams } from "expo-router";

import {
  MapPin,
  Star,
  Heart,
  Plus,
  Minus,
  ShoppingCart,
  ShieldCheck,
  Truck,
  Leaf,
  Package,
  ArrowRight,
  CheckCircle2,
} from "lucide-react-native";

import AppLogo from "../../components/common/AppLogo";
import BackButton from "../../components/common/BackButton";
import { useCart } from "../../context/CartContext";
import Toast from "../../components/common/Toast";

export default function ProductDetailsScreen() {
  const params = useLocalSearchParams();
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [favorite, setFavorite] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  let product = null;

  try {
    const productData = Array.isArray(params.product)
      ? params.product[0]
      : params.product;

    if (productData) {
      product = JSON.parse(productData);
    }
  } catch (error) {
    product = null;
  }

  if (!product || !product.name) {
    return (
      <View style={styles.errorScreen}>
        <BackButton fallback="/(buyer)/marketplace" />
        <Package size={45} color="#398052" />
        <Text style={styles.errorTitle}>Product not available</Text>
        <Text style={styles.errorText}>
          Please return to the marketplace and select a product.
        </Text>
      </View>
    );
  }

  const totalPrice = product.price * quantity;

  const increaseQuantity = () => {
    setQuantity((current) => current + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((current) => current - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity,
    });
    setToastMessage(`${quantity} ${product.unit || 'item'} of ${product.name} added to cart`);
    setToastType("success");
    setToastVisible(true);
  };

  const buyNow = () => {
    addToCart({
      ...product,
      quantity,
    });
    router.push("/(buyer)/checkout");
  };
  

  return (
    <View style={styles.screen}>
      <Toast
        visible={toastVisible}
        message={toastMessage}
        type={toastType}
        onHide={() => setToastVisible(false)}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.page}>
          {/* HEADER */}
          <View style={styles.header}>
            <AppLogo size="header" />

            <View style={styles.headerTag}>
              <Leaf size={13} color="#34764A" />
              <Text style={styles.headerTagText}>FRESH & NATURAL</Text>
            </View>
          </View>

          {/* BACK BUTTON */}
          <BackButton fallback="/(buyer)/marketplace" />

          {/* PRODUCT IMAGE */}
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: product.image }}
              style={styles.productImage}
              resizeMode="cover"
            />

            <View style={styles.imageOverlay} />

            <View style={styles.freshBadge}>
              <CheckCircle2 size={13} color="#FFFFFF" />
              <Text style={styles.freshBadgeText}>
                {product.tag || "FRESH PRODUCE"}
              </Text>
            </View>

            <Pressable
              style={styles.favoriteButton}
              onPress={() => setFavorite(!favorite)}
            >
              <Heart
                size={21}
                color={favorite ? "#E05252" : "#36543D"}
                fill={favorite ? "#E05252" : "transparent"}
              />
            </Pressable>

            <View style={styles.imageCaption}>
              <Text style={styles.imageCaptionText}>
                FROM LOCAL FARMERS
              </Text>
            </View>
          </View>

          {/* PRODUCT INFORMATION */}
          <View style={styles.productInfo}>
            <View style={styles.categoryRow}>
              <Text style={styles.categoryText}>
                {product.category || "Fresh Produce"}
              </Text>

              <View style={styles.rating}>
                <Star size={14} color="#D89A32" fill="#D89A32" />
                <Text style={styles.ratingText}>
                  {product.rating || "New"}
                </Text>
              </View>
            </View>

            <Text style={styles.productName}>{product.name}</Text>

            <View style={styles.locationRow}>
              <MapPin size={15} color="#7D9180" />
              <Text style={styles.locationText}>
                Available from {product.location || "Local farms"}
              </Text>
            </View>

            <View style={styles.priceSection}>
              <View>
                <Text style={styles.price}>
                  ₹{product.price}
                  <Text style={styles.unit}> / {product.unit || "kg"}</Text>
                </Text>
                <Text style={styles.priceCaption}>
                  Listed price per {product.unit || "kg"}
                </Text>
              </View>

              <View style={styles.availabilityBadge}>
                <View style={styles.availabilityDot} />
                <Text style={styles.availabilityText}>Listed</Text>
              </View>
            </View>

            <View style={styles.divider} />

            {/* FARMER CARD */}
            <Text style={styles.sectionTitle}>Meet the farmer</Text>

            <View style={styles.farmerCard}>
              <View style={styles.farmerAvatar}>
                <Leaf size={25} color="#34764A" />
              </View>

              <View style={styles.farmerInfo}>
                <Text style={styles.farmerName}>
                  {product.farmer || "Local Farmer"}
                </Text>
                <View style={styles.farmerLocation}>
                  <MapPin size={12} color="#89988B" />
                  <Text style={styles.farmerLocationText}>
                    {product.location || "Local area"}
                  </Text>
                </View>
                <Text style={styles.farmerCaption}>
                  Product listed on KhetAura
                </Text>
              </View>

              <View style={styles.farmerIcon}>
                <ShieldCheck size={22} color="#34764A" />
              </View>
            </View>

            {/* ABOUT PRODUCT */}
            <View style={styles.aboutSection}>
              <Text style={styles.sectionTitle}>About this produce</Text>

              <Text style={styles.description}>
                Explore {product.name.toLowerCase()} directly from the
                farmer's listing. KhetAura helps buyers discover local
                agricultural products and connect with farmers.
              </Text>

              <View style={styles.featureList}>
                <View style={styles.featureItem}>
                  <View style={styles.featureIcon}>
                    <Leaf size={18} color="#34764A" />
                  </View>
                  <View style={styles.featureTextContainer}>
                    <Text style={styles.featureTitle}>Farm listed</Text>
                    <Text style={styles.featureSubtitle}>
                      Discover local produce
                    </Text>
                  </View>
                </View>

                <View style={styles.featureItem}>
                  <View style={styles.featureIcon}>
                    <Truck size={18} color="#34764A" />
                  </View>
                  <View style={styles.featureTextContainer}>
                    <Text style={styles.featureTitle}>Direct connection</Text>
                    <Text style={styles.featureSubtitle}>
                      Discover farmers directly
                    </Text>
                  </View>
                </View>

                <View style={styles.featureItem}>
                  <View style={styles.featureIcon}>
                    <ShieldCheck size={18} color="#34764A" />
                  </View>
                  <View style={styles.featureTextContainer}>
                    <Text style={styles.featureTitle}>Transparent pricing</Text>
                    <Text style={styles.featureSubtitle}>
                      See the listed product price
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.divider} />

            {/* QUANTITY */}
            <View style={styles.quantitySection}>
              <View>
                <Text style={styles.sectionTitle}>Choose quantity</Text>
                <Text style={styles.quantitySubtitle}>
                  Select how much you need
                </Text>
              </View>

              <View style={styles.quantityControl}>
                <Pressable
                  style={[
                    styles.quantityButton,
                    quantity === 1 && styles.disabledButton,
                  ]}
                  onPress={decreaseQuantity}
                  disabled={quantity === 1}
                >
                  <Minus size={17} color="#245B38" />
                </Pressable>

                <Text style={styles.quantityValue}>{quantity}</Text>

                <Pressable
                  style={styles.quantityButton}
                  onPress={increaseQuantity}
                >
                  <Plus size={17} color="#FFFFFF" />
                </Pressable>
              </View>
            </View>

            {/* PRICE SUMMARY */}
            <View style={styles.totalCard}>
              <View>
                <Text style={styles.totalLabel}>Total amount</Text>
                <Text style={styles.totalQuantity}>
                  {quantity} {product.unit || "kg"} × ₹{product.price}
                </Text>
              </View>

              <Text style={styles.totalPrice}>₹{totalPrice}</Text>
            </View>

            {/* TRUST MESSAGE */}
            <View style={styles.trustBanner}>
              <ShieldCheck size={23} color="#D8EBD4" />
              <View style={styles.trustTextContainer}>
                <Text style={styles.trustTitle}>
                  Supporting India's farmers
                </Text>
                <Text style={styles.trustSubtitle}>
                  Discover local agricultural produce with KhetAura.
                </Text>
              </View>
            </View>

            <Text style={styles.footer}>
              KHETAURA · GROWN WITH CARE
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* BOTTOM ACTIONS */}
      <View style={styles.bottomActions}>
        <Pressable
          style={styles.addToCartButton}
          onPress={handleAddToCart}
        >
          <ShoppingCart size={19} color="#245B38" />
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </Pressable>

        <Pressable
          style={styles.buyButton}
          onPress={buyNow}
        >
          <Text style={styles.buyButtonText}>Buy Now</Text>
          <ArrowRight size={18} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F7F8F1",
  },
  scrollContent: {
    paddingBottom: 25,
  },
  page: {
    width: "100%",
    maxWidth: 850,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  headerTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#EAF2E5",
    paddingHorizontal: 11,
    paddingVertical: 9,
    borderRadius: 20,
  },
  headerTagText: {
    color: "#34764A",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.6,
  },
  imageContainer: {
    height: 290,
    borderRadius: 25,
    overflow: "hidden",
    backgroundColor: "#E6EDE1",
    position: "relative",
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(15, 38, 21, 0.08)",
  },
  freshBadge: {
    position: "absolute",
    top: 15,
    left: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#245B38",
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
  },
  freshBadgeText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  favoriteButton: {
    position: "absolute",
    top: 14,
    right: 14,
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  imageCaption: {
    position: "absolute",
    bottom: 14,
    left: 15,
    backgroundColor: "#FFFFFFE8",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9,
  },
  imageCaptionText: {
    color: "#315D3B",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.8,
  },
  productInfo: {
    paddingTop: 23,
  },
  categoryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  categoryText: {
    color: "#398052",
    backgroundColor: "#E8F2E5",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 8,
    fontSize: 10,
    fontWeight: "800",
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  ratingText: {
    color: "#5D6D60",
    fontSize: 12,
    fontWeight: "800",
  },
  productName: {
    color: "#1D402A",
    fontSize: 29,
    fontWeight: "900",
    marginTop: 13,
    letterSpacing: -0.7,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
  },
  locationText: {
    color: "#829087",
    fontSize: 12,
  },
  priceSection: {
    marginTop: 23,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 17,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E8EDE5",
  },
  price: {
    color: "#1D693A",
    fontSize: 27,
    fontWeight: "900",
  },
  unit: {
    color: "#849187",
    fontSize: 13,
    fontWeight: "600",
  },
  priceCaption: {
    color: "#98A49A",
    fontSize: 10,
    marginTop: 4,
  },
  availabilityBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#EAF4E8",
    paddingHorizontal: 11,
    paddingVertical: 9,
    borderRadius: 20,
  },
  availabilityDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: "#398052",
  },
  availabilityText: {
    color: "#34764A",
    fontSize: 10,
    fontWeight: "800",
  },
  divider: {
    height: 1,
    backgroundColor: "#E6EBE2",
    marginVertical: 25,
  },
  sectionTitle: {
    color: "#21452E",
    fontSize: 18,
    fontWeight: "900",
  },
  farmerCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E7ECE4",
    borderRadius: 18,
    padding: 15,
    marginTop: 15,
    gap: 12,
  },
  farmerAvatar: {
    width: 53,
    height: 53,
    borderRadius: 17,
    backgroundColor: "#EAF3E5",
    alignItems: "center",
    justifyContent: "center",
  },
  farmerInfo: {
    flex: 1,
  },
  farmerName: {
    color: "#244B33",
    fontSize: 14,
    fontWeight: "900",
  },
  farmerLocation: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 5,
  },
  farmerLocationText: {
    color: "#89968B",
    fontSize: 10,
  },
  farmerCaption: {
    color: "#A0AAA1",
    fontSize: 9,
    marginTop: 5,
  },
  farmerIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: "#EDF5E9",
    alignItems: "center",
    justifyContent: "center",
  },
  aboutSection: {
    marginTop: 25,
  },
  description: {
    color: "#78867B",
    fontSize: 12,
    lineHeight: 21,
    marginTop: 10,
  },
  featureList: {
    marginTop: 17,
    gap: 15,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#EAF2E5",
    alignItems: "center",
    justifyContent: "center",
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    color: "#31563A",
    fontSize: 12,
    fontWeight: "800",
  },
  featureSubtitle: {
    color: "#98A49A",
    fontSize: 10,
    marginTop: 3,
  },
  quantitySection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  quantitySubtitle: {
    color: "#929E94",
    fontSize: 10,
    marginTop: 5,
  },
  quantityControl: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5EBE2",
    borderRadius: 13,
    padding: 5,
    gap: 14,
  },
  quantityButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#237A43",
    alignItems: "center",
    justifyContent: "center",
  },
  disabledButton: {
    backgroundColor: "#E6EDE4",
  },
  quantityValue: {
    color: "#244B33",
    fontSize: 15,
    fontWeight: "900",
    minWidth: 15,
    textAlign: "center",
  },
  totalCard: {
    marginTop: 22,
    backgroundColor: "#EAF2E5",
    borderRadius: 17,
    padding: 17,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    color: "#315D3B",
    fontSize: 13,
    fontWeight: "900",
  },
  totalQuantity: {
    color: "#7A8C7C",
    fontSize: 10,
    marginTop: 5,
  },
  totalPrice: {
    color: "#1B6637",
    fontSize: 25,
    fontWeight: "900",
  },
  trustBanner: {
    backgroundColor: "#245B38",
    borderRadius: 17,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    marginTop: 23,
  },
  trustTextContainer: {
    flex: 1,
  },
  trustTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  trustSubtitle: {
    color: "#D4E5D4",
    fontSize: 10,
    marginTop: 5,
    lineHeight: 16,
  },
  footer: {
    color: "#A0AAA1",
    textAlign: "center",
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.2,
    marginTop: 22,
    marginBottom: 10,
  },
  bottomActions: {
    flexDirection: "row",
    gap: 11,
    paddingHorizontal: 18,
    paddingVertical: 13,
    paddingBottom: 17,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E8EDE5",
  },
  addToCartButton: {
    flex: 1,
    height: 53,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#B9D0B9",
    backgroundColor: "#F1F6ED",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },
  addToCartText: {
    color: "#245B38",
    fontSize: 12,
    fontWeight: "900",
  },
  buyButton: {
    flex: 1,
    height: 53,
    borderRadius: 15,
    backgroundColor: "#237A43",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  buyButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },
  errorScreen: {
    flex: 1,
    backgroundColor: "#F7F8F1",
    padding: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  errorTitle: {
    color: "#21452E",
    fontSize: 20,
    fontWeight: "900",
    marginTop: 18,
  },
  errorText: {
    color: "#89968B",
    fontSize: 12,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 20,
  },
});
