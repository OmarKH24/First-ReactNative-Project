import axios from "axios";
import Config from "react-native-config";

const API_URL = Config.API_URL || "http://10.0.2.2:5000/api";
console.log("API_URL:", API_URL);

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  timeout: 2000,
});

export default {
  /** Products */
  getDiscounts: () => api.get("/products/discounted"),
  getLatest: () => api.get("/products/latest"),
  getProductsBySubcategorySlug: (slug) =>
    api.get(`/products/subcategory/${slug}`),
  getProductBySlug: (slug) => api.get(`/products/slug/${slug}`),

  /** Categories */
  getCategoriesWithSubcategoryInfo: () =>
    api.get("/getCategoriesWithSubcategoryInfo"),

  /** Orders */
  createOrder: (data) => api.post("/order", data),
  getUserOrders: () => api.get("/orders/my-orders"),

  /** Shipping */
  getAllCities: () => api.get("/all-cities"),
};
