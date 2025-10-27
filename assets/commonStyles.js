import { StyleSheet, Platform } from "react-native";

export const COLORS = {
  lightBackground: "#fff",
  darkBackground: "#202d36",
  sectionDarkBackground: "#2b3743",
  lightText: "#000",
  darkText: "#fff",
  primary: "#d4af37",
  secondary: "#bfa033",
  muted: "#6c757d",
};

export const commonStyles = StyleSheet.create({
  // Main Contanier
  container: { flex: 1 },

  // Screen Container
  screenContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  // Centrlize element
  flexCenter: { justifyContent: "center", alignItems: "center" },
  // Element fit all avaliable space
  fullScreen: { flex: 1 },
  // <hr />
  divider: {
    borderBottomColor: "#ccc",
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginVertical: 12,
    width: "100%",
  },
  // Image
  image: {
    width: "100%",
    resizeMode: "contain",
    height: 200,
  },
});
