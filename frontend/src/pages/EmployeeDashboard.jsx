import React from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";

export default function EmployeeDashboard({ user, setUser }) {
  const navigate = useNavigate();

  const logout = async () => {
    await api("/api/auth/logout", {
      method: "POST",
    });

    setUser(null);
    navigate("/login");
  };

  const value = (data) => data || "N/A";

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatMoney = (amount) => {
    if (!amount) return "N/A";
    return Number(amount).toLocaleString();
  };

  const InfoRow = ({ label, value }) => (
    <div className="flex items-start justify-between gap-6 border-b border-slate-100 py-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="max-w-[60%] text-right text-sm font-semibold text-[#222]">
        {value}
      </p>
    </div>
  );

  const InfoSection = ({ title, children }) => (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="mb-3 text-lg font-bold text-[#222]">{title}</h3>
      {children}
    </section>
  );

  const initials = `${user?.firstName?.[0] || ""}${user?.lastName?.[0] || ""}`;

  return (
    <div className="min-h-screen bg-[#f7f7f7] text-[#222]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-lg font-bold tracking-tight">
              MK Cars HR
            </h1>
            <p className="text-xs text-slate-500">
              Employee self-service profile
            </p>
          </div>

          <button
            onClick={logout}
            className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-[#222] transition hover:border-[#222]"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {/* HERO */}
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#222] text-2xl font-bold text-white">
                {initials || "E"}
              </div>

              <div>
                <p className="text-sm font-semibold text-blue-600">
                  Employee Profile
                </p>

                <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#222]">
                  {value(user.firstName)} {value(user.lastName)}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {value(user.position)} · {value(user.department)}
                </p>
              </div>
            </div>

            <span className="w-fit rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
              {value(user.status)}
            </span>
          </div>
        </section>

        {/* QUICK SUMMARY */}
        <section className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Employee ID</p>
            <p className="mt-2 text-xl font-bold text-[#222]">
              #{value(user.employeeId)}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Post</p>
            <p className="mt-2 text-xl font-bold text-[#222]">
              {value(user.postName)}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Monthly Salary</p>
            <p className="mt-2 text-xl font-bold text-[#222]">
              {formatMoney(user.salary)}
            </p>
          </div>
        </section>

        {/* FULL HR SHEET */}
        <section className="mt-6 grid gap-5 lg:grid-cols-2">
          <InfoSection title="Personal Information">
            <InfoRow label="First Name" value={value(user.firstName)} />
            <InfoRow label="Last Name" value={value(user.lastName)} />
            <InfoRow label="Gender" value={value(user.gender)} />
            <InfoRow
              label="Date of Birth"
              value={formatDate(user.dateOfBirth)}
            />
            <InfoRow label="Email" value={value(user.email)} />
            <InfoRow label="Phone Number" value={value(user.phone)} />
            <InfoRow label="Address" value={value(user.address)} />
          </InfoSection>

          <InfoSection title="Employment Information">
            <InfoRow label="Post" value={value(user.postName)} />
            <InfoRow label="Position" value={value(user.position)} />
            <InfoRow label="Department" value={value(user.department)} />
            <InfoRow label="Hire Date" value={formatDate(user.hireDate)} />
            <InfoRow label="Salary" value={formatMoney(user.salary)} />
            <InfoRow label="Status" value={value(user.status)} />
          </InfoSection>

          <InfoSection title="Account Information">
            <InfoRow label="Username" value={value(user.username)} />
            <InfoRow label="Role" value={value(user.role)} />
            <InfoRow
              label="Account Created"
              value={formatDate(user.userCreatedAt)}
            />
          </InfoSection>

          <InfoSection title="HR Record">
            <InfoRow label="Employee Record ID" value={value(user.employeeId)} />
            <InfoRow label="Post ID" value={value(user.postId)} />
            <InfoRow
              label="Record Created"
              value={formatDate(user.employeeCreatedAt)}
            />
          </InfoSection>
        </section>
      </main>
    </div>
  );
}