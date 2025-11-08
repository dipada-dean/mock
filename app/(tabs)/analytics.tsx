import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BarChart3, TrendingUp, Truck, DollarSign, Clock, Users } from "lucide-react-native";
import Colors, { Colors as ColorPalette } from "@/constants/colors";

export default function AnalyticsScreen() {
  const insets = useSafeAreaInsets();

  const metrics = [
    {
      title: "Active Carriers",
      value: "1,247",
      change: "+12%",
      trend: "up",
      icon: Truck,
      color: ColorPalette.primary,
    },
    {
      title: "Total Revenue",
      value: "$2.4M",
      change: "+8.5%",
      trend: "up",
      icon: DollarSign,
      color: ColorPalette.success,
    },
    {
      title: "Avg Home Time",
      value: "18.2 hrs",
      change: "+2.1 hrs",
      trend: "up",
      icon: Clock,
      color: ColorPalette.info,
    },
    {
      title: "Driver Retention",
      value: "94.2%",
      change: "+5.8%",
      trend: "up",
      icon: Users,
      color: ColorPalette.warning,
    },
  ];

  const utilizationData = [
    { region: "Southwest", utilization: 87, capacity: 450 },
    { region: "Southeast", utilization: 92, capacity: 380 },
    { region: "Northeast", utilization: 78, capacity: 320 },
    { region: "Northwest", utilization: 85, capacity: 290 },
    { region: "Midwest", utilization: 89, capacity: 410 },
  ];

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 90) return ColorPalette.success;
    if (utilization >= 80) return ColorPalette.warning;
    return ColorPalette.danger;
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Analytics Dashboard</Text>
        <Text style={styles.subtitle}>Fleet performance and network insights</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Key Metrics */}
        <View style={styles.metricsGrid}>
          {metrics.map((metric, index) => {
            const IconComponent = metric.icon;
            return (
              <View key={index} style={styles.metricCard}>
                <View style={styles.metricHeader}>
                  <IconComponent size={24} color={metric.color} />
                  <View style={styles.metricChange}>
                    <TrendingUp size={12} color={ColorPalette.success} />
                    <Text style={styles.changeText}>{metric.change}</Text>
                  </View>
                </View>
                <Text style={styles.metricValue}>{metric.value}</Text>
                <Text style={styles.metricTitle}>{metric.title}</Text>
              </View>
            );
          })}
        </View>

        {/* Fleet Utilization */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <BarChart3 size={20} color={ColorPalette.primary} />
            <Text style={styles.sectionTitle}>Fleet Utilization by Region</Text>
          </View>
          
          {utilizationData.map((region, index) => (
            <View key={index} style={styles.utilizationItem}>
              <View style={styles.utilizationHeader}>
                <Text style={styles.regionName}>{region.region}</Text>
                <Text style={styles.utilizationPercent}>{region.utilization}%</Text>
              </View>
              
              <View style={styles.utilizationBarContainer}>
                <View 
                  style={[
                    styles.utilizationBar,
                    { 
                      width: `${region.utilization}%`,
                      backgroundColor: getUtilizationColor(region.utilization)
                    }
                  ]} 
                />
              </View>
              
              <Text style={styles.capacityText}>{region.capacity} total capacity</Text>
            </View>
          ))}
        </View>

        {/* Network Performance */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TrendingUp size={20} color={ColorPalette.primary} />
            <Text style={styles.sectionTitle}>Network Performance</Text>
          </View>
          
          <View style={styles.performanceGrid}>
            <View style={styles.performanceCard}>
              <Text style={styles.performanceValue}>2.3 days</Text>
              <Text style={styles.performanceLabel}>Avg Delivery Time</Text>
              <Text style={styles.performanceChange}>-0.4 days vs last month</Text>
            </View>
            
            <View style={styles.performanceCard}>
              <Text style={styles.performanceValue}>96.8%</Text>
              <Text style={styles.performanceLabel}>On-Time Delivery</Text>
              <Text style={styles.performanceChange}>+2.1% vs last month</Text>
            </View>
            
            <View style={styles.performanceCard}>
              <Text style={styles.performanceValue}>$1.85</Text>
              <Text style={styles.performanceLabel}>Cost per Mile</Text>
              <Text style={styles.performanceChange}>-$0.12 vs last month</Text>
            </View>
            
            <View style={styles.performanceCard}>
              <Text style={styles.performanceValue}>15%</Text>
              <Text style={styles.performanceLabel}>Empty Miles</Text>
              <Text style={styles.performanceChange}>-3.2% vs last month</Text>
            </View>
          </View>
        </View>

        {/* Driver Satisfaction */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Users size={20} color={ColorPalette.primary} />
            <Text style={styles.sectionTitle}>Driver Satisfaction Metrics</Text>
          </View>
          
          <View style={styles.satisfactionContainer}>
            <View style={styles.satisfactionItem}>
              <Text style={styles.satisfactionScore}>4.7/5</Text>
              <Text style={styles.satisfactionLabel}>Overall Rating</Text>
            </View>
            <View style={styles.satisfactionItem}>
              <Text style={styles.satisfactionScore}>89%</Text>
              <Text style={styles.satisfactionLabel}>Home Daily</Text>
            </View>
            <View style={styles.satisfactionItem}>
              <Text style={styles.satisfactionScore}>94%</Text>
              <Text style={styles.satisfactionLabel}>Retention Rate</Text>
            </View>
          </View>
        </View>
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
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  metricCard: {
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
  metricHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  metricChange: {
    flexDirection: "row",
    alignItems: "center",
  },
  changeText: {
    fontSize: 12,
    color: ColorPalette.success,
    fontWeight: "600",
    marginLeft: 4,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.light.text,
    marginBottom: 4,
  },
  metricTitle: {
    fontSize: 14,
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
  },
  utilizationItem: {
    marginBottom: 16,
  },
  utilizationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  regionName: {
    fontSize: 16,
    fontWeight: "500",
    color: Colors.light.text,
  },
  utilizationPercent: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
  },
  utilizationBarContainer: {
    height: 8,
    backgroundColor: Colors.light.backgroundTertiary,
    borderRadius: 4,
    marginBottom: 4,
  },
  utilizationBar: {
    height: "100%",
    borderRadius: 4,
  },
  capacityText: {
    fontSize: 12,
    color: Colors.light.textMuted,
  },
  performanceGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  performanceCard: {
    width: "48%",
    backgroundColor: Colors.light.backgroundTertiary,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  performanceValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.light.text,
    marginBottom: 4,
  },
  performanceLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginBottom: 2,
  },
  performanceChange: {
    fontSize: 11,
    color: ColorPalette.success,
    fontWeight: "500",
  },
  satisfactionContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  satisfactionItem: {
    alignItems: "center",
  },
  satisfactionScore: {
    fontSize: 24,
    fontWeight: "bold",
    color: ColorPalette.primary,
    marginBottom: 4,
  },
  satisfactionLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    textAlign: "center",
  },
});