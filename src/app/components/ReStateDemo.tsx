"use client";

import { useAppState, useSelector } from "@/store";

export function ReStateDemo() {
  const [name, setName] = useAppState((state) => state.user.name);
  const [count, setCount] = useAppState((state) => state.user.count);
  const greeting = useSelector((s) =>
    s.user.count > 0 ? `Hello, ${s.user.name}!` : "Enter your name above.",
  );

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
        ReState demo
      </h2>
      <div className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm text-zinc-600 dark:text-zinc-400">
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
          />
        </label>
        <div className="flex items-center gap-4">
          <span className="text-sm text-zinc-600 dark:text-zinc-400">
            Count: {count}
          </span>
          <button
            type="button"
            onClick={() => setCount(count + 1)}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Increment
          </button>
        </div>
        <p className="text-zinc-700 dark:text-zinc-300">{greeting}</p>
      </div>
    </div>
  );
}
