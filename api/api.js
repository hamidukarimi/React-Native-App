import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = "http://10.74.113.196:5000/api";

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Attach token to every request
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem("token");

      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (err) {
      console.log("Error reading token:", err);
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
