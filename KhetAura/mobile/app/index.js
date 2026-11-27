
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ImageBackground,
  ScrollView,
  StatusBar,
  useWindowDimensions,
} from "react-native";

import {
  Sprout,
  ArrowRight,
  Leaf,
  ShieldCheck,
  TrendingUp,
} from "lucide-react-native";

import { router } from "expo-router";
import AppLogo from "../components/common/AppLogo";

export default function WelcomeScreen() {
  const { width } = useWindowDimensions();
  const isWide = width > 700;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle="light-content" />

      <View style={[styles.page, isWide && styles.widePage]}>

        {/* HERO SECTION */}
        <ImageBackground
          source={{
            uri: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1400",
          }}
          style={[styles.hero, isWide && styles.wideHero]}
          imageStyle={styles.heroImage}
        >
          <View style={styles.overlay} />

          {/* NAVIGATION */}
          <View style={styles.navbar}>
            <View style={styles.brand}>
              <AppLogo size="large" />

              <View>
                <Text style={styles.brandName}>KhetAura</Text>
                <Text style={styles.brandTag}>
                  FARM. CONNECT. GROW.
                </Text>
              </View>
            </View>

            <View style={styles.trustBadge}>
              <ShieldCheck size={15} color="#D9F99D" />
              <Text style={styles.trustText}>
                FARM FIRST
              </Text>
            </View>
          </View>

          {/* HERO CONTENT */}
          <View style={styles.heroContent}>
            <View style={styles.eyebrow}>
              <Leaf size={14} color="#D9F99D" />
              <Text style={styles.eyebrowText}>
                A NEW ERA OF AGRICULTURE
              </Text>
            </View>

            <Text style={styles.heroTitle}>
              Rooted in{"\n"}
              Nature.{"\n"}
              <Text style={styles.heroHighlight}>
                Growing Together.
              </Text>
            </Text>

            <Text style={styles.heroDescription}>
              Discover fresh harvests, connect directly
              with farmers and build a better agricultural
              marketplace.
            </Text>

            <View style={styles.heroStats}>
              <View>
                <Text style={styles.statNumber}>01</Text>
                <Text style={styles.statLabel}>ONE PLATFORM</Text>
              </View>

              <View style={styles.statDivider} />

              <View>
                <Text style={styles.statNumber}>02</Text>
                <Text style={styles.statLabel}>CONNECTED SIDES</Text>
              </View>

              <View style={styles.statDivider} />

              <View>
                <Text style={styles.statNumber}>∞</Text>
                <Text style={styles.statLabel}>OPPORTUNITIES</Text>
              </View>
            </View>
          </View>

          <View style={styles.imageBottom}>
            <Text style={styles.imageBottomText}>
              THE FUTURE OF FARM-TO-MARKET
            </Text>
            <View style={styles.imageLine} />
          </View>
        </ImageBackground>

        {/* BOTTOM CONTENT */}
        <View style={styles.bottom}>
          <View style={styles.sectionLabel}>
            <TrendingUp size={16} color="#27834B" />
            <Text style={styles.sectionLabelText}>
              A SMARTER WAY TO TRADE
            </Text>
          </View>

          <Text style={styles.heading}>
            Good things grow{"\n"}
            when we connect.
          </Text>

          <Text style={styles.description}>
            Whether you grow the harvest or bring it home,
            KhetAura creates opportunities for everyone.
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.pressed,
            ]}
            onPress={() => router.push("/role-selection")}
          >
            <Text style={styles.primaryButtonText}>
              Discover KhetAura
            </Text>

            <View style={styles.arrowCircle}>
              <ArrowRight size={19} color="#14532D" />
            </View>
          </Pressable>

          <Pressable onPress={() => router.push("/login")}>
            <Text style={styles.loginText}>
              Already part of KhetAura?{" "}
              <Text style={styles.loginBold}>Sign in</Text>
            </Text>
          </Pressable>

          <Text style={styles.footer}>
            GROWN WITH PURPOSE. CONNECTED WITH TRUST.
          </Text>
        </View>

      </View>
    </ScrollView>
  );
}

// the file to push 

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F8F8F1",
  },
  scrollContent: {
    alignItems: "center",
  },
  page: {
    width: "100%",
    maxWidth: 1000,
    backgroundColor: "#F8F8F1",
  },
  widePage: {
    marginVertical: 25,
    borderRadius: 28,
    overflow: "hidden",
  },
  hero: {
    height: 590,
    paddingHorizontal: 27,
    paddingTop: 25,
    paddingBottom: 25,
    justifyContent: "space-between",
    backgroundColor: "#173B27",
  },
  wideHero: {
    height: 570,
    paddingHorizontal: 48,
  },
  heroImage: {
    resizeMode: "cover",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(5, 35, 20, 0.57)",
  },
  navbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  logo: {
    height: 47,
    width: 47,
    backgroundColor: "#F8F8F1",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  brandName: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "800",
  },
  brandTag: {
    color: "#D9F99D",
    fontSize: 8,
    letterSpacing: 1.7,
    marginTop: 3,
    fontWeight: "700",
  },
  trustBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  trustText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  heroContent: {
    marginBottom: 20,
  },
  eyebrow: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 8,
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 30,
    marginBottom: 22,
  },
  eyebrowText: {
    color: "#E5F8C9",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 43,
    lineHeight: 53,
    fontWeight: "800",
    letterSpacing: -1.3,
  },
  heroHighlight: {
    color: "#D9F99D",
  },
  heroDescription: {
    color: "#E7F1E8",
    fontSize: 14,
    lineHeight: 23,
    marginTop: 15,
    maxWidth: 400,
  },
  heroStats: {
    flexDirection: "row",
    alignItems: "center",
    gap: 19,
    marginTop: 28,
  },
  statNumber: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
  },
  statLabel: {
    color: "#D9F99D",
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1,
    marginTop: 5,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: "rgba(255,255,255,0.35)",
  },
  imageBottom: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  imageBottomText: {
    color: "#FFFFFF",
    fontSize: 8,
    letterSpacing: 1.7,
    fontWeight: "800",
  },
  imageLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.45)",
  },
  bottom: {
    paddingHorizontal: 28,
    paddingTop: 30,
    paddingBottom: 27,
  },
  sectionLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  sectionLabelText: {
    color: "#27834B",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.4,
  },
  heading: {
    fontSize: 29,
    lineHeight: 37,
    fontWeight: "800",
    color: "#173B27",
    marginTop: 13,
    letterSpacing: -0.6,
  },
  description: {
    color: "#758176",
    fontSize: 13,
    lineHeight: 22,
    marginTop: 10,
    marginBottom: 22,
  },
  primaryButton: {
    backgroundColor: "#14532D",
    borderRadius: 16,
    paddingLeft: 20,
    paddingRight: 9,
    paddingVertical: 9,
    minHeight: 58,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  pressed: {
    opacity: 0.8,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 9,
  },
  arrowCircle: {
    backgroundColor: "#D9F99D",
    width: 41,
    height: 41,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
  },
  loginText: {
    color: "#758176",
    fontSize: 12,
    textAlign: "center",
    marginTop: 18,
  },
  loginBold: {
    color: "#14532D",
    fontWeight: "800",
  },
  footer: {
    color: "#A0AA9F",
    textAlign: "center",
    fontSize: 8,
    letterSpacing: 1.5,
    fontWeight: "700",
    marginTop: 24,
  },
});
