// src/routes/PublicRoute.jsx
import { Navigate, Outlet } from "react-router-dom";

export default function PublicRoute({ redirectTo = "/chat" }) {
  const raw = localStorage.getItem("UserAuthData");
  let isAuthed = false;

  try {
    const parsed = raw ? JSON.parse(raw) : null;
    isAuthed = Boolean(parsed?.access_token);
  } catch (e) {
    console.error("Invalid UserAuthData in localStorage", e);
  }

  return isAuthed ? <Navigate to={redirectTo} replace /> : <Outlet />;
}
