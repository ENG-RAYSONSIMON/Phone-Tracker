import React, { useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { usePhotoContext } from "../../context/PhotoContext";
import { useDeviceContext } from "../../context/DeviceContext";

const CapturedImage = () => {
  const { photos, fetchPhotos, removePhoto, loading } = usePhotoContext();
  const { devices } = useDeviceContext();

  const deviceId = devices[0]?.deviceId;

  useEffect(() => {
    if (deviceId) {
      fetchPhotos(deviceId);
    }
  }, [deviceId]);

  const handleDelete = (photoId) => {
    Alert.alert("Delete Photo", "Confirm deleting photo...", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => removePhoto(photoId),
      },
    ]);
  };

  const handleRefresh = () => {
    if (deviceId) fetchPhotos(deviceId);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />

      <View style={styles.infoRow}>
        <Text style={styles.timestamp}>
          {new Date(item.capturedAt).toLocaleString()}
        </Text>

        <TouchableOpacity
          style={styles.trashButton}
          onPress={() => handleDelete(item._id)}
        >
          <Ionicons name="trash" size={20} color="red" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Intruder Photos</Text>
        <TouchableOpacity onPress={handleRefresh}>
          <Ionicons name="refresh" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Body */}
      {loading ? (
        <Text style={styles.loadingText}>Loading...</Text>
      ) : (
        <FlatList
          data={photos}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No intruder images found.</Text>
          }
        />
      )}
    </View>
  );
};

export default CapturedImage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 40,
    backgroundColor: "#f7f8fa",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  loadingText: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 16,
    color: "#777",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 16,
    color: "#999",
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    overflow: "hidden",
  },
  image: {
    width: "100%",
    aspectRatio: 3 / 4, // Maintain natural image shape
    resizeMode: "contain", // Show full image without cropping
    backgroundColor: "#000", // Gives contrast for transparent edges
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#f1f1f1",
  },
  timestamp: {
    fontSize: 13,
    color: "#555",
  },
  trashButton: {
    padding: 6,
  },
});

