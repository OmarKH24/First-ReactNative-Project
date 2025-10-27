import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Pressable,
  TouchableOpacity,
} from "react-native";
import api from "../../../services/api";
import { COLORS, commonStyles } from "../../../assets/commonStyles";
import { useDarkMode } from "../../../context/ThemeContext";
import BackBtn from "../../../components/BackBtn";

export default function ProductPage() {
  const { slug } = useLocalSearchParams();
  const { isDark } = useDarkMode();

  const [productDetails, setProductDetails] = useState(null);
  const [apiLoading, setApiLoading] = useState(false);

  async function fetchProduct() {
    setApiLoading(true);
    try {
      const res = await api.getProductBySlug(slug);
      setProductDetails(res.data);
    } catch (error) {
      console.error("Error fetching product details: ", error);
    } finally {
      setApiLoading(false);
    }
  }

  useEffect(() => {
    fetchProduct();
  }, []);

  if (apiLoading || !productDetails) {
    return (
      <View style={[commonStyles.fullScreen, commonStyles.flexCenter]}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  const {
    name,
    description,
    images,
    finalPrice,
    originalPrice,
    discountFlag,
    discountPct,
    offers,
    subcategory,
  } = productDetails;

  return (
    <ScrollView
      contentContainerStyle={[
        commonStyles.screenContainer,
        {
          backgroundColor: isDark
            ? COLORS.darkBackground
            : COLORS.lightBackground,
          paddingBottom: 40,
        },
      ]}
    >
      {/* Back Button */}
      <View style={{ width: "40%", marginBottom: 10 }}>
        <BackBtn />
      </View>

      {/* Product Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: images?.[0]?.url }} style={commonStyles.image} />
        {discountFlag && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>-{discountPct}%</Text>
          </View>
        )}
      </View>

      {/* Product Info */}
      <View style={styles.infoContainer}>
        <Text
          style={[
            styles.title,
            { color: isDark ? COLORS.darkText : COLORS.lightText },
          ]}
        >
          {name}
        </Text>
        <Text style={styles.category}>{subcategory?.name}</Text>

        {/* Description */}
        <Text
          style={[
            styles.description,
            { color: isDark ? COLORS.darkText : COLORS.muted },
          ]}
        >
          {description}
        </Text>

        {/* Price Section */}
        <View style={styles.priceContainer}>
          <Text style={styles.finalPrice}>{finalPrice}₪</Text>
          {discountFlag && (
            <Text style={styles.originalPrice}>{originalPrice}₪</Text>
          )}
        </View>

        {/* Offers */}
        {offers?.length > 0 && (
          <View style={styles.offersContainer}>
            <Text style={styles.offersTitle}>العروض المتاحة:</Text>
            {offers.map((offer) => {
              const isExpired = new Date(offer.endDate) > new Date();
              return isExpired ? (
                <View
                  key={offer._id}
                  style={[
                    styles.offerCard,
                    {
                      opacity: 0.5,
                      backgroundColor: "#f0f0f0",
                    },
                  ]}
                >
                  <Text style={styles.offerText}>
                    {offer.quantity} × {offer.offer_price}₪
                  </Text>
                  <Text style={styles.offerExpiry}>
                    ينتهي في
                    {new Date(offer.endDate).toLocaleDateString("ar-SA")}
                  </Text>
                </View>
              ) : (
                <TouchableOpacity
                  key={offer._id}
                  style={[styles.offerCard]}
                  activeOpacity={0.8}
                  onPress={() => console.log("Offer selected:", offer._id)}
                >
                  <Text style={styles.offerText}>
                    {offer.quantity} × {offer.offer_price}₪
                  </Text>
                  <Text style={styles.offerExpiry}>
                    ينتهي في
                    {new Date(offer.endDate).toLocaleDateString("ar-SA")}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    position: "relative",
    alignItems: "center",
    marginBottom: 16,
  },

  discountBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 12,
  },
  discountText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  infoContainer: {
    paddingHorizontal: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
  },
  category: {
    fontSize: 14,
    color: COLORS.muted,
    marginBottom: 25,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  finalPrice: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.primary,
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 14,
    textDecorationLine: "line-through",
    color: COLORS.muted,
  },
  description: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 20,
  },
  offersContainer: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 12,
  },
  offersTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
    color: "#fff",
  },
  offerCard: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
  },
  offerText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primary,
  },
  offerExpiry: {
    fontSize: 12,
    color: COLORS.muted,
  },
});
