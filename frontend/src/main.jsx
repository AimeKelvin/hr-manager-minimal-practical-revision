import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./index.css";
import { api } from "./api/client";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import Posts from "./pages/Posts";
import Employees from "./pages/Employees";
import Users from "./pages/Users";
import EmployeeDashboard from "./pages/EmployeeDashboard";

function Protected({ user, role, children }) {
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/login" replace />;
  return children;
}

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadMe = async () => {
    try {
      const data = await api("/api/auth/me");
      setUser(data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadMe(); }, []);

  if (loading) {
    return <div className="min-h-screen grid place-items-center text-sm text-neutral-500">Loading HR system...</div>;
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to={user?.role === "admin" ? "/admin" : user?.role === "employee" ? "/employee" : "/login"} replace />} />
      <Route path="/login" element={<Login setUser={setUser} />} />
      <Route path="/admin" element={<Protected user={user} role="admin"><AdminDashboard user={user} setUser={setUser} /></Protected>} />
      <Route path="/admin/posts" element={<Protected user={user} role="admin"><Posts user={user} setUser={setUser} /></Protected>} />
      <Route path="/admin/employees" element={<Protected user={user} role="admin"><Employees user={user} setUser={setUser} /></Protected>} />
      <Route path="/admin/users" element={<Protected user={user} role="admin"><Users user={user} setUser={setUser} /></Protected>} />
      <Route path="/employee" element={<Protected user={user} role="employee"><EmployeeDashboard user={user} setUser={setUser} /></Protected>} />
    </Routes>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
