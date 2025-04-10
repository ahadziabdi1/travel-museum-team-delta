// components/router/ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectIsAuthenticated, selectUserRole } from "@features/auth/AuthSelectors";

export default function ProtectedRoute({ allowedRoles }) {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const role = useSelector(selectUserRole);

  if (!isAuthenticated || !allowedRoles.includes(role)) {
    return <Navigate to="/signin" />;
  }

  return <Outlet />;
}
