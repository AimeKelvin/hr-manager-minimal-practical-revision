import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";

export default function Login({ setUser }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "aimekelvin",
    password: "admin123",
    portal: "admin",
  });

  const [error, setError] = useState("");

  const isAdmin = form.portal === "admin";

  const theme = useMemo(() => {
    return isAdmin
      ? {
          text: "text-green-600",
          ring: "focus:border-green-600 focus:ring-green-100",
          button: "bg-green-600 hover:bg-green-700",
        }
      : {
          text: "text-blue-600",
          ring: "focus:border-blue-600 focus:ring-blue-100",
          button: "bg-blue-600 hover:bg-blue-700",
        };
  }, [isAdmin]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const data = await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setUser(data.user);
      navigate(data.user.role === "admin" ? "/admin" : "/employee");
    } catch (err) {
      setError(err.message);
    }
  };

  const inputClass = `w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:ring-4 ${theme.ring}`;

  return (
    <div className="grid h-screen overflow-hidden bg-[#f7f7f7] px-4 py-6 text-[#222]">
      <div className="m-auto grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.08)] lg:grid-cols-[0.95fr_1fr]">
        {/* IMAGE */}
        <section className="relative hidden min-h-[520px] overflow-hidden lg:block">
          <img
            src="https://i.pinimg.com/736x/d4/97/66/d49766f230592dfc799cfb687d5508bc.jpg"
            alt="Office workspace"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/35" />

          <div className="absolute left-7 top-7 rounded-full bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#222]">
            MK Cars HR
          </div>

          <div className="absolute bottom-7 left-7 right-7 text-white">
            <h1 className="max-w-sm text-4xl font-bold leading-tight tracking-tight">
              MK Cars HR Portal
            </h1>
            <p className="mt-3 max-w-sm text-sm leading-6 text-white/85">
              A clean workspace for HR access and employee self-service.
            </p>
          </div>
        </section>

        {/* FORM */}
        <section className="flex min-h-[520px] items-center justify-center px-6 py-8 sm:px-10">
          <div className="w-full max-w-sm">
            <div className="mb-7">
              <p className={`text-sm font-bold ${theme.text}`}>
                {isAdmin ? "HR Admin Portal" : "Employee Portal"}
              </p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                Welcome back
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Sign in to continue to your workspace.
              </p>
            </div>

            <div className="mb-5 grid grid-cols-2 rounded-2xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setForm({ ...form, portal: "admin" })}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  isAdmin
                    ? "bg-white text-[#222] shadow-sm"
                    : "text-slate-500 hover:text-[#222]"
                }`}
              >
                HR Admin
              </button>

              <button
                type="button"
                onClick={() => setForm({ ...form, portal: "employee" })}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  !isAdmin
                    ? "bg-white text-[#222] shadow-sm"
                    : "text-slate-500 hover:text-[#222]"
                }`}
              >
                Employee
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={submit} className="space-y-3">
              <div>
                <label className="mb-1.5 block text-sm font-semibold">
                  Username
                </label>

                <input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <button
                className={`w-full rounded-2xl px-5 py-3 text-sm font-bold text-white transition ${theme.button}`}
              >
                Sign in
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-slate-400">
              MK Cars HR Management System
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}