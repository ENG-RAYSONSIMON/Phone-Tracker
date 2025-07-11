import { photoApi } from "./api-client";

export const uploadIntruderPhoto = (formData) => {
  return photoApi.post('/', formData); // POST /photo/
};

export const getPhotosByDeviceId = (deviceId) => {
  return photoApi.get(`/${deviceId}`); // GET /photo/:deviceId
};

export const deletePhotoById = (photoId) => {
  return photoApi.delete(`/${photoId}`); // DELETE /photo/:id
};
