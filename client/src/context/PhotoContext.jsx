import React, { createContext, useContext, useState } from "react";
import {
  uploadIntruderPhoto,
  getPhotosByDeviceId,
  deletePhotoById,
} from "../services/photo-services";

const PhotoContext = createContext();

export const PhotoProvider = ({ children }) => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchPhotos = async (deviceId) => {
    setLoading(true);
    try {
      const res = await getPhotosByDeviceId(deviceId);
      setPhotos(res.data); // make sure your API returns .data as an array
    } catch (error) {
      console.error("Failed to fetch photos:", error);
    } finally {
      setLoading(false);
    }
  };

  const uploadPhoto = async (imageData, deviceId) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("deviceId", deviceId);
      formData.append("photo", {
        uri: imageData.uri,
        type: "image/jpeg",
        name: "intruder.jpg",
      });

      await uploadIntruderPhoto(formData);
      await fetchPhotos(deviceId); // refresh after upload
    } catch (error) {
      console.error("Upload failed:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const removePhoto = async (photoId) => {
    try {
      await deletePhotoById(photoId);
      setPhotos((prev) => prev.filter((photo) => photo._id !== photoId));
    } catch (error) {
      console.error("Delete failed:", error);
      throw error;
    }
  };

  const logout = () => {
    setPhotos([]);
  };

  return (
    <PhotoContext.Provider
      value={{
        photos,
        loading,
        fetchPhotos,
        uploadPhoto,
        removePhoto,
        logout,
      }}
    >
      {children}
    </PhotoContext.Provider>
  );
};

export const usePhotoContext = () => useContext(PhotoContext);
