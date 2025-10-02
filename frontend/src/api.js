import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const fetchProducts = () => axios.get(`${API_URL}/products`);
export const placeOrder = (orderData) => axios.post(`${API_URL}/orders`, orderData);
