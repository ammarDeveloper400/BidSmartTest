// src/routes/ProtectedRoute.jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function ProtectedRoute({ redirectTo = "/signin" }) {
  const location = useLocation();

  const raw = localStorage.getItem("UserAuthData");
  let isAuthed = false;

  try {
    const parsed = raw ? JSON.parse(raw) : null;
    isAuthed = Boolean(parsed?.access_token);
  } catch (e) {
    console.error("Invalid UserAuthData in localStorage", e);
  }

  return isAuthed ? (
    <Outlet />
  ) : (
    <Navigate to={redirectTo} replace state={{ from: location }} />
  );
}
