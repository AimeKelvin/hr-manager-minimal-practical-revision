import React, { useEffect, useState } from "react";
import { api } from "../api/client";
import AdminLayout from "../layouts/AdminLayout";

export default function Users({ user, setUser }) {
  const [users, setUsers] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    UserName: "",
    Password: "",
    EmployeeID: "",
  });
  const [error, setError] = useState("");

  const load = async () => {
    setUsers(await api("/api/users"));
    setEmployees(await api("/api/employees"));
  };

  useEffect(() => {
    load();
  }, []);

  const employeesWithoutAccount = employees.filter((e) => !e.HasAccount);

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api("/api/users", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setForm({
        UserName: "",
        Password: "",
        EmployeeID: "",
      });

      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this user account?")) return;

    await api(`/api/users/${id}`, {
      method: "DELETE",
    });

    load();
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-4 focus:ring-green-100";

  return (
    <AdminLayout title="Employee Users" user={user} setUser={setUser}>
      <div className="space-y-6">
        {/* FORM */}
        <form
          onSubmit={submit}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="mb-5">
            <h2 className="text-xl font-bold text-[#222]">
              Create Employee Account
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Create login credentials for employees who do not have accounts yet.
            </p>
          </div>

          {error && (
            <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </p>
          )}

          <div className="grid gap-4 md:grid-cols-[1.5fr_1fr_1fr_auto]">
            <select
              value={form.EmployeeID}
              onChange={(e) =>
                setForm({ ...form, EmployeeID: e.target.value })
              }
              className={inputClass}
            >
              <option value="">Select Employee</option>
              {employeesWithoutAccount.map((e) => (
                <option key={e.EmployeeID} value={e.EmployeeID}>
                  {e.FirstName} {e.LastName} — {e.PostName}
                </option>
              ))}
            </select>

            <input
              placeholder="Username"
              value={form.UserName}
              onChange={(e) =>
                setForm({ ...form, UserName: e.target.value })
              }
              className={inputClass}
            />

            <input
              type="password"
              placeholder="Password"
              value={form.Password}
              onChange={(e) =>
                setForm({ ...form, Password: e.target.value })
              }
              className={inputClass}
            />

            <button className="rounded-xl bg-green-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-700">
              Create
            </button>
          </div>
        </form>

        {/* TABLE */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#222]">
                Employee Accounts
              </h2>
              <p className="text-sm text-slate-500">
                {users.length} account{users.length !== 1 ? "s" : ""} found
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Username</th>
                  <th className="px-4 py-3">Employee</th>
                  <th className="px-4 py-3">Post</th>
                  <th className="px-4 py-3">Department</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map((u) => (
                  <tr key={u.UserID} className="border-t border-slate-100">
                    <td className="px-4 py-4 text-slate-500">{u.UserID}</td>

                    <td className="px-4 py-4 font-semibold text-[#222]">
                      {u.UserName}
                    </td>

                    <td className="px-4 py-4 text-slate-600">{u.FullName}</td>
                    <td className="px-4 py-4 text-slate-600">{u.PostName}</td>
                    <td className="px-4 py-4 text-slate-600">
                      {u.Department}
                    </td>

                    <td className="px-4 py-4 text-right">
                      <button
                        onClick={() => remove(u.UserID)}
                        className="rounded-xl bg-red-50 px-3 py-2 text-sm font-bold text-red-700 hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {users.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-4 py-10 text-center text-slate-500"
                    >
                      No employee user accounts found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}