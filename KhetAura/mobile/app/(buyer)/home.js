
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  StatusBar,
  Alert,
} from "react-native";
import { router } from "expo-router";

import AppLogo from "../../components/common/AppLogo";
import { useCart } from "../../context/CartContext";
import COLORS from "../../constants/colors";

const categories = [
  { id: "all", name: "All", emoji: "🌿" },
  { id: "vegetables", name: "Vegetables", emoji: "🥦" },
  { id: "fruits", name: "Fruits", emoji: "🍎" },
  { id: "grains", name: "Grains", emoji: "🌾" },
  { id: "dairy", name: "Dairy", emoji: "🥛" },
  { id: "organic", name: "Organic", emoji: "🍃" },
];

const products = [
  {
    id: "1",
    name: "Fresh Tomatoes",
    price: "₹40",
    unit: "kg",
    image: "🍅",
    category: "vegetables",
    farmer: "Ramesh Patel",
    tag: "BESTSELLER",
    rating: "4.9",
    location: "Ahmedabad",
  },
  {
    id: "2",
    name: "Organic Spinach",
    price: "₹25",
    unit: "bunch",
    image: "🥬",
    category: "vegetables",
    farmer: "Mahesh Parmar",
    tag: "ORGANIC",
    rating: "4.8",
    location: "Gandhinagar",
  },
  {
    id: "3",
    name: "Fresh Mangoes",
    price: "₹120",
    unit: "kg",
    image: "🥭",
    category: "fruits",
    farmer: "Kiran Shah",
    tag: "POPULAR",
    rating: "4.9",
    location: "Anand",
  },
  {
    id: "4",
    name: "Farm Potatoes",
    price: "₹30",
    unit: "kg",
    image: "🥔",
    category: "vegetables",
    farmer: "Suresh Patel",
    tag: "FRESH",
    rating: "4.7",
    location: "Kalol",
  },
  {
    id: "5",
    name: "Premium Wheat",
    price: "₹45",
    unit: "kg",
    image: "🌾",
    category: "grains",
    farmer: "Dinesh Thakor",
    tag: "QUALITY",
    rating: "4.8",
    location: "Mehsana",
  },
  {
    id: "6",
    name: "Fresh Bananas",
    price: "₹50",
    unit: "dozen",
    image: "🍌",
    category: "fruits",
    farmer: "Ravi Patel",
    tag: "FRESH",
    rating: "4.9",
    location: "Vadodara",
  },
];

const features = [
  {
    emoji: "🌱",
    title: "Farm Fresh",
    subtitle: "Direct from farms",
  },
  {
    emoji: "🚚",
    title: "Fast Delivery",
    subtitle: "At your doorstep",
  },
  {
    emoji: "🤝",
    title: "Fair Prices",
    subtitle: "Support local farmers",
  },
];

export default function BuyerHome() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");

  const { addToCart, cartCount } = useCart();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.farmer.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product) => {
    addToCart({
      ...product,
      quantity: 1,
    });

    Alert.alert(
      "Added to your basket! 🌿",
      `${product.name} has been added to your cart.`
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={COLORS.background}
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.brandSection}>
            <AppLogo />
            <View style={styles.locationSection}>
              <Text style={styles.locationLabel}>
                YOUR DELIVERY LOCATION
              </Text>
              <Pressable style={styles.locationButton}>
                <Text style={styles.locationText}>
                  📍 Ahmedabad, Gujarat
                </Text>
                <Text style={styles.locationArrow}>⌄</Text>
              </Pressable>
            </View>
          </View>

          <Pressable
            style={styles.headerCart}
            onPress={() => router.push("/(buyer)/cart")}
          >
            <Text style={styles.headerCartIcon}>🛒</Text>

            {cartCount > 0 && (
              <View style={styles.cartCountBadge}>
                <Text style={styles.cartCountText}>
                  {cartCount}
                </Text>
              </View>
            )}
          </Pressable>
        </View>

        {/* GREETING */}
        <View style={styles.greetingSection}>
          <Text style={styles.greeting}>
            Hello, Food Lover! 👋
          </Text>
          <Text style={styles.greetingSubtitle}>
            What fresh goodness are you looking for today?
          </Text>
        </View>

        {/* SEARCH */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Search vegetables, fruits, grains..."
            placeholderTextColor="#9AA49A"
            value={search}
            onChangeText={setSearch}
          />

          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Text style={styles.clearSearch}>✕</Text>
            </Pressable>
          )}
        </View>

        {/* HERO BANNER */}
        <View style={styles.heroBanner}>
          <View style={styles.heroContent}>
            <View style={styles.heroTag}>
              <Text style={styles.heroTagText}>
                ✨ FRESHNESS REDEFINED
              </Text>
            </View>

            <Text style={styles.heroTitle}>
              From Our{"\n"}Farms To Your{"\n"}Table.
            </Text>

            <Text style={styles.heroDescription}>
              Eat fresh. Live healthy.{"\n"}
              Support the farmers who feed us.
            </Text>

            <Pressable
              style={styles.heroButton}
              onPress={() =>
                router.push("/(buyer)/marketplace")
              }
            >
              <Text style={styles.heroButtonText}>
                Shop Fresh Products →
              </Text>
            </Pressable>
          </View>

          <View style={styles.heroIllustration}>
            <View style={styles.heroCircle}>
              <Text style={styles.heroEmoji}>🧺</Text>
            </View>
            <Text style={styles.heroLeaf}>🌿</Text>
            <Text style={styles.heroTomato}>🍅</Text>
            <Text style={styles.heroMango}>🥭</Text>
          </View>

          <View style={styles.heroDecoration} />
        </View>

        {/* BENEFITS */}
        <View style={styles.featuresContainer}>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureEmoji}>
                  {feature.emoji}
                </Text>
              </View>
              <Text style={styles.featureTitle}>
                {feature.title}
              </Text>
              <Text style={styles.featureSubtitle}>
                {feature.subtitle}
              </Text>
            </View>
          ))}
        </View>

        {/* CATEGORIES */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionEyebrow}>
              EXPLORE OUR COLLECTION
            </Text>
            <Text style={styles.sectionTitle}>
              Shop by Category
            </Text>
          </View>

          <Pressable
            onPress={() =>
              router.push("/(buyer)/marketplace")
            }
          >
            <Text style={styles.seeAll}>View All →</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((category) => {
            const active =
              selectedCategory === category.id;

            return (
              <Pressable
                key={category.id}
                onPress={() =>
                  setSelectedCategory(category.id)
                }
                style={[
                  styles.categoryCard,
                  active && styles.activeCategoryCard,
                ]}
              >
                <View
                  style={[
                    styles.categoryIcon,
                    active && styles.activeCategoryIcon,
                  ]}
                >
                  <Text style={styles.categoryEmoji}>
                    {category.emoji}
                  </Text>
                </View>

                <Text
                  style={[
                    styles.categoryName,
                    active && styles.activeCategoryName,
                  ]}
                >
                  {category.name}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* PRODUCTS */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionEyebrow}>
              HANDPICKED FOR YOU
            </Text>
            <Text style={styles.sectionTitle}>
              Fresh From Farms 🌱
            </Text>
          </View>

          <Pressable
            onPress={() =>
              router.push("/(buyer)/marketplace")
            }
          >
            <Text style={styles.seeAll}>See All →</Text>
          </Pressable>
        </View>

        {filteredProducts.length === 0 ? (
          <View style={styles.noProducts}>
            <Text style={styles.noProductsEmoji}>🔍</Text>
            <Text style={styles.noProductsTitle}>
              No products found
            </Text>
            <Text style={styles.noProductsSubtitle}>
              Try another search or category.
            </Text>
            <Pressable
              onPress={() => {
                setSearch("");
                setSelectedCategory("all");
              }}
            >
              <Text style={styles.resetText}>
                Clear Filters
              </Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.productGrid}>
            {filteredProducts.map((product) => (
              <View
                key={product.id}
                style={styles.productCard}
              >
                <View style={styles.productImageArea}>
                  <View style={styles.productTag}>
                    <Text style={styles.productTagText}>
                      {product.tag}
                    </Text>
                  </View>

                  <Text style={styles.productEmoji}>
                    {product.image}
                  </Text>

                  <Pressable
                    style={styles.favoriteButton}
                    onPress={() =>
                      Alert.alert(
                        "Coming Soon",
                        "Your wishlist is coming soon!"
                      )
                    }
                  >
                    <Text style={styles.favoriteIcon}>
                      ♡
                    </Text>
                  </Pressable>
                </View>

                <View style={styles.productInfo}>
                  <View style={styles.ratingRow}>
                    <Text style={styles.rating}>
                      ★ {product.rating}
                    </Text>
                    <Text style={styles.productLocation}>
                      📍 {product.location}
                    </Text>
                  </View>

                  <Text
                    style={styles.productName}
                    numberOfLines={1}
                  >
                    {product.name}
                  </Text>

                  <Text
                    style={styles.farmerName}
                    numberOfLines={1}
                  >
                    👨‍🌾 {product.farmer}
                  </Text>

                  <View style={styles.productBottom}>
                    <View>
                      <Text style={styles.productPrice}>
                        {product.price}
                      </Text>
                      <Text style={styles.productUnit}>
                        per {product.unit}
                      </Text>
                    </View>

                    <Pressable
                      style={styles.addButton}
                      onPress={() =>
                        handleAddToCart(product)
                      }
                    >
                      <Text style={styles.addButtonText}>
                        +
                      </Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* FARMER PROMOTION */}
        <View style={styles.farmerBanner}>
          <View style={styles.farmerBannerContent}>
            <Text style={styles.farmerBannerTag}>
              GROWING TOGETHER
            </Text>

            <Text style={styles.farmerBannerTitle}>
              Every Purchase{"\n"}Supports a Farmer.
            </Text>

            <Text style={styles.farmerBannerDescription}>
              Your choices make a difference. Help local
              farmers grow while enjoying healthier food.
            </Text>

            <Pressable
              style={styles.farmerBannerButton}
              onPress={() =>
                router.push("/(buyer)/marketplace")
              }
            >
              <Text style={styles.farmerBannerButtonText}>
                Discover More →
              </Text>
            </Pressable>
          </View>

          <View style={styles.farmerIllustration}>
            <Text style={styles.farmerEmoji}>👨‍🌾</Text>
            <Text style={styles.farmerPlant}>🌾</Text>
          </View>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerLogo}>
            🌿 KhetAura
          </Text>
          <Text style={styles.footerText}>
            Connecting farms, nourishing lives.
          </Text>
          <Text style={styles.footerCopyright}>
            MADE WITH ❤️ FOR OUR FARMERS
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 48,
    paddingBottom: 35,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 27,
  },

  brandSection: {
    flex: 1,
  },

  locationSection: {
    marginTop: 8,
  },

  locationLabel: {
    fontSize: 9,
    color: COLORS.secondaryText,
    fontWeight: "800",
    letterSpacing: 1.2,
  },

  locationButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: 7,
  },

  locationText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "800",
  },

  locationArrow: {
    color: COLORS.primary,
    fontSize: 17,
    fontWeight: "900",
  },

  headerCart: {
    width: 49,
    height: 49,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  headerCartIcon: {
    fontSize: 22,
  },

  cartCountBadge: {
    position: "absolute",
    top: -6,
    right: -6,
    backgroundColor: COLORS.danger,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  cartCountText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: "900",
  },

  greetingSection: {
    marginBottom: 19,
  },

  greeting: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "900",
    letterSpacing: -0.6,
  },

  greetingSubtitle: {
    color: COLORS.secondaryText,
    fontSize: 12,
    marginTop: 7,
  },

  searchContainer: {
    height: 55,
    backgroundColor: COLORS.white,
    borderRadius: 17,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 23,
  },

  searchIcon: {
    fontSize: 27,
    color: COLORS.secondary,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 12,
    color: COLORS.text,
  },

  clearSearch: {
    color: COLORS.secondary,
    fontSize: 16,
    padding: 5,
  },

  heroBanner: {
    backgroundColor: COLORS.primary,
    borderRadius: 25,
    padding: 20,
    minHeight: 250,
    flexDirection: "row",
    overflow: "hidden",
    position: "relative",
    marginBottom: 24,
  },

  heroContent: {
    flex: 1.25,
    zIndex: 2,
  },

  heroTag: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.17)",
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 8,
    marginBottom: 13,
  },

  heroTagText: {
    color: "#E7DDA8",
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
  },

  heroTitle: {
    color: COLORS.white,
    fontSize: 29,
    fontWeight: "900",
    lineHeight: 34,
    letterSpacing: -0.8,
  },

  heroDescription: {
    color: "#E3EBDD",
    fontSize: 10,
    lineHeight: 17,
    marginTop: 10,
  },

  heroButton: {
    backgroundColor: "#E7C76C",
    borderRadius: 11,
    paddingVertical: 12,
    paddingHorizontal: 12,
    alignSelf: "flex-start",
    marginTop: 16,
  },

  heroButtonText: {
    color: "#29482D",
    fontSize: 10,
    fontWeight: "900",
  },

  heroIllustration: {
    flex: 0.85,
    justifyContent: "center",
    alignItems: "center",
  },

  heroCircle: {
    width: 118,
    height: 118,
    borderRadius: 59,
    backgroundColor: "#E9D9A5",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 7,
    borderColor: "rgba(255,255,255,0.15)",
  },

  heroEmoji: {
    fontSize: 64,
  },

  heroLeaf: {
    position: "absolute",
    top: 14,
    right: 1,
    fontSize: 30,
  },

  heroTomato: {
    position: "absolute",
    bottom: 22,
    left: 0,
    fontSize: 29,
  },

  heroMango: {
    position: "absolute",
    bottom: 2,
    right: 0,
    fontSize: 27,
  },

  heroDecoration: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    right: -80,
    top: -85,
  },

  featuresContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 33,
  },

  featureItem: {
    alignItems: "center",
    flex: 1,
  },

  featureIcon: {
    height: 46,
    width: 46,
    borderRadius: 15,
    backgroundColor: "#E8F2E5",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },

  featureEmoji: {
    fontSize: 22,
  },

  featureTitle: {
    color: COLORS.text,
    fontSize: 10,
    fontWeight: "900",
  },

  featureSubtitle: {
    color: COLORS.secondaryText,
    fontSize: 8,
    marginTop: 4,
    textAlign: "center",
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 17,
  },

  sectionEyebrow: {
    color: COLORS.secondary,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.3,
    marginBottom: 6,
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  seeAll: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "900",
    marginBottom: 3,
  },

  categoryList: {
    gap: 12,
    paddingBottom: 5,
    marginBottom: 29,
  },

  categoryCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 13,
    paddingHorizontal: 14,
    minWidth: 76,
    alignItems: "center",
  },

  activeCategoryCard: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  categoryIcon: {
    width: 39,
    height: 39,
    backgroundColor: "#EDF4E9",
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },

  activeCategoryIcon: {
    backgroundColor: "rgba(255,255,255,0.18)",
  },

  categoryEmoji: {
    fontSize: 21,
  },

  categoryName: {
    color: COLORS.text,
    fontSize: 10,
    fontWeight: "800",
  },

  activeCategoryName: {
    color: COLORS.white,
  },

  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 15,
    marginBottom: 30,
  },

  productCard: {
    width: "48%",
    backgroundColor: COLORS.white,
    borderRadius: 19,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  productImageArea: {
    height: 137,
    backgroundColor: "#EDF4E9",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  productTag: {
    position: "absolute",
    top: 10,
    left: 9,
    backgroundColor: "#E4C879",
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 5,
    zIndex: 1,
  },

  productTagText: {
    color: "#4B4728",
    fontSize: 7,
    fontWeight: "900",
  },

  productEmoji: {
    fontSize: 65,
  },

  favoriteButton: {
    position: "absolute",
    top: 8,
    right: 9,
    width: 29,
    height: 29,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  favoriteIcon: {
    color: COLORS.danger,
    fontSize: 21,
  },

  productInfo: {
    padding: 11,
  },

  ratingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  rating: {
    color: "#C08A25",
    fontSize: 9,
    fontWeight: "900",
  },

  productLocation: {
    color: COLORS.secondaryText,
    fontSize: 8,
  },

  productName: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "900",
  },

  farmerName: {
    color: COLORS.secondaryText,
    fontSize: 9,
    marginTop: 6,
  },

  productBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 13,
  },

  productPrice: {
    color: COLORS.primary,
    fontSize: 17,
    fontWeight: "900",
  },

  productUnit: {
    color: COLORS.secondaryText,
    fontSize: 9,
    marginTop: 2,
  },

  addButton: {
    height: 34,
    width: 34,
    backgroundColor: COLORS.primary,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
  },

  addButtonText: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: "700",
    lineHeight: 28,
  },

  noProducts: {
    backgroundColor: COLORS.white,
    padding: 30,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 25,
  },

  noProductsEmoji: {
    fontSize: 40,
    marginBottom: 12,
  },

  noProductsTitle: {
    color: COLORS.text,
    fontWeight: "900",
    fontSize: 17,
  },

  noProductsSubtitle: {
    color: COLORS.secondaryText,
    fontSize: 12,
    marginTop: 7,
  },

  resetText: {
    color: COLORS.primary,
    fontWeight: "900",
    marginTop: 15,
  },

  farmerBanner: {
    backgroundColor: "#E9F0DB",
    borderRadius: 23,
    padding: 20,
    flexDirection: "row",
    overflow: "hidden",
    marginBottom: 30,
    minHeight: 205,
  },

  farmerBannerContent: {
    flex: 1.5,
    zIndex: 1,
  },

  farmerBannerTag: {
    color: COLORS.secondary,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
    marginBottom: 10,
  },

  farmerBannerTitle: {
    color: COLORS.primary,
    fontSize: 23,
    fontWeight: "900",
    lineHeight: 29,
  },

  farmerBannerDescription: {
    color: "#657563",
    fontSize: 10,
    lineHeight: 16,
    marginTop: 9,
  },

  farmerBannerButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    alignSelf: "flex-start",
    paddingHorizontal: 13,
    paddingVertical: 11,
    marginTop: 13,
  },

  farmerBannerButtonText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: "900",
  },

  farmerIllustration: {
    flex: 0.8,
    alignItems: "center",
    justifyContent: "center",
  },

  farmerEmoji: {
    fontSize: 66,
  },

  farmerPlant: {
    fontSize: 35,
    marginTop: -4,
  },

  footer: {
    alignItems: "center",
    paddingVertical: 15,
  },

  footerLogo: {
    color: COLORS.primary,
    fontSize: 19,
    fontWeight: "900",
  },

  footerText: {
    color: COLORS.secondaryText,
    fontSize: 11,
    marginTop: 6,
  },

  footerCopyright: {
    color: COLORS.secondary,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.5,
    marginTop: 15,
  },
});
