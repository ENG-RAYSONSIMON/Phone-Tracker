import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as MediaLibrary from "expo-media-library";
import Ionicons from "react-native-vector-icons/Ionicons";
import { usePhotoContext } from "../../context/PhotoContext";
import { useDeviceContext } from "../../context/DeviceContext";
import { LinearGradient } from "expo-linear-gradient";

export default function LockScreen({ navigation }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(null);
  const [savedPin] = useState("1234"); // fake saved PIN
  const [mediaPermission, setMediaPermission] = useState(false);
  const cameraRef = useRef(null);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();

  const { uploadPhoto } = usePhotoContext();
  const { devices } = useDeviceContext();
  const deviceId = devices[0]?.deviceId;

  useEffect(() => {
    (async () => {
      await requestCameraPermission();
      const { status } = await MediaLibrary.requestPermissionsAsync();
      setMediaPermission(status === "granted");
    })();
  }, []);

  const handleLogin = async () => {
    if (pin === savedPin) {
      Alert.alert("✅ Access Granted");
      setError(null);
    } else {
      setPin("");
      setError("Wrong PIN");

      if (cameraRef.current) {
        try {
          const photo = await cameraRef.current.takePictureAsync({
            quality: 0.5,
          });

          if (mediaPermission) {
            await MediaLibrary.saveToLibraryAsync(photo.uri);
          }

          const formData = new FormData();
          formData.append("deviceId", deviceId);
          formData.append("photo", {
            uri: photo.uri,
            type: "image/jpeg",
            name: "intruder.jpg",
          });

          await uploadPhoto(photo, deviceId);
        } catch (err) {
          console.error("Photo capture/upload error:", err);
          Alert.alert("Error capturing intruder.");
        }
      }
    }
  };

  return (
    <LinearGradient
      colors={["#0f0c29", "#302b63", "#24243e"]}
      style={styles.container}
    >
      <TouchableOpacity
        style={styles.menuIcon}
        onPress={() => navigation.navigate("Drawer")}
      >
        <Ionicons name="arrow-back" size={15} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.label}>Enter PIN:</Text>
      <Text style={styles.error}>{error}</Text>

      <TextInput
        style={styles.input}
        secureTextEntry
        keyboardType="numeric"
        value={pin}
        onChangeText={setPin}
        returnKeyType="done"
        onSubmitEditing={handleLogin}
      />

      <CameraView
        ref={cameraRef}
        style={styles.hiddenCamera}
        facing="front"
        enableZoomGesture={false}
        enablePinchZoom={false}
        isActive={true}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  label: {
    fontSize: 20,
    marginBottom: 10,
    color: "#fff",
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    fontSize: 18,
    marginBottom: 20,
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  hiddenCamera: {
    position: "absolute",
    width: 1,
    height: 1,
    top: -100,
    left: -100,
    opacity: 0,
  },
  error: {
    color: "#ff6b6b",
    fontSize: 14,
    marginBottom: 10,
    textAlign: "center",
  },
  menuIcon: {
    position: "absolute",
    top: 40,
    left: 20,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 8,
    borderRadius: 30,
  },
});