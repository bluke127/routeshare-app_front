import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "홈",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="home"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="driver"
        options={{
          title: "운전자",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="car"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="passenger"
        options={{
          title: "승객",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="person"
              size={size}
              color={color}
            />
          ),
        }}
      />

    </Tabs>
  );
}