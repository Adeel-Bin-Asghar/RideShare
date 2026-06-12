// src/services/authService.js
import axios from "axios";

const API_URL = "http://localhost:5000/api/auth"; // Your backend URL

export const signup = async (userData) => {
  const res = await axios.post(`${API_URL}/signup`, userData);
  if (res.data.token) {
    localStorage.setItem("user", JSON.stringify(res.data));
  }
  return res.data;
};

export const login = async (userData) => {
  const res = await axios.post(`${API_URL}/login`, userData);
  if (res.data.token) {
    localStorage.setItem("user", JSON.stringify(res.data));
  }
  return res.data;
};

export const logout = () => {
  localStorage.removeItem("user");
};

// This utility fetches the logged-in user from localStorage
export const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch (err) {
    console.error("Error parsing user from localStorage", err);
    return null;
  }
};

