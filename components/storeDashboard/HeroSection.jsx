import { StyleSheet, Text, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { COLORS } from "../../assets/commonStyles";

export default function HeroSection({ isDark }) {
  return (
    <View
      style={{
        marginVertical: 25,
        justifyContent: "space-between",
        flexDirection: "row",
        flexWrap: "wrap",
      }}
    >
      {/**  */}
      <View
        style={[
          styles.boxContanier,
          {
            backgroundColor: isDark && COLORS.darkBackground,
          },
        ]}
      >
        <View style={styles.iconWrapper} accessibilityElementsHidden={true}>
          <FontAwesome5 name="warehouse" size={28} color="#fff" />
        </View>
        <Text style={[styles.title, { color: isDark && COLORS.darkText }]}>
          Everything you need in one place
        </Text>
        <Text
          style={[
            styles.subtitle,
            { color: isDark ? COLORS.darkText : COLORS.muted },
          ]}
        >
          A wide variety of products under one roof
        </Text>
      </View>
      {/**  */}
      <View
        style={[
          styles.boxContanier,
          {
            backgroundColor: isDark && COLORS.darkBackground,
          },
        ]}
      >
        <View style={styles.iconWrapper} accessibilityElementsHidden={true}>
          <FontAwesome5 name="globe" size={28} color="#fff" />
        </View>
        <Text style={[styles.title, { color: isDark && COLORS.darkText }]}>
          Worldwide reach
        </Text>
        <Text
          style={[
            styles.subtitle,
            { color: isDark ? COLORS.darkText : COLORS.muted },
          ]}
        >
          Serving customers across the globe
        </Text>
      </View>
      {/**  */}
      <View
        style={[
          styles.boxContanier,
          {
            backgroundColor: isDark && COLORS.darkBackground,
          },
        ]}
      >
        <View style={styles.iconWrapper} accessibilityElementsHidden={true}>
          <FontAwesome5 name="shipping-fast" size={28} color="#fff" />
        </View>
        <Text style={[styles.title, { color: isDark && COLORS.darkText }]}>
          Fast and reliable delivery
        </Text>
        <Text
          style={[
            styles.subtitle,
            { color: isDark ? COLORS.darkText : COLORS.muted },
          ]}
        >
          Get your orders delivered on time, every time
        </Text>
      </View>
      {/**  */}
      <View
        style={[
          styles.boxContanier,
          {
            backgroundColor: isDark && COLORS.darkBackground,
          },
        ]}
      >
        <View style={styles.iconWrapper} accessibilityElementsHidden={true}>
          <FontAwesome5 name="hand-holding-usd" size={28} color="#fff" />
        </View>
        <Text style={[styles.title, { color: isDark && COLORS.darkText }]}>
          Best value for your money
        </Text>
        <Text
          style={[
            styles.subtitle,
            { color: isDark ? COLORS.darkText : COLORS.muted },
          ]}
        >
          Competitive prices with no hidden costs
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  boxContanier: {
    alignItems: "center",
    marginBottom: 16,
    width: "40%",
  },
  iconWrapper: {
    backgroundColor: COLORS.primary,
    padding: 12,
    borderRadius: 50,
    marginBottom: 8,
    justifyContent: "center",
    alignItems: "center",
    width: 64,
    height: 64,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.muted,
    textAlign: "center",
  },
});
