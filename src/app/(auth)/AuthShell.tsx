import Link from "next/link";
import { Suspense } from "react";

import { AuthForm } from "@/app/(auth)/AuthForm";

type AuthShellProps = {
  mode: "login" | "register";
};

export function AuthShell({ mode }: AuthShellProps) {
  const isRegister = mode === "register";

  return (
    <main className="min-h-screen bg-[#f8faf8] px-5 py-8 text-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:min-h-[calc(100vh-4rem)] lg:flex-row lg:items-center">
        <section className="flex-1">
          <Link href="/" className="inline-flex items-center gap-3 font-semibold">
            <span className="flex size-9 items-center justify-center rounded bg-emerald-700 text-sm font-bold text-white">
              MJ
            </span>
            <span>Mini Jira AI</span>
          </Link>
          <h1 className="mt-10 max-w-xl text-4xl font-semibold leading-tight sm:text-5xl">
            {isRegister
              ? "Create an account to plan with AI guardrails."
              : "Sign in to your AI-assisted project board."}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-700">
            Manage kanban work, generate structured issues, and keep every agent
            suggestion auditable before it becomes project data.
          </p>
          <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-3">
            {["JWT sessions", "MongoDB users", "Google OAuth"].map((item) => (
              <div key={item} className="rounded border border-zinc-200 bg-white p-4 text-sm font-medium">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="w-full max-w-md rounded border border-zinc-200 bg-white p-6 shadow-xl shadow-zinc-200/70">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">
              {isRegister ? "Create account" : "Welcome back"}
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              {isRegister
                ? "Use email and password or continue with Google."
                : "Use your credentials or Google account."}
            </p>
          </div>

          <a
            href="/api/auth/google"
            className="flex w-full items-center justify-center rounded border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 hover:border-zinc-500"
          >
            Continue with Google
          </a>

          <div className="my-5 flex items-center gap-3 text-xs uppercase text-zinc-500">
            <span className="h-px flex-1 bg-zinc-200" />
            or
            <span className="h-px flex-1 bg-zinc-200" />
          </div>

          <Suspense>
            <AuthForm mode={mode} />
          </Suspense>

          <p className="mt-6 text-center text-sm text-zinc-600">
            {isRegister ? "Already have an account?" : "New to Mini Jira AI?"}{" "}
            <Link
              href={isRegister ? "/login" : "/register"}
              className="font-semibold text-emerald-700 hover:text-emerald-800"
            >
              {isRegister ? "Sign in" : "Create an account"}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
