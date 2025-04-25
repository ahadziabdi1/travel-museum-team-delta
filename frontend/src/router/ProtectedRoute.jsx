// components/router/ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  selectIsAuthenticated,
  selectUserRole,
} from "@features/auth/AuthSlice";         // <-- make sure this path matches where your slice lives
export default function ProtectedRoute({ allowedRoles = [] }) {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const role = useSelector(selectUserRole);
  // 1) Not logged in?
  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }
  // 2) Logged in but role not allowed?
  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return <Navigate to="/signin" replace />;
  }
  // 3) OK—render child routes
  return <Outlet />;
}