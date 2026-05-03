"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

interface NotesProps {
  userId: string;
}

export default function Notes({ userId }: NotesProps) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNote() {
      const { data } = await supabase
        .from("notes")
        .select("content")
        .eq("user_id", userId)
        .single();
      if (data) setContent(data.content);
      setLoading(false);
    }
    fetchNote();
  }, [userId]);

  async function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    const value = e.target.value;
    setContent(value);
    await supabase.from("notes").upsert(
      { user_id: userId, content: value, updated_at: new Date().toISOString() },
      { onConflict: "user_id" }
    );
  }

  return (
    <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Notes</h2>
      {loading ? (
        <p className="text-sm text-gray-400 dark:text-gray-500">Loading…</p>
      ) : (
        <textarea
          value={content}
          onChange={handleChange}
          placeholder="Write anything…"
          rows={8}
          className="w-full resize-none border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg px-4 py-2 text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      )}
    </section>
  );
}
