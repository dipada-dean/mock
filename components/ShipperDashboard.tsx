import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { 
  Package, 
  Search, 
  MapPin, 
  Clock, 
  DollarSign,
  TrendingUp,
  Truck,
  CheckCircle,
  Plus,
  Filter,
  BarChart3,
  Target,
  Map
} from "lucide-react-native";
import Colors, { Colors as ColorPalette } from "@/constants/colors";
import FreightMapView, { FreightLocation } from "@/components/FreightMapView";
import { allTexasFreightLocations } from "@/mocks/freightLocations";

export default function ShipperDashboard() {
  const insets = useSafeAreaInsets();
  const [showMap, setShowMap] = useState(false);

  const handleLocationPress = (location: FreightLocation) => {
    console.log('Location pressed:', location);
  };

  const shipperStats = [
    {
      title: "Active Shipments",
      value: "47",
      icon: Package,
      color: ColorPalette.primary,
      change: "+8%",
    },
    {
      title: "Available Carriers",
      value: "1,247",
      icon: Truck,
      color: ColorPalette.success,
      change: "+12%",
    },
    {
      title: "Avg. Cost/Mile",
      value: "$2.85",
      icon: DollarSign,
      color: ColorPalette.warning,
      change: "-3%",
    },
    {
      title: "On-Time Rate",
      value: "94.2%",
      icon: CheckCircle,
      color: ColorPalette.info,
      change: "+2%",
    },
  ];

  const recentShipments = [
    {
      id: "SH001",
      origin: "Dallas, TX",
      destination: "Phoenix, AZ",
      status: "in_transit",
      carrier: "Swift Transportation",
      eta: "2 hours",
      value: "$2,450",
    },
    {
      id: "SH002",
      origin: "Houston, TX",
      destination: "Denver, CO",
      status: "matched",
      carrier: "JB Hunt Transport",
      eta: "4 hours",
      value: "$3,200",
    },
    {
      id: "SH003",
      origin: "Austin, TX",
      destination: "Las Vegas, NV",
      status: "pending",
      carrier: "Pending Match",
      eta: "TBD",
      value: "$2,890",
    },
  ];

  const availableCarriers = [
    {
      id: 1,
      name: "Swift Transportation",
      location: "Dallas, TX",
      distance: "12 miles",
      rating: 4.8,
      capacity: "53ft Dry Van",
      price: "$2.75/mile",
      homeTime: "Daily",
    },
    {
      id: 2,
      name: "JB Hunt Transport",
      location: "Fort Worth, TX",
      distance: "28 miles",
      rating: 4.9,
      capacity: "53ft Reefer",
      price: "$3.10/mile",
      homeTime: "Every 2 days",
    },
    {
      id: 3,
      name: "Schneider National",
      location: "Arlington, TX",
      distance: "18 miles",
      rating: 4.7,
      capacity: "48ft Flatbed",
      price: "$2.95/mile",
      homeTime: "Daily",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in_transit":
        return ColorPalette.info;
      case "matched":
        return ColorPalette.success;
      case "pending":
        return ColorPalette.warning;
      default:
        return ColorPalette.gray[400];
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "in_transit":
        return "In Transit";
      case "matched":
        return "Matched";
      case "pending":
        return "Pending";
      default:
        return status;
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Shipper Dashboard</Text>
          <Text style={styles.subtitle}>Manage your freight efficiently</Text>
        </View>
        <View style={styles.headerButtons}>
          <TouchableOpacity 
            style={[styles.mapToggleButton, showMap && styles.mapToggleButtonActive]} 
            onPress={() => setShowMap(!showMap)}
          >
            <Map size={16} color={showMap ? ColorPalette.white : ColorPalette.primary} />
            <Text style={[styles.mapToggleText, showMap && styles.mapToggleTextActive]}>
              {showMap ? 'Hide Map' : 'Show Map'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.postFreightButton}>
            <Plus size={16} color={ColorPalette.white} />
            <Text style={styles.postFreightText}>Post Freight</Text>
          </TouchableOpacity>
        </View>
      </View>

      {showMap ? (
        <FreightMapView 
          locations={allTexasFreightLocations}
          userType="shipper"
          onLocationPress={handleLocationPress}
          showFilters={true}
        />
      ) : (
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Stats */}
        <View style={styles.statsGrid}>
          {shipperStats.map((stat, index) => {
            const IconComponent = stat.icon;
            const isNegative = stat.change.startsWith("-");
            return (
              <TouchableOpacity key={index} style={styles.statCard}>
                <View style={styles.statHeader}>
                  <IconComponent size={20} color={stat.color} />
                  <View style={styles.statChange}>
                    <TrendingUp 
                      size={10} 
                      color={isNegative ? ColorPalette.danger : ColorPalette.success} 
                      style={isNegative ? { transform: [{ rotate: '180deg' }] } : {}}
                    />
                    <Text style={[
                      styles.changeText, 
                      { color: isNegative ? ColorPalette.danger : ColorPalette.success }
                    ]}>
                      {stat.change}
                    </Text>
                  </View>
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statTitle}>{stat.title}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionButton}>
              <Plus size={20} color={ColorPalette.primary} />
              <Text style={styles.actionText}>Post New Freight</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Search size={20} color={ColorPalette.success} />
              <Text style={styles.actionText}>Find Carriers</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <MapPin size={20} color={ColorPalette.info} />
              <Text style={styles.actionText}>Track Shipments</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <BarChart3 size={20} color={ColorPalette.warning} />
              <Text style={styles.actionText}>View Analytics</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Shipments */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Package size={20} color={ColorPalette.primary} />
            <Text style={styles.sectionTitle}>Recent Shipments</Text>
            <TouchableOpacity style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {recentShipments.map((shipment) => (
            <TouchableOpacity key={shipment.id} style={styles.shipmentCard}>
              <View style={styles.shipmentHeader}>
                <Text style={styles.shipmentId}>{shipment.id}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(shipment.status) + "20" }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(shipment.status) }]}>
                    {getStatusText(shipment.status)}
                  </Text>
                </View>
              </View>
              
              <View style={styles.routeContainer}>
                <View style={styles.routePoint}>
                  <View style={styles.originDot} />
                  <Text style={styles.locationText}>{shipment.origin}</Text>
                </View>
                <View style={styles.routeLine} />
                <View style={styles.routePoint}>
                  <View style={styles.destinationDot} />
                  <Text style={styles.locationText}>{shipment.destination}</Text>
                </View>
              </View>
              
              <View style={styles.shipmentDetails}>
                <View style={styles.detailItem}>
                  <Truck size={14} color={ColorPalette.gray[500]} />
                  <Text style={styles.detailText}>{shipment.carrier}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Clock size={14} color={ColorPalette.gray[500]} />
                  <Text style={styles.detailText}>ETA: {shipment.eta}</Text>
                </View>
                <View style={styles.detailItem}>
                  <DollarSign size={14} color={ColorPalette.gray[500]} />
                  <Text style={styles.detailText}>{shipment.value}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Available Carriers */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Truck size={20} color={ColorPalette.success} />
            <Text style={styles.sectionTitle}>Available Carriers Nearby</Text>
            <TouchableOpacity style={styles.filterButton}>
              <Filter size={16} color={ColorPalette.primary} />
            </TouchableOpacity>
          </View>
          
          {availableCarriers.map((carrier) => (
            <TouchableOpacity key={carrier.id} style={styles.carrierCard}>
              <View style={styles.carrierHeader}>
                <View>
                  <Text style={styles.carrierName}>{carrier.name}</Text>
                  <View style={styles.carrierLocation}>
                    <MapPin size={12} color={ColorPalette.gray[500]} />
                    <Text style={styles.locationText}>{carrier.location} • {carrier.distance}</Text>
                  </View>
                </View>
                <View style={styles.ratingContainer}>
                  <Text style={styles.rating}>★ {carrier.rating}</Text>
                </View>
              </View>
              
              <View style={styles.carrierDetails}>
                <View style={styles.carrierSpec}>
                  <Text style={styles.specLabel}>Capacity</Text>
                  <Text style={styles.specValue}>{carrier.capacity}</Text>
                </View>
                <View style={styles.carrierSpec}>
                  <Text style={styles.specLabel}>Rate</Text>
                  <Text style={styles.specValue}>{carrier.price}</Text>
                </View>
                <View style={styles.carrierSpec}>
                  <Text style={styles.specLabel}>Home Time</Text>
                  <Text style={styles.specValue}>{carrier.homeTime}</Text>
                </View>
              </View>
              
              <TouchableOpacity style={styles.selectCarrierButton}>
                <Text style={styles.selectCarrierText}>Select Carrier</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        {/* Cost Savings Highlight */}
        <View style={styles.savingsCard}>
          <View style={styles.savingsHeader}>
            <Target size={24} color={ColorPalette.success} />
            <View style={styles.savingsInfo}>
              <Text style={styles.savingsValue}>$47,230</Text>
              <Text style={styles.savingsLabel}>Saved This Month</Text>
            </View>
          </View>
          <Text style={styles.savingsDescription}>
            Through transparent pricing and efficient carrier matching, you&apos;ve saved 18% compared to traditional brokers
          </Text>
        </View>
        </ScrollView>
      )}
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
    padding: 20,
    backgroundColor: Colors.light.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.light.text,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  headerButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  mapToggleButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.background,
    borderWidth: 1,
    borderColor: ColorPalette.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  mapToggleButtonActive: {
    backgroundColor: ColorPalette.primary,
  },
  mapToggleText: {
    color: ColorPalette.primary,
    fontWeight: "600",
    marginLeft: 6,
    fontSize: 14,
  },
  mapToggleTextActive: {
    color: ColorPalette.white,
  },
  postFreightButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: ColorPalette.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  postFreightText: {
    color: ColorPalette.white,
    fontWeight: "600",
    marginLeft: 6,
    fontSize: 14,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 16,
    width: "48%",
    marginBottom: 12,
    shadowColor: ColorPalette.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  statChange: {
    flexDirection: "row",
    alignItems: "center",
  },
  changeText: {
    fontSize: 10,
    fontWeight: "600",
    marginLeft: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.light.text,
    marginBottom: 2,
  },
  statTitle: {
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  section: {
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: ColorPalette.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.text,
    marginLeft: 8,
    flex: 1,
  },
  viewAllButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  viewAllText: {
    fontSize: 14,
    color: ColorPalette.primary,
    fontWeight: "500",
  },
  filterButton: {
    padding: 4,
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 12,
  },
  actionButton: {
    width: "48%",
    backgroundColor: Colors.light.backgroundTertiary,
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    color: Colors.light.text,
    fontWeight: "500",
    marginTop: 8,
    textAlign: "center",
  },
  shipmentCard: {
    backgroundColor: Colors.light.backgroundSecondary,
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.light.borderLight,
  },
  shipmentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  shipmentId: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  routeContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  routePoint: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  originDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: ColorPalette.success,
    marginRight: 8,
  },
  destinationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: ColorPalette.danger,
    marginRight: 8,
  },
  routeLine: {
    height: 1,
    backgroundColor: Colors.light.border,
    flex: 0.3,
    marginHorizontal: 8,
  },
  locationText: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    flex: 1,
  },
  shipmentDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  detailText: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginLeft: 4,
  },
  carrierCard: {
    backgroundColor: Colors.light.backgroundSecondary,
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.light.borderLight,
  },
  carrierHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  carrierName: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 4,
  },
  carrierLocation: {
    flexDirection: "row",
    alignItems: "center",
  },
  ratingContainer: {
    backgroundColor: ColorPalette.warning + "20",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  rating: {
    fontSize: 12,
    fontWeight: "600",
    color: ColorPalette.warning,
  },
  carrierDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  carrierSpec: {
    flex: 1,
  },
  specLabel: {
    fontSize: 10,
    color: Colors.light.textMuted,
    marginBottom: 2,
  },
  specValue: {
    fontSize: 12,
    fontWeight: "500",
    color: Colors.light.text,
  },
  selectCarrierButton: {
    backgroundColor: ColorPalette.primary,
    borderRadius: 6,
    paddingVertical: 10,
    alignItems: "center",
  },
  selectCarrierText: {
    color: ColorPalette.white,
    fontSize: 14,
    fontWeight: "600",
  },
  savingsCard: {
    backgroundColor: ColorPalette.success + "10",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: ColorPalette.success + "30",
  },
  savingsHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  savingsInfo: {
    marginLeft: 12,
  },
  savingsValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: ColorPalette.success,
  },
  savingsLabel: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  savingsDescription: {
    fontSize: 14,
    color: Colors.light.text,
    lineHeight: 20,
  },
});