import { View, Text } from "react-native";
import React from "react";

export default function Login() {
  return (
    <View
      style={[
        commonStyles.screenContainer,
        { backgroundColor: isDark ? COLORS.darkBackground : undefined },
      ]}
    >
      <Text>Login</Text>
    </View>
  );
}
