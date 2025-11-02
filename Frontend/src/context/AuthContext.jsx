import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// Create Auth Context
const AuthContext = createContext();

// API Base URL
const API_URL = "http://localhost:5000/api/auth";

// Axios instance with default config
const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests if it exists
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  // Load user on mount if token exists
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");
      
      if (storedToken && storedUser) {
        try {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
          setLoading(false);
          // Verify token in background
          loadUser();
        } catch (err) {
          console.error("Failed to parse stored user:", err);
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    initAuth();
  }, []);

  // Register function
  const register = async (name, email, phone, password) => {
    try {
      setError(null);
      setLoading(true);

      const response = await axiosInstance.post("/register", {
        name,
        email,
        phone,
        password,
      });

      if (response.data.success) {
        // After successful registration, navigate to login
        navigate("/login");
        return {
          success: true,
          message: response.data.message,
        };
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Registration failed. Please try again.";
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Login function
  const login = async (email, password) => {
    try {
      setError(null);
      setLoading(true);

      const response = await axiosInstance.post("/login", { email, password });

      if (response.data.success) {
        const { token: newToken, user: newUser } = response.data;

        // Save token & user
        localStorage.setItem("token", newToken);
        localStorage.setItem("user", JSON.stringify(newUser));

        setToken(newToken);
        setUser(newUser);

        // Redirect to dashboard after login
        navigate("/dashboard");

        return {
          success: true,
          message: response.data.message,
          user: newUser,
        };
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Login failed. Please try again.";
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Load user data from /api/auth/me
  const loadUser = async () => {
    try {
      const response = await axiosInstance.get("/me");
      if (response.data.success) {
        setUser(response.data.user);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        return response.data.user;
      } else {
        // Only logout if verification fails
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
      }
    } catch (err) {
      console.error("Failed to load user:", err);
      // Only clear state, don't navigate
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setToken(null);
      setUser(null);
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    setError(null);
    navigate("/login");
  };

  // Update last visited page
  const updateLastVisitedPage = async (page) => {
    try {
      const response = await axiosInstance.put("/lastpage", {
        lastVisitedPage: page,
      });
      if (response.data.success) {
        setUser((prevUser) => ({
          ...prevUser,
          lastVisitedPage: page,
        }));
      }
    } catch (err) {
      console.error("Failed to update last visited page:", err);
    }
  };

  const value = {
    user,
    token,
    loading,
    error,
    register,
    login,
    logout,
    loadUser,
    updateLastVisitedPage,
    isAuthenticated: !!user && !!token,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
