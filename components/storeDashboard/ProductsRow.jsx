import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
import { COLORS } from "../../assets/commonStyles";
import { FontAwesome5 } from "@expo/vector-icons";
import { useDarkMode } from "../../context/ThemeContext";
import { useRouter } from "expo-router";

export default function ProductsRow({ title, products }) {
  if (!products || products.length === 0) return null;
  const { isDark } = useDarkMode();
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>{title}</Text>

      {/* Horizontal Scrollable Products */}
      <FlatList
        data={products}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.card,
              { backgroundColor: isDark ? COLORS.darkBackground : "#FFF" },
            ]}
            activeOpacity={0.8}
            onPress={() => router.push(`/home/product/${item.slug}`)}
          >
            <Image
              source={{ uri: item.images?.[0]?.url }}
              style={styles.image}
            />
            <Text numberOfLines={1} style={styles.name}>
              {item.name}
            </Text>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                {item.discountFlag ? (
                  <>
                    <Text style={styles.discountedPrice}>
                      ₪{item.finalPrice}
                    </Text>
                    <Text style={styles.price}> ₪{item.finalPrice}</Text>
                  </>
                ) : (
                  <Text style={styles.price}> ₪{item.finalPrice}</Text>
                )}
              </View>
              <FontAwesome5
                name="arrow-right"
                size={10}
                color={COLORS.primary}
              />
            </View>
            {item.discountFlag && (
              <View style={styles.discountBadge}>
                <Text style={styles.badgeText}>
                  {" "}
                  {Math.round(
                    ((item.originalPrice - item.finalPrice) /
                      item.originalPrice) *
                      100
                  )}
                  % OFF
                </Text>
              </View>
            )}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    width: "100%",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
    color: COLORS.lightText,
  },
  card: {
    position: "relative",
    borderRadius: 12,
    padding: 10,
    marginRight: 12,
    width: 140,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 100,
    borderRadius: 10,
    marginBottom: 15,
    borderColor: "#0000",
    borderWidth: 2,
    resizeMode: "cover",
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 25,
    textAlign: "center",
  },
  price: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.primary,
  },
  discountBadge: {
    position: "absolute",
    top: 2,
    left: 2,
    backgroundColor: "#dc3545",
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 5,
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  discountedPrice: {
    textDecorationLine: "line-through",
    color: "#6c757d",
    fontSize: 10,
  },
});
