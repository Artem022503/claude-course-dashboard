"use client";

import { useState, useEffect, KeyboardEvent } from "react";

const STORAGE_KEY = "dashboard-todos";

interface Task {
  id: string;
  text: string;
  done: boolean;
}

export default function TodoList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  function saveTasks(next: Task[]) {
    setTasks(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function addTask() {
    const text = input.trim();
    if (!text) return;
    saveTasks([...tasks, { id: crypto.randomUUID(), text, done: false }]);
    setInput("");
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") addTask();
  }

  function toggleTask(id: string) {
    saveTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTask(id: string) {
    saveTasks(tasks.filter((t) => t.id !== id));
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

      {tasks.length === 0 ? (
        <p className="text-sm text-gray-400 dark:text-gray-500">No tasks yet.</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li key={task.id} className="flex items-center gap-3 group">
              <button
                onClick={() => toggleTask(task.id)}
                className="flex-1 text-left text-sm"
              >
                <span
                  className={
                    task.done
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
