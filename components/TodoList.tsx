"use client";

import { useState, useEffect, KeyboardEvent } from "react";
import { supabase } from "@/lib/supabase";

interface Task {
  id: string;
  text: string;
  completed: boolean;
  created_at: string;
}

interface TodoListProps {
  userId: string;
}

export default function TodoList({ userId }: TodoListProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTasks() {
      const { data } = await supabase
        .from("todos")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: true });
      if (data) setTasks(data);
      setLoading(false);
    }
    fetchTasks();
  }, [userId]);

  async function addTask() {
    const text = input.trim();
    if (!text) return;
    setInput("");
    const { data } = await supabase
      .from("todos")
      .insert({ text, user_id: userId })
      .select()
      .single();
    if (data) setTasks((prev) => [...prev, data]);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") addTask();
  }

  async function toggleTask(task: Task) {
    const { data } = await supabase
      .from("todos")
      .update({ completed: !task.completed })
      .eq("id", task.id)
      .select()
      .single();
    if (data) setTasks((prev) => prev.map((t) => (t.id === task.id ? data : t)));
  }

  async function deleteTask(id: string) {
    await supabase.from("todos").delete().eq("id", id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">To-do</h2>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Add a task and press Enter…"
        className="w-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg px-4 py-2 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
      />

      {loading ? (
        <p className="text-sm text-gray-400 dark:text-gray-500">Loading…</p>
      ) : tasks.length === 0 ? (
        <p className="text-sm text-gray-400 dark:text-gray-500">No tasks yet.</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li key={task.id} className="flex items-center gap-3 group">
              <button
                onClick={() => toggleTask(task)}
                className="flex-1 text-left text-sm"
              >
                <span
                  className={
                    task.completed
                      ? "line-through text-gray-400 dark:text-gray-600"
                      : "text-gray-800 dark:text-gray-200"
                  }
                >
                  {task.text}
                </span>
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-gray-300 dark:text-gray-600 hover:text-red-400 transition-colors text-lg leading-none"
                aria-label="Delete task"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
