
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Image,
  ImageBackground,
  StyleSheet,
  Alert,
  useWindowDimensions,
} from "react-native";

import {
  Search,
  MapPin,
  ShoppingCart,
  Bell,
  Wheat,
  Carrot,
  Apple,
  Sprout,
  ArrowRight,
  SlidersHorizontal,
  Heart,
  Plus,
  Home,
  Package,
  User,
  ChevronDown,
  Sparkles,
  Star,
  X,
} from "lucide-react-native";

import { router } from "expo-router";
import AppLogo from "../../components/common/AppLogo";
import BackButton from "../../components/common/BackButton";

const CATEGORIES = [
  { name: "All", icon: Sprout },
  { name: "Vegetables", icon: Carrot },
  { name: "Fruits", icon: Apple },
  { name: "Grains", icon: Wheat },
];

const PRODUCTS = [
  {
    id: "1",
    name: "Fresh Tomatoes",
    category: "Vegetables",
    price: 30,
    unit: "kg",
    farmer: "Green Valley Farm",
    location: "Ahmedabad",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=800",
    tag: "FRESH PICK",
    rating: "4.9",
  },
  {
    id: "2",
    name: "Organic Potatoes",
    category: "Vegetables",
    price: 25,
    unit: "kg",
    farmer: "Sunrise Agriculture",
    location: "Kalol",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800",
    tag: "POPULAR",
    rating: "4.8",
  },
  {
    id: "3",
    name: "Fresh Wheat",
    category: "Grains",
    price: 28,
    unit: "kg",
    farmer: "Shree Farm",
    location: "Gandhinagar",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800",
    tag: "NEW ARRIVAL",
    rating: "4.7",
  },
  {
    id: "4",
    name: "Green Capsicum",
    category: "Vegetables",
    price: 40,
    unit: "kg",
    farmer: "Nature Farms",
    location: "Kalol",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=800",
    tag: "FRESH PICK",
    rating: "4.9",
  },
  {
    id: "5",
    name: "Sweet Oranges",
    category: "Fruits",
    price: 55,
    unit: "kg",
    farmer: "Sunrise Agriculture",
    location: "Ahmedabad",
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=800",
    tag: "SEASONAL",
    rating: "4.8",
  },
  {
    id: "6",
    name: "Fresh Apples",
    category: "Fruits",
    price: 120,
    unit: "kg",
    farmer: "Green Valley Farm",
    location: "Gandhinagar",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=800",
    tag: "QUALITY PICK",
    rating: "4.9",
  },
];

export default function MarketplaceScreen() {
  const { width } = useWindowDimensions();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState({});

  const openProduct = (product) => {
  router.push({
    pathname: "/(buyer)/product-details",
    params: {
      product: JSON.stringify(product),
    },
  });
};

  const cartCount = Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0
  );

  const columns = width >= 850 ? 3 : width >= 560 ? 2 : 2;

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.farmer.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const addToCart = (product) => {
    setCart((current) => ({
      ...current,
      [product.id]: (current[product.id] || 0) + 1,
    }));

    Alert.alert("Added to cart", `${product.name} added successfully.`);
  };

  const renderProduct = (product) => {
    const favorite = favorites.includes(product.id);

    return (
      <View
        key={product.id}
        style={[
          styles.productCard,
          { width: `${100 / columns - 2}%` },
        ]}
      >
        
        <View style={styles.productImageContainer}>
          <Pressable
            onPress={() => openProduct(product)}
            style={{ width: "100%", height: "100%" }}
          >
          <Image
            source={{ uri: product.image }}
            style={styles.productImage}
            resizeMode="cover"
          />
        </Pressable>

          <View style={styles.productTag}>
            <Text style={styles.productTagText}>{product.tag}</Text>
          </View>

          <Pressable
            style={styles.favoriteButton}
            onPress={() => toggleFavorite(product.id)}
          >
            <Heart
              size={18}
              color={favorite ? "#E05252" : "#4C6252"}
              fill={favorite ? "#E05252" : "transparent"}
            />
          </Pressable>

          <View style={styles.ratingBadge}>
            <Star size={11} color="#D89A32" fill="#D89A32" />
            <Text style={styles.ratingText}>{product.rating}</Text>
          </View>
        </View>

        <View style={styles.productInfo}>
          <Pressable onPress={() => openProduct(product)}>
            <Text style={styles.productName} numberOfLines={1}>
              {product.name}
            </Text>
          </Pressable>

          <View style={styles.farmerRow}>
            <Sprout size={13} color="#398052" />
            <Text style={styles.farmerName} numberOfLines={1}>
              {product.farmer}
            </Text>
          </View>

          <View style={styles.productLocation}>
            <MapPin size={11} color="#98A49A" />
            <Text style={styles.productLocationText}>
              {product.location}
            </Text>
          </View>

          <View style={styles.productDivider} />

          <View style={styles.priceRow}>
            <View>
              <Text style={styles.price}>
                ₹{product.price}
                <Text style={styles.unit}> / {product.unit}</Text>
              </Text>
              <Text style={styles.priceCaption}>Price per kg</Text>
            </View>

            <Pressable
              style={styles.addButton}
              onPress={() => addToCart(product)}
            >
              <Plus size={20} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.page}>

          {/* BACK BUTTON */}
          <BackButton fallback="/" />

          {/* HEADER */}
          <View style={styles.header}>
            <View style={styles.brandSection}>
              <AppLogo size="header" />

              <Pressable
                style={styles.locationRow}
                onPress={() =>
                  Alert.alert("Delivery location", "Location selection will be added soon.")
                }
              >
                <MapPin size={14} color="#237A43" />
                <Text style={styles.locationLabel}>Delivering to</Text>
                <Text style={styles.location}>Ahmedabad</Text>
                <ChevronDown size={13} color="#237A43" />
              </Pressable>
            </View>

            <View style={styles.headerActions}>
              <Pressable
                style={styles.iconButton}
                onPress={() =>
                  Alert.alert("Notifications", "You're all caught up!")
                }
              >
                <Bell size={20} color="#244B33" />
                <View style={styles.notificationDot} />
              </Pressable>

              <Pressable
                style={styles.cartButton}
                onPress={() =>
                  Alert.alert("Shopping Cart", `${cartCount} products added.`)
                }
              >
                <ShoppingCart size={21} color="#FFFFFF" />

                {cartCount > 0 && (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>
                      {cartCount}
                    </Text>
                  </View>
                )}
              </Pressable>
            </View>
          </View>

          {/* HERO */}
          <ImageBackground
            source={{
              uri: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1500",
            }}
            style={styles.hero}
            imageStyle={styles.heroImage}
          >
            <View style={styles.heroOverlay} />

            <View style={styles.heroContent}>
              <View style={styles.heroBadge}>
                <Sparkles size={14} color="#E4F3D8" />
                <Text style={styles.heroBadgeText}>
                  THE FRESHNESS YOU DESERVE
                </Text>
              </View>

              <Text style={styles.heroTitle}>
                From our farms,{"\n"}
                to your family.
              </Text>

              <Text style={styles.heroSubtitle}>
                Discover naturally fresh produce and
                connect directly with local farmers.
              </Text>

              <Pressable
                style={styles.heroButton}
                onPress={() => {
                  setSearch("");
                  setSelectedCategory("All");
                }}
              >
                <Text style={styles.heroButtonText}>
                  Explore fresh produce
                </Text>
                <ArrowRight size={17} color="#205B36" />
              </Pressable>
            </View>

            <View style={styles.heroDecoration}>
              <Text style={styles.heroDecorationEmoji}>🌿</Text>
            </View>
          </ImageBackground>

          {/* SEARCH */}
          <View style={styles.searchSection}>
            <View style={styles.searchBox}>
              <Search size={20} color="#829087" />

              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Search fruits, vegetables, grains..."
                placeholderTextColor="#9BA79E"
                style={styles.searchInput}
              />

              {search.length > 0 && (
                <Pressable onPress={() => setSearch("")}>
                  <X size={17} color="#829087" />
                </Pressable>
              )}
            </View>

            <Pressable
              style={styles.filterButton}
              onPress={() =>
                Alert.alert("Filters", "Advanced filters coming soon.")
              }
            >
              <SlidersHorizontal size={20} color="#FFFFFF" />
            </Pressable>
          </View>

          {/* CATEGORIES */}
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>Shop by category</Text>
              <Text style={styles.sectionSubtitle}>
                Everything fresh, all in one place
              </Text>
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          >
            {CATEGORIES.map((category) => {
              const Icon = category.icon;
              const active = selectedCategory === category.name;

              return (
                <Pressable
                  key={category.name}
                  onPress={() => setSelectedCategory(category.name)}
                  style={[
                    styles.categoryItem,
                    active && styles.categoryActive,
                  ]}
                >
                  <View
                    style={[
                      styles.categoryIcon,
                      active && styles.categoryIconActive,
                    ]}
                  >
                    <Icon
                      size={22}
                      color={active ? "#FFFFFF" : "#34764A"}
                    />
                  </View>

                  <Text
                    style={[
                      styles.categoryText,
                      active && styles.categoryTextActive,
                    ]}
                  >
                    {category.name}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* PRODUCTS */}
          <View style={styles.productHeading}>
            <View>
              <View style={styles.trendingRow}>
                <Sparkles size={14} color="#D89B32" />
                <Text style={styles.trendingText}>
                  CAREFULLY SELECTED
                </Text>
              </View>

              <Text style={styles.sectionTitle}>Fresh picks for you</Text>
              <Text style={styles.sectionSubtitle}>
                Straight from the farmers
              </Text>
            </View>

            <Pressable
              style={styles.viewAllButton}
              onPress={() => {
                setSelectedCategory("All");
                setSearch("");
              }}
            >
              <Text style={styles.viewAll}>View all</Text>
              <ArrowRight size={14} color="#237A43" />
            </Pressable>
          </View>

          <View style={styles.productGrid}>
            {filteredProducts.map(renderProduct)}
          </View>

          {filteredProducts.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>🥬</Text>
              <Text style={styles.emptyTitle}>No products found</Text>
              <Text style={styles.emptyText}>
                Try another search or category.
              </Text>

              <Pressable
                onPress={() => {
                  setSearch("");
                  setSelectedCategory("All");
                }}
                style={styles.resetButton}
              >
                <Text style={styles.resetButtonText}>Clear filters</Text>
              </Pressable>
            </View>
          )}

          {/* TRUST SECTION */}
          <View style={styles.trustBanner}>
            <View style={styles.trustIcon}>
              <Sprout size={27} color="#D7F0C9" />
            </View>

            <View style={styles.trustContent}>
              <Text style={styles.trustTitle}>
                Every purchase has a purpose.
              </Text>
              <Text style={styles.trustSubtitle}>
                Support local farmers. Choose fresher food.
                Grow together.
              </Text>
            </View>

            <ArrowRight size={19} color="#D7F0C9" />
          </View>

          <Text style={styles.footer}>
            KHETAURA · GROWN WITH CARE, DELIVERED WITH TRUST
          </Text>
        </View>
      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.bottomNavigation}>
        <Pressable style={styles.navItem}>
          <Home size={21} color="#237A43" />
          <Text style={styles.navActiveText}>Home</Text>
          <View style={styles.activeDot} />
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() =>
            Alert.alert("Explore", "Choose a product category above.")
          }
        >
          <Wheat size={21} color="#849187" />
          <Text style={styles.navText}>Explore</Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() =>
            Alert.alert("Cart", `${cartCount} products in your cart.`)
          }
        >
          <ShoppingCart size={21} color="#849187" />
          <Text style={styles.navText}>Cart</Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() =>
            Alert.alert("Orders", "Your orders will appear here.")
          }
        >
          <Package size={21} color="#849187" />
          <Text style={styles.navText}>Orders</Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() =>
            Alert.alert("Profile", "Your profile will appear here.")
          }
        >
          <User size={21} color="#849187" />
          <Text style={styles.navText}>Profile</Text>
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
    paddingBottom: 20,
  },
  page: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingHorizontal: 22,
    paddingTop: 20,
  },

  // HEADER
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: 75,
    marginBottom: 22,
  },
  brandSection: {
    flex: 1,
    alignItems: "flex-start",
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 3,
  },
  locationLabel: {
    color: "#89968B",
    fontSize: 10,
  },
  location: {
    color: "#315B3E",
    fontSize: 11,
    fontWeight: "800",
  },
  headerActions: {
    flexDirection: "row",
    gap: 11,
  },
  iconButton: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E8EDE5",
  },
  notificationDot: {
    position: "absolute",
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#E6A83B",
    top: 9,
    right: 10,
  },
  cartButton: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: "#176638",
    alignItems: "center",
    justifyContent: "center",
  },
  cartBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#F2B84B",
    width: 19,
    height: 19,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  cartBadgeText: {
    color: "#21452D",
    fontSize: 10,
    fontWeight: "900",
  },

  // HERO
  hero: {
    minHeight: 290,
    borderRadius: 25,
    overflow: "hidden",
    justifyContent: "center",
    backgroundColor: "#174F31",
    marginBottom: 25,
  },
  heroImage: {
    borderRadius: 25,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(9, 43, 25, 0.76)",
  },
  heroContent: {
    padding: 25,
    maxWidth: 420,
    zIndex: 2,
  },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 7,
    backgroundColor: "#FFFFFF25",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 30,
  },
  heroBadgeText: {
    color: "#E5F3DF",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 31,
    fontWeight: "900",
    lineHeight: 39,
    marginTop: 19,
  },
  heroSubtitle: {
    color: "#E0EBDD",
    fontSize: 12,
    lineHeight: 20,
    maxWidth: 290,
    marginTop: 10,
  },
  heroButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 11,
    backgroundColor: "#E7F2D9",
    paddingHorizontal: 17,
    paddingVertical: 13,
    borderRadius: 12,
    marginTop: 21,
  },
  heroButtonText: {
    color: "#205B36",
    fontSize: 11,
    fontWeight: "900",
  },
  heroDecoration: {
    position: "absolute",
    right: 17,
    bottom: 17,
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: "#FFFFFF1C",
    alignItems: "center",
    justifyContent: "center",
  },
  heroDecorationEmoji: {
    fontSize: 42,
  },

  // SEARCH
  searchSection: {
    flexDirection: "row",
    gap: 11,
    marginBottom: 30,
  },
  searchBox: {
    flex: 1,
    height: 55,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E7ECE4",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    gap: 11,
  },
  searchInput: {
    flex: 1,
    color: "#244B33",
    fontSize: 12,
    outlineStyle: "none",
  },
  filterButton: {
    width: 55,
    height: 55,
    borderRadius: 16,
    backgroundColor: "#237A43",
    alignItems: "center",
    justifyContent: "center",
  },

  // SECTIONS
  sectionHeading: {
    marginBottom: 17,
  },
  sectionTitle: {
    color: "#1B402A",
    fontSize: 21,
    fontWeight: "900",
    letterSpacing: -0.5,
  },
  sectionSubtitle: {
    color: "#89968B",
    fontSize: 11,
    marginTop: 6,
  },

  // CATEGORIES
  categoryList: {
    gap: 13,
    paddingBottom: 31,
  },
  categoryItem: {
    minWidth: 100,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E7ECE4",
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: "center",
    gap: 10,
  },
  categoryActive: {
    backgroundColor: "#E7F2E4",
    borderColor: "#9FC8A3",
  },
  categoryIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: "#EDF5E9",
    alignItems: "center",
    justifyContent: "center",
  },
  categoryIconActive: {
    backgroundColor: "#237A43",
  },
  categoryText: {
    color: "#657469",
    fontSize: 10,
    fontWeight: "700",
  },
  categoryTextActive: {
    color: "#1C6236",
  },

  // PRODUCTS
  productHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  trendingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 7,
  },
  trendingText: {
    color: "#B48535",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.1,
  },
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  viewAll: {
    color: "#237A43",
    fontSize: 11,
    fontWeight: "800",
  },
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 15,
  },
  productCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E9EDE6",
  },
  productImageContainer: {
    height: 155,
    backgroundColor: "#E9EFE5",
    position: "relative",
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  productTag: {
    position: "absolute",
    top: 11,
    left: 10,
    backgroundColor: "#FFFFFFEB",
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },
  productTagText: {
    color: "#42664B",
    fontSize: 8,
    fontWeight: "900",
  },
  favoriteButton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#FFFFFFEF",
    width: 35,
    height: 35,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  ratingBadge: {
    position: "absolute",
    bottom: 10,
    left: 10,
    backgroundColor: "#FFFFFFEE",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },
  ratingText: {
    color: "#36523B",
    fontSize: 9,
    fontWeight: "900",
  },
  productInfo: {
    padding: 13,
  },
  productName: {
    color: "#21452E",
    fontSize: 14,
    fontWeight: "900",
  },
  farmerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 10,
  },
  farmerName: {
    color: "#738177",
    fontSize: 9,
    flex: 1,
  },
  productLocation: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 7,
  },
  productLocationText: {
    color: "#98A49A",
    fontSize: 9,
  },
  productDivider: {
    height: 1,
    backgroundColor: "#EEF1EB",
    marginTop: 13,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 11,
  },
  price: {
    color: "#1C6036",
    fontSize: 18,
    fontWeight: "900",
  },
  unit: {
    color: "#89968B",
    fontSize: 10,
    fontWeight: "600",
  },
  priceCaption: {
    color: "#A0AAA1",
    fontSize: 8,
    marginTop: 3,
  },
  addButton: {
    width: 37,
    height: 37,
    borderRadius: 12,
    backgroundColor: "#237A43",
    alignItems: "center",
    justifyContent: "center",
  },

  // EMPTY STATE
  emptyState: {
    padding: 35,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
  },
  emptyEmoji: {
    fontSize: 40,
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
  },
  resetButton: {
    backgroundColor: "#E7F2E4",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 15,
  },
  resetButtonText: {
    color: "#237A43",
    fontSize: 11,
    fontWeight: "800",
  },

  // TRUST BANNER
  trustBanner: {
    backgroundColor: "#245B38",
    borderRadius: 20,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    marginTop: 30,
  },
  trustIcon: {
    width: 47,
    height: 47,
    backgroundColor: "#FFFFFF20",
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  trustContent: {
    flex: 1,
  },
  trustTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },
  trustSubtitle: {
    color: "#D3E4D5",
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
  },
  footer: {
    textAlign: "center",
    color: "#9AA69B",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginTop: 22,
    marginBottom: 13,
  },

  // BOTTOM NAVIGATION
  bottomNavigation: {
    minHeight: 72,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E8EDE5",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingBottom: 5,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    position: "relative",
  },
  navActiveText: {
    color: "#237A43",
    fontSize: 9,
    fontWeight: "900",
  },
  navText: {
    color: "#849187",
    fontSize: 9,
    fontWeight: "600",
  },
  activeDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#237A43",
    position: "absolute",
    bottom: -9,
  },
});
