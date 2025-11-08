import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Truck } from "lucide-react-native";
import Colors, { Colors as ColorPalette } from "@/constants/colors";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Page Not Found" }} />
      <View style={styles.container}>
        <Truck size={64} color={ColorPalette.primary} style={styles.icon} />
        <Text style={styles.title}>Route Not Found</Text>
        <Text style={styles.subtitle}>This logistics route doesn&apos;t exist in our network.</Text>

        <Link href="/(tabs)/dashboard" style={styles.link}>
          <Text style={styles.linkText}>Return to Dashboard</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: Colors.light.backgroundSecondary,
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.light.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    textAlign: "center",
    marginBottom: 32,
  },
  link: {
    backgroundColor: ColorPalette.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  linkText: {
    fontSize: 16,
    color: Colors.light.background,
    fontWeight: "600",
  },
});