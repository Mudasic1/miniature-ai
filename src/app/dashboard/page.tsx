import Link from "next/link";
import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/auth/session";

const sampleIssues = [
  { id: "PM-121", title: "Build issue detail drawer", status: "In Progress" },
  { id: "PM-126", title: "Validate AI output", status: "Review" },
  { id: "PM-132", title: "Generate Codex prompt", status: "Backlog" },
];

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-[#f8faf8] text-zinc-950">
      <header className="border-b border-zinc-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 font-semibold">
            <span className="flex size-9 items-center justify-center rounded bg-emerald-700 text-sm font-bold text-white">
              MJ
            </span>
            <span>Mini Jira AI</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-zinc-600 sm:inline">
              Signed in as {user.name}
            </span>
            <a
              href="/api/auth/logout"
              className="rounded border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 hover:border-zinc-500"
            >
              Sign out
            </a>
          </div>
        </nav>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="rounded border border-zinc-200 bg-white p-6">
          <p className="text-sm font-semibold text-emerald-700">Protected app</p>
          <h1 className="mt-3 text-3xl font-semibold">Welcome, {user.name}</h1>
          <p className="mt-3 max-w-2xl text-zinc-600">
            This dashboard is protected by an HTTP-only JWT session cookie. It is
            ready to become the authenticated mini Jira workspace.
          </p>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {sampleIssues.map((issue) => (
            <article key={issue.id} className="rounded border border-zinc-200 bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-zinc-500">{issue.id}</span>
                <span className="rounded bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                  {issue.status}
                </span>
              </div>
              <h2 className="mt-4 text-lg font-semibold">{issue.title}</h2>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
