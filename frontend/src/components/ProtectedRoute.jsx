import { Navigate, Outlet } from 'react-router-dom';

export default function ProtectedRoute() {
  // Check if the token exists in local storage
  const token = localStorage.getItem('token');

  // If no token, redirect to the login page
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If token exists, render the child components (the Dashboard)
  return <Outlet />;
}