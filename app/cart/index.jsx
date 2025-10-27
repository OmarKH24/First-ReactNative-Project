import { View, Text } from "react-native";
import { commonStyles, COLORS } from "../../assets/commonStyles";
import { useDarkMode } from "../../context/ThemeContext";
export default function Cart() {
  const { isDark } = useDarkMode();
  return (
    <View
      style={[
        commonStyles.screenContainer,
        { backgroundColor: isDark ? COLORS.darkBackground : undefined },
      ]}
    >
      <Text style={{ color: isDark ? COLORS.darkText : COLORS.lightText }}>
        Cart
      </Text>
    </View>
  );
}
