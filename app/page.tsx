"use client";

import { useTheme } from "next-themes";

export default function Page() {
  const { resolvedTheme, setTheme } = useTheme();
  const toggleTheme = () =>
    setTheme(resolvedTheme === "dark" ? "light" : "dark");

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center overflow-x-hidden px-6 py-16">
      <section className="grid w-full gap-4 rounded-xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-sm">
        <p className="text-sm font-medium text-[var(--primary)]">PowerKit foundation</p>
        <h1 className="text-4xl font-semibold tracking-tight">Next.js, ready to build.</h1>
        <p className="max-w-xl text-[var(--muted-foreground)]">
          A minimal App Router foundation with PowerKit-ready tokens and theme support.
        </p>
        <button
          type="button"
          onClick={toggleTheme}
          className="w-fit rounded-md border border-[var(--border)] px-4 py-2 text-sm"
        >
          Use {resolvedTheme === "dark" ? "light" : "dark"} theme
        </button>
      </section>
    </main>
  );
}
