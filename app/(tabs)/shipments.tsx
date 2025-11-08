import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Package, MapPin, Clock, DollarSign, ArrowRight } from "lucide-react-native";
import Colors, { Colors as ColorPalette } from "@/constants/colors";

export default function ShipmentsScreen() {
  const insets = useSafeAreaInsets();
  
  const shipments = [
    {
      id: "SH001",
      origin: "Los Angeles, CA",
      destination: "Phoenix, AZ",
      status: "in_transit",
      weight: "45,000 lbs",
      equipment: "Dry Van",
      rate: "$2,850",
      pickup: "2024-10-02 08:00",
      delivery: "2024-10-03 14:00",
      carrier: "Swift Transportation",
    },
    {
      id: "SH002",
      origin: "Dallas, TX",
      destination: "Atlanta, GA",
      status: "pending",
      weight: "38,500 lbs",
      equipment: "Refrigerated",
      rate: "$3,200",
      pickup: "2024-10-03 06:00",
      delivery: "2024-10-04 18:00",
      carrier: "Available",
    },
    {
      id: "SH003",
      origin: "Chicago, IL",
      destination: "Denver, CO",
      status: "delivered",
      weight: "42,000 lbs",
      equipment: "Flatbed",
      rate: "$2,650",
      pickup: "2024-10-01 10:00",
      delivery: "2024-10-02 16:00",
      carrier: "Schneider National",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return ColorPalette.success;
      case "in_transit":
        return ColorPalette.info;
      case "pending":
        return ColorPalette.warning;
      default:
        return ColorPalette.gray[400];
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "delivered":
        return "Delivered";
      case "in_transit":
        return "In Transit";
      case "pending":
        return "Pending";
      default:
        return "Unknown";
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Active Shipments</Text>
        <Text style={styles.subtitle}>Track and manage freight movements</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {shipments.map((shipment) => (
          <View key={shipment.id} style={styles.shipmentCard}>
            <View style={styles.shipmentHeader}>
              <View style={styles.shipmentInfo}>
                <Package size={24} color={ColorPalette.primary} />
                <View style={styles.shipmentDetails}>
                  <Text style={styles.shipmentId}>{shipment.id}</Text>
                  <Text style={styles.carrier}>{shipment.carrier}</Text>
                </View>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(shipment.status) + "20" }]}>
                <Text style={[styles.statusText, { color: getStatusColor(shipment.status) }]}>
                  {getStatusText(shipment.status)}
                </Text>
              </View>
            </View>

            <View style={styles.routeContainer}>
              <View style={styles.locationContainer}>
                <MapPin size={16} color={ColorPalette.gray[500]} />
                <View style={styles.locationDetails}>
                  <Text style={styles.locationLabel}>From</Text>
                  <Text style={styles.locationText}>{shipment.origin}</Text>
                </View>
              </View>
              
              <ArrowRight size={20} color={ColorPalette.gray[400]} style={styles.routeArrow} />
              
              <View style={styles.locationContainer}>
                <MapPin size={16} color={ColorPalette.gray[500]} />
                <View style={styles.locationDetails}>
                  <Text style={styles.locationLabel}>To</Text>
                  <Text style={styles.locationText}>{shipment.destination}</Text>
                </View>
              </View>
            </View>

            <View style={styles.shipmentStats}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Weight</Text>
                <Text style={styles.statValue}>{shipment.weight}</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Equipment</Text>
                <Text style={styles.statValue}>{shipment.equipment}</Text>
              </View>
              <View style={styles.statItem}>
                <DollarSign size={16} color={ColorPalette.success} />
                <Text style={styles.rateValue}>{shipment.rate}</Text>
              </View>
            </View>

            <View style={styles.timelineContainer}>
              <View style={styles.timelineItem}>
                <Clock size={14} color={ColorPalette.gray[500]} />
                <Text style={styles.timelineLabel}>Pickup: {shipment.pickup}</Text>
              </View>
              <View style={styles.timelineItem}>
                <Clock size={14} color={ColorPalette.gray[500]} />
                <Text style={styles.timelineLabel}>Delivery: {shipment.delivery}</Text>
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
  shipmentCard: {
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
  shipmentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  shipmentInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  shipmentDetails: {
    marginLeft: 12,
    flex: 1,
  },
  shipmentId: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 2,
  },
  carrier: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  routeContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  locationDetails: {
    marginLeft: 8,
    flex: 1,
  },
  locationLabel: {
    fontSize: 12,
    color: Colors.light.textMuted,
    marginBottom: 2,
  },
  locationText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.light.text,
  },
  routeArrow: {
    marginHorizontal: 12,
  },
  shipmentStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 8,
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
  rateValue: {
    fontSize: 16,
    fontWeight: "700",
    color: ColorPalette.success,
    marginLeft: 4,
  },
  timelineContainer: {
    paddingHorizontal: 8,
  },
  timelineItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  timelineLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginLeft: 8,
  },
});