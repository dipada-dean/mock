import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { 
  Truck, 
  Package, 
  MapPin, 
  Layers,
  Filter,
  RefreshCw
} from "lucide-react-native";
import Colors, { Colors as ColorPalette } from "@/constants/colors";

// For now, we'll use a unified map view that works on all platforms
// Native maps can be added later when react-native-maps is properly configured

export interface FreightLocation {
  id: string;
  latitude: number;
  longitude: number;
  type: "empty_truck" | "loaded_truck" | "freight_pickup" | "freight_delivery";
  title: string;
  subtitle: string;
  details?: {
    driver?: string;
    equipment?: string;
    destination?: string;
    weight?: string;
    value?: string;
    eta?: string;
  };
}

interface FreightMapViewProps {
  locations: FreightLocation[];
  userType: "shipper" | "carrier";
  onLocationPress?: (location: FreightLocation) => void;
  showFilters?: boolean;
}

// Unified Map Component that works on all platforms
function WebMapView({ 
  locations, 
  initialRegion, 
  onLocationPress, 
  getMarkerColor, 
  getMarkerIcon 
}: {
  locations: FreightLocation[];
  initialRegion: any;
  onLocationPress?: (location: FreightLocation) => void;
  getMarkerColor: (type: string) => string;
  getMarkerIcon: (type: string) => any;
}) {
  return (
    <View style={styles.mapContainer}>
      <View style={styles.mapPlaceholder}>
        <MapPin size={48} color={ColorPalette.primary} />
        <Text style={styles.mapTitle}>Live Freight Tracking</Text>
        <Text style={styles.mapSubtitle}>
          {locations.length} freight locations in Dallas, TX area
        </Text>
        <Text style={styles.mapNote}>
          {Platform.OS === 'web' ? 'Interactive map view' : 'Native map integration available'}
        </Text>
        
        {/* Location List */}
        <View style={styles.locationList}>
          {locations.slice(0, 8).map((location) => {
            const IconComponent = getMarkerIcon(location.type);
            return (
              <TouchableOpacity
                key={location.id}
                style={styles.locationItem}
                onPress={() => onLocationPress?.(location)}
              >
                <View style={[
                  styles.locationMarker,
                  { backgroundColor: getMarkerColor(location.type) }
                ]}>
                  <IconComponent size={14} color={ColorPalette.white} />
                </View>
                <View style={styles.locationInfo}>
                  <Text style={styles.locationTitle}>{location.title}</Text>
                  <Text style={styles.locationSubtitle}>{location.subtitle}</Text>
                  {location.details && (
                    <Text style={styles.locationDetails}>
                      {location.details.driver && `Driver: ${location.details.driver}`}
                      {location.details.equipment && ` • ${location.details.equipment}`}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
          {locations.length > 8 && (
            <TouchableOpacity style={styles.showMoreButton}>
              <Text style={styles.showMoreText}>
                View all {locations.length} locations
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

export default function FreightMapView({ 
  locations, 
  userType, 
  onLocationPress,
  showFilters = true 
}: FreightMapViewProps) {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([
    "empty_truck", 
    "loaded_truck", 
    "freight_pickup", 
    "freight_delivery"
  ]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredLocations = locations.filter(location => 
    selectedFilters.includes(location.type)
  );

  const getMarkerColor = (type: string) => {
    switch (type) {
      case "empty_truck":
        return ColorPalette.success;
      case "loaded_truck":
        return ColorPalette.info;
      case "freight_pickup":
        return ColorPalette.warning;
      case "freight_delivery":
        return ColorPalette.danger;
      default:
        return ColorPalette.gray[500];
    }
  };

  const getMarkerIcon = (type: string) => {
    switch (type) {
      case "empty_truck":
      case "loaded_truck":
        return Truck;
      case "freight_pickup":
      case "freight_delivery":
        return Package;
      default:
        return MapPin;
    }
  };

  const getFilterLabel = (type: string) => {
    switch (type) {
      case "empty_truck":
        return "Empty Trucks";
      case "loaded_truck":
        return "Loaded Trucks";
      case "freight_pickup":
        return "Pickup Points";
      case "freight_delivery":
        return "Delivery Points";
      default:
        return type;
    }
  };

  const toggleFilter = (filterType: string) => {
    setSelectedFilters(prev => 
      prev.includes(filterType)
        ? prev.filter(f => f !== filterType)
        : [...prev, filterType]
    );
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  const initialRegion = {
    latitude: 32.7767,
    longitude: -96.7970,
    latitudeDelta: 2.0,
    longitudeDelta: 2.0,
  };

  const filterTypes = userType === "shipper" 
    ? ["empty_truck", "loaded_truck", "freight_pickup", "freight_delivery"]
    : ["empty_truck", "loaded_truck"];

  return (
    <View style={styles.container}>
      {/* Map Header */}
      <View style={styles.mapHeader}>
        <View style={styles.headerLeft}>
          <MapPin size={20} color={ColorPalette.primary} />
          <Text style={styles.headerTitle}>Live Freight Tracking</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity 
            style={styles.refreshButton} 
            onPress={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw 
              size={16} 
              color={ColorPalette.primary} 
              style={isRefreshing ? { transform: [{ rotate: '180deg' }] } : {}}
            />
          </TouchableOpacity>
          {showFilters && (
            <TouchableOpacity style={styles.layersButton}>
              <Layers size={16} color={ColorPalette.primary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Map View - Unified for all platforms */}
      <WebMapView 
        locations={filteredLocations}
        initialRegion={initialRegion}
        onLocationPress={onLocationPress}
        getMarkerColor={getMarkerColor}
        getMarkerIcon={getMarkerIcon}
      />

      {/* Filter Controls */}
      {showFilters && (
        <View style={styles.filterContainer}>
          <View style={styles.filterHeader}>
            <Filter size={16} color={ColorPalette.primary} />
            <Text style={styles.filterTitle}>Map Filters</Text>
          </View>
          <View style={styles.filterButtons}>
            {filterTypes.map((filterType) => (
              <TouchableOpacity
                key={filterType}
                style={[
                  styles.filterButton,
                  selectedFilters.includes(filterType) && styles.filterButtonActive
                ]}
                onPress={() => toggleFilter(filterType)}
              >
                <View style={[
                  styles.filterDot,
                  { backgroundColor: getMarkerColor(filterType) }
                ]} />
                <Text style={[
                  styles.filterButtonText,
                  selectedFilters.includes(filterType) && styles.filterButtonTextActive
                ]}>
                  {getFilterLabel(filterType)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Stats Bar */}
      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <View style={[styles.statDot, { backgroundColor: ColorPalette.success }]} />
          <Text style={styles.statText}>
            {filteredLocations.filter(l => l.type === "empty_truck").length} Empty
          </Text>
        </View>
        <View style={styles.statItem}>
          <View style={[styles.statDot, { backgroundColor: ColorPalette.info }]} />
          <Text style={styles.statText}>
            {filteredLocations.filter(l => l.type === "loaded_truck").length} Loaded
          </Text>
        </View>
        {userType === "shipper" && (
          <>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: ColorPalette.warning }]} />
              <Text style={styles.statText}>
                {filteredLocations.filter(l => l.type === "freight_pickup").length} Pickups
              </Text>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: ColorPalette.danger }]} />
              <Text style={styles.statText}>
                {filteredLocations.filter(l => l.type === "freight_delivery").length} Deliveries
              </Text>
            </View>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  mapHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: Colors.light.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.text,
    marginLeft: 8,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  refreshButton: {
    padding: 8,
    marginRight: 8,
  },
  layersButton: {
    padding: 8,
  },

  filterContainer: {
    position: "absolute",
    top: 80,
    right: 16,
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 12,
    shadowColor: ColorPalette.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    maxWidth: 200,
  },
  filterHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.text,
    marginLeft: 6,
  },
  filterButtons: {
    gap: 6,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: Colors.light.backgroundSecondary,
  },
  filterButtonActive: {
    backgroundColor: ColorPalette.primary + "20",
  },
  filterDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  filterButtonText: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    fontWeight: "500",
  },
  filterButtonTextActive: {
    color: ColorPalette.primary,
    fontWeight: "600",
  },
  statsBar: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-around",
    shadowColor: ColorPalette.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  statDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  statText: {
    fontSize: 12,
    color: Colors.light.text,
    fontWeight: "500",
  },
  mapContainer: {
    flex: 1,
    backgroundColor: Colors.light.backgroundSecondary,
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    padding: 24,
  },
  mapTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.light.text,
    marginTop: 16,
    marginBottom: 8,
  },
  mapSubtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    textAlign: "center",
    marginBottom: 8,
  },
  mapNote: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    textAlign: "center",
    marginBottom: 24,
    fontStyle: "italic",
  },
  locationList: {
    width: "100%",
    maxWidth: 500,
  },
  locationItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.background,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: ColorPalette.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  locationMarker: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    borderWidth: 2,
    borderColor: ColorPalette.white,
  },
  locationInfo: {
    flex: 1,
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 4,
  },
  locationSubtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginBottom: 2,
  },
  locationDetails: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    fontStyle: "italic",
  },
  showMoreButton: {
    backgroundColor: ColorPalette.primary + "10",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  showMoreText: {
    fontSize: 14,
    color: ColorPalette.primary,
    fontWeight: "600",
  },
});