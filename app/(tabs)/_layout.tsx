import { Tabs } from "expo-router";
import { Feather } from "@expo/vector-icons";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#000",
        tabBarInactiveTintColor: "#111",
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopColor: "#EEE",
          height: 70,
          paddingTop: 8,
          paddingBottom: 12,
        },
      }}
    >
      {/* HOME = index.tsx */}
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="home" size={32} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="leaderboard"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="bar-chart-2" size={32} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="statistics"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="trending-up" size={32} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="vouchers"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="target" size={32} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="settings" size={32} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}