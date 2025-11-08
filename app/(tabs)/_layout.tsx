import { Tabs } from "expo-router";
import { MapPin, Truck, Package, BarChart3 } from "lucide-react-native";
import React from "react";

import Colors from "@/constants/colors";
import { useUserType } from "@/contexts/UserTypeContext";

export default function TabLayout() {
  const { userType } = useUserType();
  
  const getTabTitle = (tab: string) => {
    if (userType === 'carrier') {
      switch (tab) {
        case 'carriers':
          return 'Fleet';
        case 'shipments':
          return 'Loads';
        default:
          return tab.charAt(0).toUpperCase() + tab.slice(1);
      }
    }
    return tab.charAt(0).toUpperCase() + tab.slice(1);
  };

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.light.tint,
        tabBarInactiveTintColor: Colors.light.tabIconDefault,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.light.background,
          borderTopColor: Colors.light.border,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
          marginTop: 4,
        },
        tabBarIconStyle: {
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 2,
        },
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: getTabTitle('dashboard'),
          tabBarIcon: ({ color, size }) => (
            <MapPin 
              color={color} 
              size={size} 
              style={{ alignSelf: 'center' }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="carriers"
        options={{
          title: getTabTitle('carriers'),
          tabBarIcon: ({ color, size }) => <Truck color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="shipments"
        options={{
          title: getTabTitle('shipments'),
          tabBarIcon: ({ color, size }) => <Package color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          title: getTabTitle('analytics'),
          tabBarIcon: ({ color, size }) => <BarChart3 color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}