import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useDarkMode } from "../context/ThemeContext";
import { FontAwesome5 } from "@expo/vector-icons";
import { commonStyles } from "../assets/commonStyles";

export default function BackBtn() {
  const router = useRouter();
  const { isDark } = useDarkMode();

  return (
    <TouchableOpacity
      onPress={() => router.back()}
      style={[
        styles.container,
        styles.button,
        commonStyles.flexCenter,
        { marginVertical: 25 },
      ]}
    >
      <FontAwesome5
        name="long-arrow-alt-right"
        size={20}
        color={isDark ? "#fff" : "#000"}
        style={styles.icon}
      />
      ;
      <Text style={[styles.text, isDark ? styles.darkText : styles.lightText]}>
        العودة للخلف
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 5,
    backgroundColor: "transparent",
    margin: 8,
  },
  lightContainer: {
    backgroundColor: "transparent",
    borderColor: "#333",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  darkContainer: {
    backgroundColor: "#222",
    borderWidth: 0,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "transparent",
  },

  text: {
    fontSize: 16,
  },
  icon: {
    marginRight: 6,
  },
});
