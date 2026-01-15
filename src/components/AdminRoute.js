// frontend/src/components/AdminRoute.js

import React from 'react';
import { useOutletContext, Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
  // Hum DashboardLayout se userProfile le rahe hain
  const context = useOutletContext();

  // Agar context ya profile load ho rahi hai, toh intezaar karein
  if (!context || !context.userProfile) {
    return <div>Loading user data...</div>;
  }

  // Agar user ka role 'admin' nahi hai, toh usse dashboard par wapis bhej dein
  if (context.userProfile.role !== 'admin') {
    return <Navigate to="/admin" />;
  }

  // Agar user admin hai, toh usse page dikhayein
  return children;
};

export default AdminRoute;