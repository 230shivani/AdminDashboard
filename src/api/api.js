import axios from "axios";

const API = axios.create({
  baseURL: "https://dummyjson.com", // replace with your backend URL
});

// Get dashboard stats
export const getDashboardStats = () =>
  API.get("/posts?limit=4");

// Get table data
export const getTableData = () =>
  API.get("/users?limit=5");

// Get activities
export const getActivities = () =>
  API.get("/products?limit=3");
