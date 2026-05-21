import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { api } from "../api/client";

const links = [
  { to: "/admin", label: "Dashboard" },
  { to: "/admin/posts", label: "Posts" },
  { to: "/admin/employees", label: "Employees" },
  { to: "/admin/users", label: "Users" },
];

export default function AdminLayout({ children, title, user, setUser }) {
  const location = useLocation();
  const navigate = useNavigate();

  const logout = async () => {
    await api("/api/auth/logout", {
      method: "POST",
    });

    setUser(null);
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#f7f7f7] text-[#222]">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#222]">
              {title}
            </h1>
            <p className="text-sm text-slate-500">
              MK Cars HR Management
            </p>
          </div>

          <nav className="flex items-center gap-2 overflow-x-auto">
            {links.map((link) => {
              const active = location.pathname === link.to;

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? "bg-[#222] text-white"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-[#222] hover:text-[#222]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <button
              onClick={logout}
              className="whitespace-nowrap rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              Logout
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
      

        {children}
      </main>
    </div>
  );
}