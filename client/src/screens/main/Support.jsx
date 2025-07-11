import React from "react";
import { Text, StyleSheet, ScrollView } from "react-native";

export default function Support() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>🔧 Support & Help Center</Text>

      <Text style={styles.sectionTitle}>👤 1. Account Help</Text>
      <Text style={styles.itemTitle}>• How do I register?</Text>
      <Text style={styles.itemText}>
        Tap on “Sign Up” and fill in your name, email, and password to create an account.
      </Text>
      <Text style={styles.itemTitle}>• Can't log in?</Text>
      <Text style={styles.itemText}>
        Double-check your credentials. If the issue persists, contact support at support@trackrapp.com.
      </Text>

      <Text style={styles.sectionTitle}>📱 2. Device Registration</Text>
      <Text style={styles.itemTitle}>• How do I register my phone?</Text>
      <Text style={styles.itemText}>
        After logging in, navigate to the "Device Management" screen and tap “Register Device”. Your phone’s ID and name will be saved.
      </Text>
      <Text style={styles.itemTitle}>• Device not showing?</Text>
      <Text style={styles.itemText}>
        Try refreshing the list. Ensure location permissions are granted and your internet connection is stable.
      </Text>

      <Text style={styles.sectionTitle}>🛰️ 3. Real-Time Tracking</Text>
      <Text style={styles.itemTitle}>• How can I track a lost phone?</Text>
      <Text style={styles.itemText}>
        Sign in from another device. Tap the registered phone to view its location in real-time on the map.
      </Text>
      <Text style={styles.itemTitle}>• Location not updating?</Text>
      <Text style={styles.itemText}>
        Ensure GPS and internet are enabled on the lost phone. Keep the app running in the background.
      </Text>

      <Text style={styles.sectionTitle}>📸 4. Intruder Detection</Text>
      <Text style={styles.itemTitle}>• What is the Fake Lock Screen?</Text>
      <Text style={styles.itemText}>
        A hidden screen that looks like a phone PIN screen. If someone enters the wrong PIN, the front camera captures a photo of them.
      </Text>
      <Text style={styles.itemTitle}>• Where are intruder photos saved?</Text>
      <Text style={styles.itemText}>
        Captured photos are securely uploaded to Cloudinary and can be viewed from the "Captured Images" screen in your account.
      </Text>
      <Text style={styles.itemTitle}>• Can I delete a photo?</Text>
      <Text style={styles.itemText}>
        Yes. Tap the trash icon below a photo to delete it from both the app and the cloud.
      </Text>

      <Text style={styles.sectionTitle}>🔐 5. Security</Text>
      <Text style={styles.itemText}>
        All communication is protected using JWT and HTTPS. Images are securely stored using Cloudinary. Your data is safe.
      </Text>

      <Text style={styles.sectionTitle}>📩 Need More Help?</Text>
      <Text style={styles.itemText}>
        Email: raysonsimon56@gmail.com
        {"\n"}Website: www.trackrapp.com/support
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    padding: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0066cc",
    marginBottom: 20,
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#444",
    marginTop: 20,
    marginBottom: 10,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#222",
    marginTop: 8,
  },
  itemText: {
    fontSize: 15,
    color: "#555",
    marginLeft: 10,
    marginBottom: 5,
  },
});
