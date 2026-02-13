import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const authAPI = {
  signup: (email, password, role) =>
    axios.post(`${API_BASE_URL}/auth/signup`, { email, password, role }),

  signin: (email, password) =>
    axios.post(`${API_BASE_URL}/auth/signin`, { email, password }),

  getCurrentUser: (token) =>
    axios.get(`${API_BASE_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    }),

  setToken: (token) => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      localStorage.setItem("authToken", token);
    } else {
      delete axios.defaults.headers.common["Authorization"];
      localStorage.removeItem("authToken");
    }
  },
};

// Initialize token if it exists
const token = localStorage.getItem("authToken");
if (token) {
  authAPI.setToken(token);
}

export default authAPI;
