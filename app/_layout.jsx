import { Tabs } from "expo-router";
import { useState, useEffect } from "react";
import { COLORS, commonStyles } from "../assets/commonStyles";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { ThemeProvider } from "../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { I18nManager } from "react-native";

export default function RootLayout() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!I18nManager.isRTL) {
      I18nManager.allowRTL(true);
      I18nManager.forceRTL(true);
    }
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={commonStyles.container}
        edges={["top", "left", "right"]}
      >
        <ThemeProvider>
          <Tabs
            screenOptions={{
              headerShown: false,
              tabBarActiveTintColor: "#FFFF",
              tabBarInactiveTintColor: "black",
              tabBarStyle: {
                backgroundColor: COLORS.primary,
                height: 100,
                paddingTop: 10,
                paddingBottom: 10,
                borderTopWidth: 0,
              },
              tabBarLabelStyle: {
                fontSize: 14,
                fontWeight: "bold",
              },
              tabBarShowLabel: true,
            }}
          >
            <Tabs.Screen
              name="home"
              options={{
                title: "Home",
                tabBarIcon: ({ color, size }) => (
                  <Ionicons name="home-outline" size={size} color={color} />
                ),
              }}
            />
            <Tabs.Screen
              name="cart"
              options={{
                title: "Cart",
                tabBarIcon: ({ color, size }) => (
                  <Ionicons name="cart" size={size} color={color} />
                ),
                tabBarBadge: 0,
              }}
            />
            {!user && (
              <Tabs.Screen
                name="auth"
                options={{
                  title: "Login",
                  tabBarIcon: ({ color, size }) => (
                    <Ionicons name="person" size={size} color={color} />
                  ),
                }}
              />
            )}
          </Tabs>
        </ThemeProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
