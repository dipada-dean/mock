import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Truck, Package, ArrowRight, Users, Target, X } from "lucide-react-native";
import Colors, { Colors as ColorPalette } from "@/constants/colors";
import { useUserType, UserType } from "@/contexts/UserTypeContext";

interface UserTypeSelectionProps {
  onClose?: () => void;
}

export default function UserTypeSelection({ onClose }: UserTypeSelectionProps) {
  const insets = useSafeAreaInsets();
  const { userType, switchUserType } = useUserType();

  const handleUserTypeSelect = (type: UserType) => {
    switchUserType(type);
    if (onClose) {
      onClose();
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Choose Your Role</Text>
          <Text style={styles.subtitle}>Select how you want to use DIPIDA</Text>
        </View>
        {onClose && (
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <X size={24} color={Colors.light.text} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.content}>
        <TouchableOpacity
          style={[
            styles.roleCard,
            userType === 'shipper' && styles.selectedCard
          ]}
          onPress={() => handleUserTypeSelect('shipper')}
        >
          <View style={styles.roleIcon}>
            <Package size={32} color={ColorPalette.primary} />
          </View>
          
          <View style={styles.roleContent}>
            <Text style={styles.roleTitle}>Shipper</Text>
            <Text style={styles.roleDescription}>
              Post freight, find reliable carriers, and track shipments with transparent pricing
            </Text>
            
            <View style={styles.featuresList}>
              <View style={styles.featureItem}>
                <Target size={14} color={ColorPalette.success} />
                <Text style={styles.featureText}>Post and manage freight</Text>
              </View>
              <View style={styles.featureItem}>
                <Users size={14} color={ColorPalette.success} />
                <Text style={styles.featureText}>Access vetted carrier network</Text>
              </View>
              <View style={styles.featureItem}>
                <Package size={14} color={ColorPalette.success} />
                <Text style={styles.featureText}>Real-time shipment tracking</Text>
              </View>
            </View>
          </View>
          
          {userType === 'shipper' && (
            <View style={styles.selectedIndicator}>
              <ArrowRight size={20} color={ColorPalette.white} />
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.roleCard,
            userType === 'carrier' && styles.selectedCard
          ]}
          onPress={() => handleUserTypeSelect('carrier')}
        >
          <View style={styles.roleIcon}>
            <Truck size={32} color={ColorPalette.secondary} />
          </View>
          
          <View style={styles.roleContent}>
            <Text style={styles.roleTitle}>Carrier</Text>
            <Text style={styles.roleDescription}>
              Find high-value loads, optimize routes, and keep drivers home more often
            </Text>
            
            <View style={styles.featuresList}>
              <View style={styles.featureItem}>
                <Package size={14} color={ColorPalette.success} />
                <Text style={styles.featureText}>Browse available loads</Text>
              </View>
              <View style={styles.featureItem}>
                <Users size={14} color={ColorPalette.success} />
                <Text style={styles.featureText}>Driver home time optimization</Text>
              </View>
              <View style={styles.featureItem}>
                <Target size={14} color={ColorPalette.success} />
                <Text style={styles.featureText}>Interchange partnerships</Text>
              </View>
            </View>
          </View>
          
          {userType === 'carrier' && (
            <View style={styles.selectedIndicator}>
              <ArrowRight size={20} color={ColorPalette.white} />
            </View>
          )}
        </TouchableOpacity>

        <View style={styles.benefitsSection}>
          <Text style={styles.benefitsTitle}>DIPIDA Benefits</Text>
          <View style={styles.benefitsList}>
            <View style={styles.benefitItem}>
              <Text style={styles.benefitText}>• Transparent pricing with no hidden fees</Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.benefitText}>• Real-time GPS tracking for all carriers</Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.benefitText}>• Driver-centric model improving retention</Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.benefitText}>• Multi-carrier interchange agreements</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundSecondary,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 24,
    backgroundColor: Colors.light.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  headerContent: {
    flex: 1,
    alignItems: "center",
  },
  closeButton: {
    padding: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.light.text,
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    textAlign: "center",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  roleCard: {
    backgroundColor: Colors.light.background,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: ColorPalette.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 2,
    borderColor: "transparent",
    position: "relative",
  },
  selectedCard: {
    borderColor: ColorPalette.primary,
    backgroundColor: ColorPalette.primary + "05",
  },
  roleIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.light.backgroundTertiary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  roleContent: {
    flex: 1,
  },
  roleTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.light.text,
    marginBottom: 8,
  },
  roleDescription: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    lineHeight: 22,
    marginBottom: 16,
  },
  featuresList: {
    gap: 8,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  featureText: {
    fontSize: 14,
    color: Colors.light.text,
    marginLeft: 8,
    flex: 1,
  },
  selectedIndicator: {
    position: "absolute",
    top: 20,
    right: 20,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: ColorPalette.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  benefitsSection: {
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 20,
    marginTop: 8,
  },
  benefitsTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 12,
    textAlign: "center",
  },
  benefitsList: {
    gap: 8,
  },
  benefitItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  benefitText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 20,
  },
});