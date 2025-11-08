import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Truck, MapPin, Clock, CheckCircle } from "lucide-react-native";
import Colors, { Colors as ColorPalette } from "@/constants/colors";

export default function CarriersScreen() {
  const insets = useSafeAreaInsets();
  const carriers = [
    {
      id: "1",
      name: "Swift Transportation",
      status: "available",
      location: "Dallas, TX",
      capacity: 26,
      equipment: "Dry Van",
      homeTime: "Daily",
      rating: 4.8,
    },
    {
      id: "2", 
      name: "JB Hunt Transport",
      status: "loaded",
      location: "Atlanta, GA",
      capacity: 0,
      equipment: "Refrigerated",
      homeTime: "Every 2 days",
      rating: 4.9,
    },
    {
      id: "3",
      name: "Schneider National",
      status: "available",
      location: "Phoenix, AZ",
      capacity: 15,
      equipment: "Flatbed",
      homeTime: "Daily",
      rating: 4.7,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return ColorPalette.success;
      case "loaded":
        return ColorPalette.warning;
      default:
        return ColorPalette.gray[400];
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "available":
        return <CheckCircle size={16} color={ColorPalette.success} />;
      case "loaded":
        return <Clock size={16} color={ColorPalette.warning} />;
      default:
        return <Clock size={16} color={ColorPalette.gray[400]} />;
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Carrier Network</Text>
        <Text style={styles.subtitle}>Real-time carrier availability and status</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {carriers.map((carrier) => (
          <View key={carrier.id} style={styles.carrierCard}>
            <View style={styles.carrierHeader}>
              <View style={styles.carrierInfo}>
                <Truck size={24} color={ColorPalette.primary} />
                <View style={styles.carrierDetails}>
                  <Text style={styles.carrierName}>{carrier.name}</Text>
                  <View style={styles.locationRow}>
                    <MapPin size={14} color={ColorPalette.gray[500]} />
                    <Text style={styles.location}>{carrier.location}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.statusContainer}>
                {getStatusIcon(carrier.status)}
                <Text style={[styles.status, { color: getStatusColor(carrier.status) }]}>
                  {carrier.status.charAt(0).toUpperCase() + carrier.status.slice(1)}
                </Text>
              </View>
            </View>

            <View style={styles.carrierStats}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Capacity</Text>
                <Text style={styles.statValue}>{carrier.capacity} units</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Equipment</Text>
                <Text style={styles.statValue}>{carrier.equipment}</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Home Time</Text>
                <Text style={styles.statValue}>{carrier.homeTime}</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Rating</Text>
                <Text style={styles.statValue}>⭐ {carrier.rating}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundSecondary,
  },
  header: {
    padding: 20,
    backgroundColor: Colors.light.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.light.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  carrierCard: {
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: ColorPalette.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  carrierHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  carrierInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  carrierDetails: {
    marginLeft: 12,
    flex: 1,
  },
  carrierName: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  location: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginLeft: 4,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.backgroundTertiary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  status: {
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 4,
    textTransform: "capitalize",
  },
  carrierStats: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statLabel: {
    fontSize: 12,
    color: Colors.light.textMuted,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.text,
  },
});