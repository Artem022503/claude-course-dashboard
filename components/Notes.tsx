"use client";

import { useState, useEffect } from "react";

const STORAGE_KEY = "dashboard-notes";

export default function Notes() {
  const [value, setValue] = useState("");

  useEffect(() => {
    setValue(localStorage.getItem(STORAGE_KEY) ?? "");
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setValue(e.target.value);
    localStorage.setItem(STORAGE_KEY, e.target.value);
  }

  return (
    <section className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Notes</h2>
      <textarea
        value={value}
        onChange={handleChange}
        placeholder="Write anything…"
        rows={8}
        className="w-full resize-none border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </section>
  );
}
