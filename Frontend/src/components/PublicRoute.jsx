import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PublicRoute = ({ children }) => {
  const { user, token } = useAuth();

  // If user is already authenticated, redirect to dashboard
  return token && user ? <Navigate to="/dashboard" replace /> : children;
};

export default PublicRoute;
