import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Platform, Pressable } from "react-native";

const TabsLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#facc15",
        tabBarInactiveTintColor: "#94a3b8",
        //         tabBarActiveBackgroundColor: "#422006",
        headerShown: false,
        tabBarButton: ({ ref: _ref, ...props }) => (
          <Pressable
            {...props}
            android_ripple={{ color: "transparent", borderless: true }}
          />
        ),
        tabBarStyle: {
          backgroundColor: "#111827",
          // borderTopColor: "#1f2937",
          // borderTopWidth: 0,
          height: Platform.OS === "ios" ? 76 : 68,
          paddingTop: Platform.OS === "ios" ? 8 : 0,
          paddingBottom: Platform.OS === "ios" ? 14 : 8,
          ...Platform.select({
            ios: {
              // shadowColor: "#000",
              shadowOffset: { width: 0, height: -4 },
              shadowOpacity: 0.18,
              shadowRadius: 12,
            },
            android: {
              elevation: 12,
            },
          }),
        },
        tabBarItemStyle: {
          marginHorizontal: 6,
          borderRadius: 16,
          height: 52,
          paddingTop: 4,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          marginTop: -2,
        },
      }}>
      <Tabs.Screen
        name="(stack)"
        options={{
          title: "Stack",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              size={23}
              name={focused ? "layers" : "layers-outline"}
              color={typeof color === "string" ? color : "#94a3b8"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="home/index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              size={23}
              name={focused ? "home" : "home-outline"}
              color={typeof color === "string" ? color : "#94a3b8"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites/index"
        options={{
          title: "Favorites",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              size={23}
              name={focused ? "star" : "star-outline"}
              color={typeof color === "string" ? color : "#94a3b8"}
            />
          ),
        }}
      />
    </Tabs>
  )
}

export default TabsLayout;