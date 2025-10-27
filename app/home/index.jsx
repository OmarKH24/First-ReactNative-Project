import { View, ScrollView, StyleSheet, Text } from "react-native";
import { COLORS, commonStyles } from "../../assets/commonStyles";
import { useDarkMode } from "../../context/ThemeContext";
import HeroSection from "../../components/storeDashboard/HeroSection";
import { useState, useEffect } from "react";
import ProductsRow from "../../components/storeDashboard/ProductsRow";
import api from "../../services/api";

export default function Home() {
  const [discountProducts, setDiscountProducts] = useState([]);
  const [latestProducts, setLatestProducts] = useState([]);
  const [discountLoading, setDiscountLoading] = useState(false);
  const [latestLoading, setLatestLoading] = useState(false);

  // Get Products
  async function fetchProducts() {
    setDiscountLoading(true);
    setLatestLoading(true);

    try {
      const [discountRes, latestRes] = await Promise.all([
        api.getDiscounts(),
        api.getLatest(),
      ]);

      setDiscountProducts(discountRes?.data || []);
      setLatestProducts(latestRes?.data || []);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setDiscountLoading(false);
      setLatestLoading(false);
    }
  }
  //
  useEffect(() => {
    fetchProducts();
  }, []);
  //
  const { isDark } = useDarkMode();
  return (
    <ScrollView
      contentContainerStyle={[
        commonStyles.screenContainer,
        {
          backgroundColor: isDark ? COLORS.darkBackground : undefined,
          alignItems: "center",
        },
      ]}
    >
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeTitle}>مرحباً بكم في متجر الرف الذهبي!</Text>
        <Text style={styles.welcomeSubtitle}>أفضل المنتجات بأفضل الأسعار</Text>
      </View>
      <View style={commonStyles.divider} />
      <HeroSection isDark={isDark} />
      <View style={commonStyles.divider} />
      <ProductsRow title={"خصومات!"} products={discountProducts} />
      <View style={commonStyles.divider} />
      <ProductsRow title={"آخر ما وصلنا!"} products={latestProducts} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  welcomeContainer: {
    marginVertical: 20,
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: "700",
    minHeight: 40,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: "#6c757d",
    marginTop: 6,
  },
});
