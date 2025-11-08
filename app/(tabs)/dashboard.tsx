import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Settings } from "lucide-react-native";
import Colors, { Colors as ColorPalette } from "@/constants/colors";
import { useUserType } from "@/contexts/UserTypeContext";
import ShipperDashboard from "@/components/ShipperDashboard";
import CarrierDashboard from "@/components/CarrierDashboard";
import UserTypeSelection from "@/components/UserTypeSelection";

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const { userType, isLoading } = useUserType();
  const [showUserTypeSelection, setShowUserTypeSelection] = React.useState(false);

  if (isLoading) {
    return (
      <View style={[styles.loadingContainer, { paddingTop: insets.top }]}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (showUserTypeSelection) {
    return <UserTypeSelection onClose={() => setShowUserTypeSelection(false)} />;
  }

  const renderDashboard = () => {
    switch (userType) {
      case 'shipper':
        return <ShipperDashboard />;
      case 'carrier':
        return <CarrierDashboard />;
      default:
        return <UserTypeSelection />;
    }
  };

  return (
    <View style={styles.container}>
      {renderDashboard()}
      
      {/* Floating Settings Button */}
      <TouchableOpacity 
        style={styles.settingsButton}
        onPress={() => setShowUserTypeSelection(true)}
      >
        <Settings size={24} color={ColorPalette.white} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundSecondary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.light.backgroundSecondary,
  },
  loadingText: {
    fontSize: 18,
    color: Colors.light.text,
  },
  settingsButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: ColorPalette.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: ColorPalette.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});