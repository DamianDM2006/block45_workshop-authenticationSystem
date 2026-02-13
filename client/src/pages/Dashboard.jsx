import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import authAPI from "../api/auth";
import "./Dashboard.css";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("authToken");
        if (!token) {
          navigate("/signin");
          return;
        }
        const response = await authAPI.getCurrentUser(token);
        setUser(response.data);
      } catch (error) {
        console.error("Failed to fetch user:", error);
        navigate("/signin");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    authAPI.setToken(null);
    navigate("/signin");
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1>Welcome, {user?.role === "admin" ? "Admin" : "Customer"}!</h1>
        <div className="user-info">
          <p>
            <strong>Email:</strong> {user?.email}
          </p>
          <p>
            <strong>Role:</strong> {user?.role}
          </p>
          <p>
            <strong>Member Since:</strong>{" "}
            {new Date(user?.createdAt).toLocaleDateString()}
          </p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}
