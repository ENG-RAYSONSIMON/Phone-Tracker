import axios from 'axios';
import Constants from 'expo-constants'
import * as SecureStore from 'expo-secure-store';

const { API_BASE_URL } = Constants.expoConfig.extra;

//Authentication endpoint
const API_AUTH_URL = `${API_BASE_URL}/auth`;
//device manipulation endpoint
const API_DEV_URL = `${API_BASE_URL}/dev`;
//Photo manipulation endpoint
const API_PHOTO_URL = `${API_BASE_URL}/photo`;

//authentication api instance
export const authApi = axios.create({
    baseURL: API_AUTH_URL,
    headers: {
        'Content-Type': 'application/json',
    }
});

//device management api instance
const device_api = axios.create({
    baseURL: API_DEV_URL,
    headers: {
        'Content-Type': 'application/json',
    }
});
device_api.interceptors.request.use(async req => {
    const token = await SecureStore.getItemAsync('token');
    if (token) {
        req.headers.Authorization = 'JWT ' + token;
    }
    return req;
});
export const deviceApi = device_api;

//photo management api instance
const photo_api = axios.create({
    baseURL: API_PHOTO_URL,
    headers: { 'Content-Type': 'multipart/form-data' },
});
photo_api.interceptors.request.use(async req => {
    const token = await SecureStore.getItemAsync('token');
    if (token) req.headers.Authorization = 'JWT ' + token;
    return req;
});
export const photoApi = photo_api;