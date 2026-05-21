import React, { useEffect, useState } from "react";
import { api } from "../api/client";
import AdminLayout from "../layouts/AdminLayout";

const emptyForm = {
  PostID: "",
  FirstName: "",
  LastName: "",
  Gender: "Male",
  DateOfBirth: "",
  Email: "",
  PhoneNumber: "",
  Position: "",
  HireDate: "",
  Salary: "",
  Status: "Active",
  Department: "",
  Adress: ""
};

export default function Employees({ user, setUser }) {
  const [employees, setEmployees] = useState([]);
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const load = async () => {
    setEmployees(await api("/api/employees"));
    setPosts(await api("/api/posts"));
  };

  useEffect(() => {
    load();
  }, []);

  const setField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api("/api/employees", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setForm(emptyForm);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this employee? Their user account will also be deleted.")) return;

    await api(`/api/employees/${id}`, {
      method: "DELETE",
    });

    load();
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-4 focus:ring-green-100";

  return (
    <AdminLayout title="Employees" user={user} setUser={setUser}>
      <div className="space-y-6">
        {/* FORM */}
        <form
          onSubmit={submit}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="mb-5">
            <h2 className="text-xl font-bold text-[#222]">Add Employee</h2>
            <p className="mt-1 text-sm text-slate-500">
              Register a new employee record in the system.
            </p>
          </div>

          {error && (
            <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <input
              placeholder="First name"
              value={form.FirstName}
              onChange={(e) => setField("FirstName", e.target.value)}
              className={inputClass}
            />

            <input
              placeholder="Last name"
              value={form.LastName}
              onChange={(e) => setField("LastName", e.target.value)}
              className={inputClass}
            />

            <select
              value={form.Gender}
              onChange={(e) => setField("Gender", e.target.value)}
              className={inputClass}
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <input
              type="date"
              value={form.DateOfBirth}
              onChange={(e) => setField("DateOfBirth", e.target.value)}
              className={inputClass}
            />

            <input
              placeholder="Email"
              value={form.Email}
              onChange={(e) => setField("Email", e.target.value)}
              className={inputClass}
            />

            <input
              placeholder="Phone number"
              value={form.PhoneNumber}
              onChange={(e) => setField("PhoneNumber", e.target.value)}
              className={inputClass}
            />

            <select
              value={form.PostID}
              onChange={(e) => setField("PostID", e.target.value)}
              className={inputClass}
            >
              <option value="">Select post</option>
              {posts.map((p) => (
                <option key={p.PostID} value={p.PostID}>
                  {p.PostName}
                </option>
              ))}
            </select>

            <input
              placeholder="Position"
              value={form.Position}
              onChange={(e) => setField("Position", e.target.value)}
              className={inputClass}
            />

            <input
              type="date"
              value={form.HireDate}
              onChange={(e) => setField("HireDate", e.target.value)}
              className={inputClass}
            />

            <input
              type="number"
              placeholder="Salary"
              value={form.Salary}
              onChange={(e) => setField("Salary", e.target.value)}
              className={inputClass}
            />

            <select
              value={form.Status}
              onChange={(e) => setField("Status", e.target.value)}
              className={inputClass}
            >
              <option>Active</option>
              <option>Inactive</option>
              <option>On Leave</option>
              <option>Terminated</option>
            </select>

            <input
              placeholder="Department"
              value={form.Department}
              onChange={(e) => setField("Department", e.target.value)}
              className={inputClass}
            />

            <input
              placeholder="Address"
              value={form.Adress}
              onChange={(e) => setField("Adress", e.target.value)}
              className={`${inputClass} sm:col-span-2 lg:col-span-3`}
            />

            <button className="rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700">
              Save Employee
            </button>
          </div>
        </form>

        {/* TABLE */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#222]">Employee Records</h2>
              <p className="text-sm text-slate-500">
                {employees.length} employee{employees.length !== 1 ? "s" : ""} found
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1200px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Gender</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Post</th>
                  <th className="px-4 py-3">Position</th>
                  <th className="px-4 py-3">Department</th>
                  <th className="px-4 py-3">Salary</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Account</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.EmployeeID} className="border-t border-slate-100">
                    <td className="px-4 py-4 text-slate-500">{emp.EmployeeID}</td>

                    <td className="px-4 py-4 font-semibold text-[#222]">
                      {emp.FirstName} {emp.LastName}
                    </td>

                    <td className="px-4 py-4 text-slate-600">{emp.Gender}</td>
                    <td className="px-4 py-4 text-slate-600">{emp.Email}</td>
                    <td className="px-4 py-4 text-slate-600">{emp.PhoneNumber}</td>
                    <td className="px-4 py-4 text-slate-600">{emp.PostName}</td>
                    <td className="px-4 py-4 text-slate-600">{emp.Position}</td>
                    <td className="px-4 py-4 text-slate-600">{emp.Department}</td>

                    <td className="px-4 py-4 font-semibold text-[#222]">
                      {Number(emp.Salary || 0).toLocaleString()}
                    </td>

                    <td className="px-4 py-4">
                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                        {emp.Status}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          emp.HasAccount
                            ? "bg-green-50 text-green-700"
                            : "bg-yellow-50 text-yellow-700"
                        }`}
                      >
                        {emp.HasAccount ? "Created" : "No Account"}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-right">
                      <button
                        onClick={() => remove(emp.EmployeeID)}
                        className="rounded-xl bg-red-50 px-3 py-2 text-sm font-bold text-red-700 hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {employees.length === 0 && (
                  <tr>
                    <td colSpan="12" className="px-4 py-10 text-center text-slate-500">
                      No employees found.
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