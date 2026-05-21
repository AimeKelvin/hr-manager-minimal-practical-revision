import React from "react";

export default function Card({ title, value, note }) {
  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-slate-500">{title}</p>
        <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
      </div>
      <h2 className="mt-4 text-4xl font-black tracking-tight text-[#222222]">{value}</h2>
      {note && <p className="mt-2 text-sm leading-6 text-slate-500">{note}</p>}
    </div>
  );
}
