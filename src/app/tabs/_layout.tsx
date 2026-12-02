import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

const TabsLayout = () => {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: 'purple' }}>
      <Tabs.Screen
        name="home/index"
        options={{
          title: 'Home Scre en',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="home-outline"/>,
        }}
      />
      <Tabs.Screen
        name="favorites/index"
        options={{
          title: 'Favorites Screen',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="star-outline"/>,
        }}
      />
    </Tabs>
  )
}

export default TabsLayout;