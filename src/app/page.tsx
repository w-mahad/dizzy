import { ReStateDemo } from "./components/ReStateDemo";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col items-center gap-12 px-6 py-16">
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Next.js + ReState
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            App state with hooks — simple and type-safe.
          </p>
        </div>
        <ReStateDemo />
      </main>
    </div>
  );
}
