"use client";

import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const now = new Date();
  const hour = now.getHours();

  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const date = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 flex items-start justify-between">
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{date}</p>
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-gray-100">
          {greeting}, Art
        </h1>
      </div>
      <ThemeToggle />
    </header>
  );
}
