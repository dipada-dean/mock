import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { 
  Truck, 
  MapPin, 
  Clock, 
  DollarSign,
  TrendingUp,
  Package,
  Users,
  Home,
  Route,
  Fuel,
  Target,
  Map
} from "lucide-react-native";
import Colors, { Colors as ColorPalette } from "@/constants/colors";
import FreightMapView, { FreightLocation } from "@/components/FreightMapView";
import { allTexasFreightLocations } from "@/mocks/freightLocations";

export default function CarrierDashboard() {
  const insets = useSafeAreaInsets();
  const [showMap, setShowMap] = useState(false);

  const handleLocationPress = (location: FreightLocation) => {
    console.log('Location pressed:', location);
  };

  // Filter locations to show only trucks for carrier view
  const carrierLocations = allTexasFreightLocations.filter(
    location => location.type === "empty_truck" || location.type === "loaded_truck"
  );

  const carrierStats = [
    {
      title: "Active Drivers",
      value: "24",
      icon: Users,
      color: ColorPalette.primary,
      change: "+2",
    },
    {
      title: "Available Loads",
      value: "156",
      icon: Package,
      color: ColorPalette.success,
      change: "+18%",
    },
    {
      title: "Revenue/Mile",
      value: "$3.12",
      icon: DollarSign,
      color: ColorPalette.warning,
      change: "+5%",
    },
    {
      title: "Home Time Rate",
      value: "89%",
      icon: Home,
      color: ColorPalette.info,
      change: "+3%",
    },
  ];

  const availableLoads = [
    {
      id: "LD001",
      origin: "Dallas, TX",
      destination: "Phoenix, AZ",
      distance: "887 miles",
      rate: "$2,750",
      ratePerMile: "$3.10",
      pickupTime: "Tomorrow 8:00 AM",
      equipment: "53ft Dry Van",
      weight: "42,000 lbs",
      shipper: "Walmart Distribution",
      priority: "high",
    },
    {
      id: "LD002",
      origin: "Houston, TX",
      destination: "Denver, CO",
      distance: "1,019 miles",
      rate: "$3,200",
      ratePerMile: "$3.14",
      pickupTime: "Today 2:00 PM",
      equipment: "53ft Reefer",
      weight: "38,500 lbs",
      shipper: "Fresh Foods Inc",
      priority: "urgent",
    },
    {
      id: "LD003",
      origin: "Austin, TX",
      destination: "Las Vegas, NV",
      distance: "1,156 miles",
      rate: "$3,580",
      ratePerMile: "$3.10",
      pickupTime: "Dec 15, 10:00 AM",
      equipment: "48ft Flatbed",
      weight: "45,000 lbs",
      shipper: "Construction Supply Co",
      priority: "standard",
    },
  ];

  const driverStatus = [
    {
      id: 1,
      name: "John Smith",
      status: "available",
      location: "Dallas, TX",
      homeTerminal: "Dallas Terminal",
      hoursLeft: "8.5 hrs",
      nextHome: "Tonight",
      truck: "Unit 247",
    },
    {
      id: 2,
      name: "Maria Garcia",
      status: "in_transit",
      location: "Amarillo, TX",
      homeTerminal: "Houston Terminal",
      hoursLeft: "6.2 hrs",
      nextHome: "Tomorrow",
      truck: "Unit 189",
    },
    {
      id: 3,
      name: "Robert Johnson",
      status: "loading",
      location: "Fort Worth, TX",
      homeTerminal: "Dallas Terminal",
      hoursLeft: "9.8 hrs",
      nextHome: "Tonight",
      truck: "Unit 156",
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return ColorPalette.danger;
      case "high":
        return ColorPalette.warning;
      case "standard":
        return ColorPalette.info;
      default:
        return ColorPalette.gray[400];
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return ColorPalette.success;
      case "in_transit":
        return ColorPalette.info;
      case "loading":
        return ColorPalette.warning;
      default:
        return ColorPalette.gray[400];
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "available":
        return "Available";
      case "in_transit":
        return "In Transit";
      case "loading":
        return "Loading";
      default:
        return status;
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Carrier Dashboard</Text>
          <Text style={styles.subtitle}>Optimize your fleet operations</Text>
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
          <TouchableOpacity style={styles.routeOptimizeButton}>
            <Route size={16} color={ColorPalette.white} />
            <Text style={styles.routeOptimizeText}>Optimize Routes</Text>
          </TouchableOpacity>
        </View>
      </View>

      {showMap ? (
        <FreightMapView 
          locations={carrierLocations}
          userType="carrier"
          onLocationPress={handleLocationPress}
          showFilters={true}
        />
      ) : (
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Stats */}
        <View style={styles.statsGrid}>
          {carrierStats.map((stat, index) => {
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

        {/* Driver Home Time Highlight */}
        <View style={styles.homeTimeCard}>
          <View style={styles.homeTimeHeader}>
            <Home size={24} color={ColorPalette.success} />
            <View style={styles.homeTimeInfo}>
              <Text style={styles.homeTimeValue}>21 of 24</Text>
              <Text style={styles.homeTimeLabel}>Drivers Home Tonight</Text>
            </View>
          </View>
          <Text style={styles.homeTimeDescription}>
            Your interchange agreements ensure drivers return home daily, improving retention by 67%
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionButton}>
              <Package size={20} color={ColorPalette.success} />
              <Text style={styles.actionText}>Browse Loads</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Route size={20} color={ColorPalette.primary} />
              <Text style={styles.actionText}>Plan Routes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Users size={20} color={ColorPalette.info} />
              <Text style={styles.actionText}>Manage Drivers</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Fuel size={20} color={ColorPalette.warning} />
              <Text style={styles.actionText}>Fuel Optimizer</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Available Loads */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Package size={20} color={ColorPalette.success} />
            <Text style={styles.sectionTitle}>High-Value Loads Available</Text>
            <TouchableOpacity style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {availableLoads.map((load) => (
            <TouchableOpacity key={load.id} style={styles.loadCard}>
              <View style={styles.loadHeader}>
                <Text style={styles.loadId}>{load.id}</Text>
                <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(load.priority) + "20" }]}>
                  <Text style={[styles.priorityText, { color: getPriorityColor(load.priority) }]}>
                    {load.priority.toUpperCase()}
                  </Text>
                </View>
              </View>
              
              <View style={styles.routeContainer}>
                <View style={styles.routePoint}>
                  <View style={styles.originDot} />
                  <Text style={styles.locationText}>{load.origin}</Text>
                </View>
                <View style={styles.routeLine} />
                <View style={styles.routePoint}>
                  <View style={styles.destinationDot} />
                  <Text style={styles.locationText}>{load.destination}</Text>
                </View>
              </View>
              
              <View style={styles.loadDetails}>
                <View style={styles.loadSpec}>
                  <Text style={styles.specLabel}>Distance</Text>
                  <Text style={styles.specValue}>{load.distance}</Text>
                </View>
                <View style={styles.loadSpec}>
                  <Text style={styles.specLabel}>Rate</Text>
                  <Text style={styles.specValue}>{load.rate}</Text>
                </View>
                <View style={styles.loadSpec}>
                  <Text style={styles.specLabel}>Per Mile</Text>
                  <Text style={styles.specValue}>{load.ratePerMile}</Text>
                </View>
              </View>
              
              <View style={styles.loadInfo}>
                <View style={styles.infoItem}>
                  <Clock size={12} color={ColorPalette.gray[500]} />
                  <Text style={styles.infoText}>{load.pickupTime}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Truck size={12} color={ColorPalette.gray[500]} />
                  <Text style={styles.infoText}>{load.equipment}</Text>
                </View>
              </View>
              
              <TouchableOpacity style={styles.acceptLoadButton}>
                <Text style={styles.acceptLoadText}>Accept Load</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        {/* Driver Status */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Users size={20} color={ColorPalette.primary} />
            <Text style={styles.sectionTitle}>Driver Status</Text>
            <TouchableOpacity style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {driverStatus.map((driver) => (
            <TouchableOpacity key={driver.id} style={styles.driverCard}>
              <View style={styles.driverHeader}>
                <View>
                  <Text style={styles.driverName}>{driver.name}</Text>
                  <View style={styles.driverLocation}>
                    <MapPin size={12} color={ColorPalette.gray[500]} />
                    <Text style={styles.locationText}>{driver.location}</Text>
                  </View>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(driver.status) + "20" }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(driver.status) }]}>
                    {getStatusText(driver.status)}
                  </Text>
                </View>
              </View>
              
              <View style={styles.driverDetails}>
                <View style={styles.driverSpec}>
                  <Text style={styles.specLabel}>Truck</Text>
                  <Text style={styles.specValue}>{driver.truck}</Text>
                </View>
                <View style={styles.driverSpec}>
                  <Text style={styles.specLabel}>Hours Left</Text>
                  <Text style={styles.specValue}>{driver.hoursLeft}</Text>
                </View>
                <View style={styles.driverSpec}>
                  <Text style={styles.specLabel}>Home</Text>
                  <Text style={styles.specValue}>{driver.nextHome}</Text>
                </View>
              </View>
              
              <View style={styles.homeTerminalInfo}>
                <Home size={14} color={ColorPalette.success} />
                <Text style={styles.homeTerminalText}>{driver.homeTerminal}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Network Efficiency */}
        <View style={styles.efficiencyCard}>
          <View style={styles.efficiencyHeader}>
            <Target size={24} color={ColorPalette.primary} />
            <View style={styles.efficiencyInfo}>
              <Text style={styles.efficiencyValue}>94.2%</Text>
              <Text style={styles.efficiencyLabel}>Network Efficiency</Text>
            </View>
          </View>
          <Text style={styles.efficiencyDescription}>
            Your interchange partnerships reduce deadhead miles by 31% and increase driver satisfaction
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
  routeOptimizeButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: ColorPalette.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  routeOptimizeText: {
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
  homeTimeCard: {
    backgroundColor: ColorPalette.success + "10",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: ColorPalette.success + "30",
  },
  homeTimeHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  homeTimeInfo: {
    marginLeft: 12,
  },
  homeTimeValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: ColorPalette.success,
  },
  homeTimeLabel: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  homeTimeDescription: {
    fontSize: 14,
    color: Colors.light.text,
    lineHeight: 20,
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
  loadCard: {
    backgroundColor: Colors.light.backgroundSecondary,
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.light.borderLight,
  },
  loadHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  loadId: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: "700",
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
  loadDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  loadSpec: {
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
  loadInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  infoText: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginLeft: 4,
  },
  acceptLoadButton: {
    backgroundColor: ColorPalette.success,
    borderRadius: 6,
    paddingVertical: 10,
    alignItems: "center",
  },
  acceptLoadText: {
    color: ColorPalette.white,
    fontSize: 14,
    fontWeight: "600",
  },
  driverCard: {
    backgroundColor: Colors.light.backgroundSecondary,
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.light.borderLight,
  },
  driverHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  driverName: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 4,
  },
  driverLocation: {
    flexDirection: "row",
    alignItems: "center",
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
  driverDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  driverSpec: {
    flex: 1,
  },
  homeTerminalInfo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: ColorPalette.success + "10",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  homeTerminalText: {
    fontSize: 12,
    color: ColorPalette.success,
    fontWeight: "500",
    marginLeft: 4,
  },
  efficiencyCard: {
    backgroundColor: ColorPalette.primary + "10",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: ColorPalette.primary + "30",
  },
  efficiencyHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  efficiencyInfo: {
    marginLeft: 12,
  },
  efficiencyValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: ColorPalette.primary,
  },
  efficiencyLabel: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  efficiencyDescription: {
    fontSize: 14,
    color: Colors.light.text,
    lineHeight: 20,
  },
});