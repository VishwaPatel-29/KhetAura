
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ImageBackground,
  ScrollView,
} from "react-native";

import {
  ArrowLeft,
  ArrowUpRight,
  Sprout,
  ShoppingBasket,
  ShieldCheck,
} from "lucide-react-native";

import { router } from "expo-router";
import AppLogo from "../../components/common/AppLogo";

export default function RoleSelection() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <AppLogo size="small" />
      <View style={styles.page}>

        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={19} color="#14532D" />
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <Text style={styles.eyebrow}>
          YOUR JOURNEY STARTS HERE
        </Text>

        <Text style={styles.heading}>
          One platform.{"\n"}
          <Text style={styles.highlight}>Two possibilities.</Text>
        </Text>

        <Text style={styles.description}>
          Choose your role and discover a better way
          to connect through agriculture.
        </Text>

        {/* FARMER CARD */}
        <Pressable
          style={styles.card}
          onPress={() =>
            router.push({
              pathname: "/register",
              params: { role: "farmer" },
            })
          }
        >
          <ImageBackground
            source={{
              uri: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000",
            }}
            style={styles.cardImage}
            imageStyle={styles.imageRadius}
          >
            <View style={styles.imageOverlay} />

            <View style={styles.cardTop}>
              <View style={styles.iconCircle}>
                <Sprout size={25} color="#14532D" />
              </View>

              <View style={styles.numberBadge}>
                <Text style={styles.numberText}>01</Text>
              </View>
            </View>

            <View>
              <Text style={styles.roleTag}>FOR GROWERS</Text>
              <Text style={styles.cardTitle}>
                Grow More.{"\n"}Sell Smarter.
              </Text>
              <Text style={styles.cardDescription}>
                Take your harvest to a wider marketplace.
              </Text>
            </View>
          </ImageBackground>

          <View style={styles.cardFooter}>
            <View>
              <Text style={styles.footerTitle}>
                Join as a Farmer
              </Text>
              <Text style={styles.footerSubtitle}>
                Manage products, sales and orders
              </Text>
            </View>

            <View style={styles.arrowButton}>
              <ArrowUpRight size={21} color="#FFFFFF" />
            </View>
          </View>
        </Pressable>

        {/* BUYER CARD */}
        <Pressable
          style={styles.card}
          onPress={() =>
            router.push({
              pathname: "/register",
              params: { role: "buyer" },
            })
          }
        >
          <ImageBackground
            source={{
              uri: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000",
            }}
            style={styles.cardImage}
            imageStyle={styles.imageRadius}
          >
            <View style={styles.imageOverlay} />

            <View style={styles.cardTop}>
              <View style={styles.iconCircle}>
                <ShoppingBasket size={25} color="#14532D" />
              </View>

              <View style={styles.numberBadge}>
                <Text style={styles.numberText}>02</Text>
              </View>
            </View>

            <View>
              <Text style={styles.roleTag}>FOR BUYERS</Text>
              <Text style={styles.cardTitle}>
                Discover Fresh.{"\n"}Buy Better.
              </Text>
              <Text style={styles.cardDescription}>
                Explore fresh produce from local farms.
              </Text>
            </View>
          </ImageBackground>

          <View style={styles.cardFooter}>
            <View>
              <Text style={styles.footerTitle}>
                Join as a Buyer
              </Text>
              <Text style={styles.footerSubtitle}>
                Explore products and place orders
              </Text>
            </View>

            <View style={styles.arrowButton}>
              <ArrowUpRight size={21} color="#FFFFFF" />
            </View>
          </View>
        </Pressable>

        <View style={styles.trust}>
          <ShieldCheck size={17} color="#27834B" />
          <Text style={styles.trustText}>
            One connected agricultural community
          </Text>
        </View>

        <Text style={styles.loginText}>
          Already have an account?{" "}
          <Text
            style={styles.loginBold}
            onPress={() => router.push("/login")}
          >
            Sign in
          </Text>
        </Text>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F8F8F1",
  },
  content: {
    alignItems: "center",
    paddingBottom: 35,
  },
  page: {
    width: "100%",
    maxWidth: 650,
    paddingHorizontal: 22,
    paddingTop: 55,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 35,
  },
  backText: {
    color: "#14532D",
    fontSize: 14,
    fontWeight: "700",
  },
  eyebrow: {
    color: "#27834B",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
  },
  heading: {
    color: "#173B27",
    fontSize: 37,
    lineHeight: 45,
    fontWeight: "800",
    marginTop: 13,
    letterSpacing: -1,
  },
  highlight: {
    color: "#398C50",
  },
  description: {
    color: "#758176",
    fontSize: 14,
    lineHeight: 23,
    marginTop: 12,
    marginBottom: 27,
    maxWidth: 430,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 23,
    overflow: "hidden",
    marginBottom: 22,
    borderWidth: 1,
    borderColor: "#E9EDE4",
  },
  cardImage: {
    height: 225,
    padding: 19,
    justifyContent: "space-between",
    backgroundColor: "#315D3E",
  },
  imageRadius: {
    borderTopLeftRadius: 23,
    borderTopRightRadius: 23,
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(8, 39, 20, 0.45)",
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  iconCircle: {
    height: 48,
    width: 48,
    backgroundColor: "#F8F8F1",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  numberBadge: {
    backgroundColor: "rgba(255,255,255,0.20)",
    borderRadius: 30,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  numberText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
  },
  roleTag: {
    color: "#D9F99D",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 7,
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 27,
    lineHeight: 32,
    fontWeight: "800",
  },
  cardDescription: {
    color: "#FFFFFF",
    fontSize: 12,
    marginTop: 7,
  },
  cardFooter: {
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  footerTitle: {
    color: "#173B27",
    fontSize: 15,
    fontWeight: "800",
  },
  footerSubtitle: {
    color: "#879186",
    fontSize: 11,
    marginTop: 5,
  },
  arrowButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#14532D",
    justifyContent: "center",
    alignItems: "center",
  },
  trust: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },
  trustText: {
    color: "#718074",
    fontSize: 11,
  },
  loginText: {
    color: "#718074",
    fontSize: 12,
    textAlign: "center",
    marginTop: 20,
  },
  loginBold: {
    color: "#14532D",
    fontWeight: "800",
  },
});
