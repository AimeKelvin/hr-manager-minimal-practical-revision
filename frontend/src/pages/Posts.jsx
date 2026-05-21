import React, { useEffect, useState } from "react";
import { api } from "../api/client";
import AdminLayout from "../layouts/AdminLayout";

export default function Posts({ user, setUser }) {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ PostName: "" });
  const [error, setError] = useState("");

  const load = async () => {
    setPosts(await api("/api/posts"));
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api("/api/posts", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setForm({ PostName: "" });
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this post?")) return;

    try {
      await api(`/api/posts/${id}`, {
        method: "DELETE",
      });

      load();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <AdminLayout title="Posts" user={user} setUser={setUser}>
      <div className="space-y-6">
        {/* FORM */}
        <form
          onSubmit={submit}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="mb-5">
            <h2 className="text-xl font-bold text-[#222]">Add Post</h2>
            <p className="mt-1 text-sm text-slate-500">
              Create job posts used when registering employees.
            </p>
          </div>

          {error && (
            <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
            <input
              placeholder="Post name"
              value={form.PostName}
              onChange={(e) => setForm({ PostName: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-4 focus:ring-green-100"
            />

            <button className="rounded-xl bg-green-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-700">
              Save Post
            </button>
          </div>
        </form>

        {/* TABLE */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#222]">Available Posts</h2>
              <p className="text-sm text-slate-500">
                {posts.length} post{posts.length !== 1 ? "s" : ""} found
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Post Name</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {posts.map((p) => (
                  <tr key={p.PostID} className="border-t border-slate-100">
                    <td className="px-4 py-4 font-medium text-slate-500">
                      {p.PostID}
                    </td>

                    <td className="px-4 py-4 font-semibold text-[#222]">
                      {p.PostName}
                    </td>

                    <td className="px-4 py-4 text-right">
                      <button
                        onClick={() => remove(p.PostID)}
                        className="rounded-xl bg-red-50 px-3 py-2 text-sm font-bold text-red-700 hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {posts.length === 0 && (
                  <tr>
                    <td colSpan="3" className="px-4 py-10 text-center text-slate-500">
                      No posts found.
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