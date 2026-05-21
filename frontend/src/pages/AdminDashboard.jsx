import React, { useEffect, useMemo, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { api } from "../api/client";

export default function AdminDashboard({ user, setUser }) {
  const [employees, setEmployees] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState("All");

  useEffect(() => {
    const load = async () => {
      const data = await api("/api/employees");
      setEmployees(data);
    };

    load();
  }, []);

  const departments = useMemo(() => {
    const uniqueDepartments = employees
      .map((emp) => emp.Department)
      .filter(Boolean);

    return ["All", ...new Set(uniqueDepartments)];
  }, [employees]);

  const filteredEmployees = useMemo(() => {
    if (selectedDepartment === "All") return employees;

    return employees.filter(
      (emp) => emp.Department === selectedDepartment
    );
  }, [employees, selectedDepartment]);

  const employeesByDepartment = useMemo(() => {
    return filteredEmployees.reduce((groups, emp) => {
      const department = emp.Department || "No Department";

      if (!groups[department]) {
        groups[department] = [];
      }

      groups[department].push(emp);
      return groups;
    }, {});
  }, [filteredEmployees]);

  return (
    <AdminLayout title="Dashboard" user={user} setUser={setUser}>
      <div className="space-y-6">
        {/* TOP HEADER */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[#222]">
                Employee Departments
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View employees grouped by department.
              </p>
            </div>

            <div className="w-full md:w-72">
              <label className="mb-2 block text-sm font-semibold text-[#222]">
                Filter by department
              </label>

              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-4 focus:ring-green-100"
              >
                {departments.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* DEPARTMENT LIST */}
        <section className="grid gap-4">
          {Object.entries(employeesByDepartment).map(([department, list]) => (
            <div
              key={department}
              className="rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-slate-100 p-5">
                <div>
                  <h3 className="text-lg font-bold text-[#222]">
                    {department}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {list.length} employee{list.length !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {list.map((emp) => (
                  <div
                    key={emp.EmployeeID}
                    className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-5 lg:items-center"
                  >
                    <div>
                      <p className="font-semibold text-[#222]">
                        {emp.FirstName} {emp.LastName}
                      </p>
                      <p className="text-sm text-slate-500">
                        ID: {emp.EmployeeID}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase text-slate-400">
                        Post
                      </p>
                      <p className="text-sm text-slate-600">
                        {emp.PostName || "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase text-slate-400">
                        Position
                      </p>
                      <p className="text-sm text-slate-600">
                        {emp.Position || "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase text-slate-400">
                        Phone
                      </p>
                      <p className="text-sm text-slate-600">
                        {emp.PhoneNumber || "N/A"}
                      </p>
                    </div>

                    <div className="lg:text-right">
                      <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                        {emp.Status || "Unknown"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {filteredEmployees.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <h3 className="text-lg font-bold text-[#222]">
                No employees found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                No employee records match this department.
              </p>
            </div>
          )}
        </section>
      </div>
    </AdminLayout>
  );
}