const boardColumns = [
  {
    title: "Backlog",
    count: 8,
    items: [
      {
        id: "PM-104",
        title: "Turn onboarding notes into setup tasks",
        priority: "High",
        label: "AI draft",
      },
      {
        id: "PM-118",
        title: "Add acceptance criteria to vague tickets",
        priority: "Medium",
        label: "Grooming",
      },
    ],
  },
  {
    title: "In Progress",
    count: 5,
    items: [
      {
        id: "PM-121",
        title: "Build issue detail drawer and activity timeline",
        priority: "Urgent",
        label: "Frontend",
      },
      {
        id: "PM-126",
        title: "Validate AI output before issue creation",
        priority: "High",
        label: "Guardrails",
      },
    ],
  },
  {
    title: "Review",
    count: 3,
    items: [
      {
        id: "PM-132",
        title: "Generate Codex-ready prompts from tickets",
        priority: "High",
        label: "Agentic AI",
      },
    ],
  },
];

const features = [
  {
    title: "Kanban that stays focused",
    description:
      "Track backlog, active work, reviews, and done items without the workflow sprawl of enterprise Jira.",
  },
  {
    title: "AI issue drafting",
    description:
      "Paste rough product intent and get structured tickets with priorities, labels, subtasks, and acceptance criteria.",
  },
  {
    title: "Backlog grooming agents",
    description:
      "Find vague, duplicate, stale, oversized, or risky issues before they slow down the team.",
  },
  {
    title: "Engineering-ready prompts",
    description:
      "Convert a ticket into a Codex prompt with goal, context, constraints, expected output, and verification steps.",
  },
];

const workflowSteps = [
  "Capture product intent",
  "Generate structured issues",
  "Review and approve AI suggestions",
  "Move work through the board",
  "Summarize status and risks",
];

const metrics = [
  { value: "42%", label: "less grooming time" },
  { value: "3x", label: "faster ticket drafting" },
  { value: "0", label: "silent AI mutations" },
];

function PriorityPill({ priority }: { priority: string }) {
  const styles: Record<string, string> = {
    Urgent: "border-red-200 bg-red-50 text-red-700",
    High: "border-emerald-200 bg-emerald-50 text-emerald-700",
    Medium: "border-zinc-200 bg-zinc-50 text-zinc-700",
  };

  return (
    <span
      className={`rounded border px-2 py-1 text-xs font-medium ${
        styles[priority] ?? styles.Medium
      }`}
    >
      {priority}
    </span>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8faf8] text-zinc-950">
      <header className="border-b border-zinc-200 bg-white/90">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3 font-semibold">
            <span className="flex size-9 items-center justify-center rounded bg-emerald-700 text-sm font-bold text-white">
              MJ
            </span>
            <span>Mini Jira AI</span>
          </a>
          <div className="hidden items-center gap-7 text-sm font-medium text-zinc-600 md:flex">
            <a href="#features" className="hover:text-zinc-950">
              Features
            </a>
            <a href="#workflow" className="hover:text-zinc-950">
              Workflow
            </a>
            <a href="#security" className="hover:text-zinc-950">
              Guardrails
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a href="/login" className="hidden text-sm font-semibold text-zinc-700 hover:text-zinc-950 sm:inline">
              Sign in
            </a>
            <a
              href="/register"
              className="rounded border border-zinc-900 bg-zinc-950 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
            >
              Get started
            </a>
          </div>
        </nav>
      </header>

      <section id="top" className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-5 inline-flex rounded border border-emerald-200 bg-white px-3 py-1 text-sm font-semibold text-emerald-800">
              Agentic planning for small product teams
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] text-zinc-950 sm:text-6xl">
              Mini Jira that turns rough ideas into ready-to-build work.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-700">
              Plan projects, groom issues, and move tasks through a focused kanban board. AI drafts the work, your team approves every change.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/register"
                className="rounded bg-emerald-700 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-emerald-800"
              >
                Start planning
              </a>
              <a
                href="#features"
                className="rounded border border-zinc-300 bg-white px-5 py-3 text-center text-sm font-semibold text-zinc-900 hover:border-zinc-500"
              >
                See AI features
              </a>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              {metrics.map((metric) => (
                <div key={metric.label} className="border-l border-zinc-300 pl-4">
                  <p className="text-2xl font-semibold text-zinc-950">{metric.value}</p>
                  <p className="mt-1 text-sm text-zinc-600">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="demo" className="rounded border border-zinc-200 bg-white p-3 shadow-xl shadow-zinc-200/70">
            <div className="rounded border border-zinc-200 bg-[#fbfcfb]">
              <div className="flex flex-col gap-4 border-b border-zinc-200 p-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm font-medium text-emerald-700">Product Launch</p>
                  <h2 className="text-xl font-semibold text-zinc-950">AI-assisted delivery board</h2>
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-medium text-zinc-600">
                  <span className="rounded border border-zinc-200 bg-white px-3 py-2">
                    16 open issues
                  </span>
                  <span className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-800">
                    AI summary ready
                  </span>
                </div>
              </div>

              <div className="grid gap-3 p-4 lg:grid-cols-[1fr_1fr_1fr_0.85fr]">
                {boardColumns.map((column) => (
                  <section key={column.title} className="rounded border border-zinc-200 bg-zinc-50 p-3">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-zinc-800">{column.title}</h3>
                      <span className="rounded bg-white px-2 py-1 text-xs text-zinc-500">
                        {column.count}
                      </span>
                    </div>
                    <div className="space-y-3">
                      {column.items.map((item) => (
                        <article key={item.id} className="rounded border border-zinc-200 bg-white p-3">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-xs font-semibold text-zinc-500">{item.id}</span>
                            <PriorityPill priority={item.priority} />
                          </div>
                          <h4 className="mt-3 text-sm font-semibold leading-5 text-zinc-950">
                            {item.title}
                          </h4>
                          <div className="mt-3 flex items-center justify-between">
                            <span className="rounded bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                              {item.label}
                            </span>
                            <span className="size-6 rounded bg-zinc-900 text-center text-xs font-bold leading-6 text-white">
                              C
                            </span>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                ))}

                <aside className="rounded border border-emerald-200 bg-white p-4">
                  <p className="text-xs font-bold uppercase text-emerald-700">
                    Agent recommendation
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-zinc-950">
                    Split PM-121 before build starts
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">
                    The drawer ticket includes UI, API, activity events, and tests. Create three implementation tasks and one review checklist.
                  </p>
                  <div className="mt-4 space-y-2 text-sm">
                    <p className="rounded bg-emerald-50 p-2 text-emerald-800">
                      Draft subtasks
                    </p>
                    <p className="rounded bg-zinc-50 p-2 text-zinc-700">
                      Add acceptance criteria
                    </p>
                    <p className="rounded bg-zinc-50 p-2 text-zinc-700">
                      Generate Codex prompt
                    </p>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase text-emerald-700">Core product</p>
            <h2 className="mt-3 text-3xl font-semibold text-zinc-950 sm:text-4xl">
              Built for the work between idea and implementation.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article key={feature.title} className="rounded border border-zinc-200 bg-[#fbfcfb] p-5">
                <h3 className="text-lg font-semibold text-zinc-950">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.8fr_1fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase text-emerald-700">Workflow</p>
            <h2 className="mt-3 text-3xl font-semibold text-zinc-950 sm:text-4xl">
              AI assists the process. Humans approve the outcome.
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-700">
              Mini Jira AI keeps agent actions auditable. Suggestions are staged, schema-checked, and editable before they become project data.
            </p>
          </div>
          <ol className="grid gap-3">
            {workflowSteps.map((step, index) => (
              <li key={step} className="flex items-center gap-4 rounded border border-zinc-200 bg-white p-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded bg-zinc-950 text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <span className="font-medium text-zinc-800">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="security" className="bg-zinc-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase text-emerald-300">Guardrails</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Designed for controlled AI development.
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "AI suggestions require user approval",
                "Structured output is validated before save",
                "Agent context stays scoped to the active project",
                "Every agent run is stored for review",
              ].map((item) => (
                <div key={item} className="rounded border border-white/15 bg-white/5 p-4 text-sm leading-6 text-zinc-100">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Mini Jira AI. Lightweight project management for agent-assisted teams.</p>
          <a href="#top" className="font-semibold text-zinc-950">
            Back to top
          </a>
        </div>
      </footer>
    </main>
  );
}
