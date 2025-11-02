import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { user, token } = useAuth();

  // Check if user is authenticated (has both token and user data)
  return token && user ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;
