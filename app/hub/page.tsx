import Link from "next/link";
import { redirect } from "next/navigation";
import { getHubUser } from "../../lib/hub/auth";
import { createClient } from "../../lib/supabase/server";

function greeting(name: string) {
  return name.trim().split(/\s+/)[0] || "there";
}

type Tile = {
  label: string;
  value: number | string;
  description: string;
  href: string;
  icon: string;
};

function MetricCard({ item }: { item: Tile }) {
  return (
    <Link href={item.href} className="group rounded-2xl border border-[#E5DDD5] bg-white p-5 shadow-[0_4px_24px_rgba(47,39,31,0.03)] transition hover:-translate-y-0.5 hover:border-[#5574A2] hover:shadow-md sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#68605B]">{item.label}</span>
        <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2F4F9] text-xl text-[#385E9D]">{item.icon}</span>
      </div>
      <p className="mt-5 text-4xl font-semibold tracking-tight text-[#29231F]">{item.value}</p>
      <p className="mt-2 text-xs leading-5 text-[#756D67]">{item.description}</p>
      <p className="mt-5 text-xs font-semibold text-[#385E9D] group-hover:underline">Open section →</p>
    </Link>
  );
}

export default async function HubDashboardPage() {
  const context = await getHubUser();
  const role = context.profile.role;
  const name = greeting(context.profile.fullName);
  const isAdmin = role === "admin";
  const isResearchLeader = isAdmin || role === "research_manager";
  const isLabLeader = isAdmin || role === "lab_manager";

  // A student with a linked research record goes to their own workspace.
  if (role === "student" && context.studentId) {
    redirect(`/hub/students/${context.studentId}`);
  }

  const supabase = await createClient();
  const [studentsResult, profilesResult, projectsResult, instrumentsResult, chemicalsResult, consumablesResult] =
    await Promise.all([
      isResearchLeader
        ? supabase.from("students").select("id, user_id, archived_at")
        : Promise.resolve({ data: [], error: null }),
      isResearchLeader
        ? supabase.from("profiles").select("id, is_active, onboarding_complete")
        : Promise.resolve({ data: [], error: null }),
      isResearchLeader
        ? supabase.from("research_workstreams").select("id, status")
        : Promise.resolve({ data: [], error: null }),
      supabase.from("instruments").select("id, status"),
      supabase.from("chemicals").select("id, status"),
      supabase.from("consumables").select("id, status"),
    ]);

  const dataErrors = [studentsResult, profilesResult, projectsResult, instrumentsResult, chemicalsResult, consumablesResult]
    .some((result) => Boolean(result.error));

  const students = studentsResult.data ?? [];
  const profiles = profilesResult.data ?? [];
  const validUserIds = new Set(
    profiles.filter((p) => p.is_active && p.onboarding_complete).map((p) => p.id)
  );
  const activeResearchers = students.filter(
    (s) => !s.archived_at && !!s.user_id && validUserIds.has(s.user_id)
  ).length;
  const pendingResearchers = students.filter(
    (s) => !s.archived_at && (!s.user_id || !validUserIds.has(s.user_id))
  ).length;
  const projects = projectsResult.data ?? [];
  const activeProjects = projects.filter((p) => !["Completed", "On Hold"].includes(p.status ?? "")).length;
  const instruments = instrumentsResult.data ?? [];
  const supplies = [...(chemicalsResult.data ?? []), ...(consumablesResult.data ?? [])];
  const lowStock = supplies.filter((x) => ["Low Stock", "Reorder", "Out of Stock"].includes(x.status ?? "")).length;
  const availableInstruments = instruments.filter((x) => x.status === "Available").length;

  const tiles: Tile[] = [
    ...(isResearchLeader ? [
      { label: "Active researchers", value: activeResearchers, description: `${pendingResearchers} awaiting onboarding`, href: "/hub/students", icon: "◎" },
      { label: "Research projects", value: activeProjects, description: "Current research portfolio", href: "/hub/research", icon: "◇" },
    ] : []),
    { label: "Lab instruments", value: instruments.length, description: `${availableInstruments} marked available`, href: "/hub/lab", icon: "⌘" },
    { label: "Inventory records", value: supplies.length, description: `${lowStock} low-stock alerts`, href: "/hub/inventory", icon: "▦" },
  ];

  const emptyLab = instruments.length === 0;
  const emptyPeople = activeResearchers === 0 && pendingResearchers === 0;
  // Show setup only to roles able to manage these records. Completed steps disappear.
  const setupActions = [
    ...((isAdmin || isLabLeader) && instruments.length === 0
      ? [{ label: "Register laboratory instruments", href: "/hub/lab" }]
      : []),
    ...((isAdmin || isLabLeader) && supplies.length === 0
      ? [{ label: "Add chemicals and consumables", href: "/hub/inventory" }]
      : []),
    ...(isResearchLeader && emptyPeople
      ? [{ label: "Invite and onboard researchers", href: isAdmin ? "/hub/team/invite" : "/hub/students" }]
      : []),
    ...(isResearchLeader && projects.length === 0
      ? [{ label: "Create the research portfolio", href: "/hub/research" }]
      : []),
  ];
  const showSetup = setupActions.length > 0;


  return (
    <main className="min-h-[calc(100vh-72px)] bg-[#F8F7F4] px-5 py-8 md:px-8 md:py-10 xl:px-10">
      <div className="mx-auto max-w-[1280px] space-y-8">
        <header className="relative overflow-hidden rounded-[26px] border border-[#DCD7D0] bg-white px-7 py-9 shadow-sm md:px-10 md:py-11">
          <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-[#E9EEF7] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 right-24 h-56 w-56 rounded-full bg-[#F8EDD6] blur-3xl" />
          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#385E9D]">SenSys Lab · Research Workspace</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-[#2D2520] md:text-5xl">Welcome, {name}.</h1>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#6D635C]">
                Your workspace for people, research records, laboratory instruments and inventory.
                Day-to-day task assignments are managed separately in Microsoft Planner.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/hub/profile" className="rounded-full border border-[#CFC8C1] bg-white px-5 py-3 text-xs font-semibold text-[#385E9D] transition hover:bg-[#F2F5FA]">My profile</Link>
              {isAdmin && <Link href="/hub/team/invite" className="rounded-full bg-[#385E9D] px-5 py-3 text-xs font-semibold !text-white transition hover:bg-[#294977]">Invite researcher →</Link>}
            </div>
          </div>
        </header>

        {dataErrors && (
          <section role="alert" className="rounded-xl border border-[#E1B9A4] bg-[#FFF7F0] px-5 py-4 text-sm text-[#89543C]">
            Some Hub data could not be loaded. Dashboard totals may be incomplete. Please check your Supabase connection and permissions.
          </section>
        )}

        {role === "student" && !context.studentId && (
          <section className="rounded-2xl border border-[#E6DCCB] bg-[#FFF9EF] p-6">
            <h2 className="text-lg font-semibold text-[#44352A]">Your research profile is not linked yet</h2>
            <p className="mt-2 text-sm leading-6 text-[#776657]">Your account can access the Hub. Please contact a SenSys administrator to finish linking your graduate research record.</p>
          </section>
        )}

        <section aria-label="Workspace overview">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#385E9D]">Overview</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#302822]">Laboratory at a glance</h2>
            </div>
            <span className="rounded-full bg-[#EDF3EF] px-3 py-1.5 text-[10px] font-semibold text-[#3C735B]">Live database</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {tiles.map((item) => <MetricCard key={item.label} item={item} />)}
          </div>
        </section>

        {showSetup && (
          <section className="rounded-2xl border border-[#E4DDD6] bg-white p-6 sm:p-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#385E9D]">Getting started</p>
            <h2 className="mt-2 text-xl font-semibold text-[#302822]">Build your lab workspace</h2>
            <p className="mt-2 text-sm leading-6 text-[#746C65]">Complete the remaining setup items. This section disappears automatically when the essential records are in place.</p>
            <div className="mt-7 grid gap-3 md:grid-cols-2">
              {setupActions.map((action, index) => (
                <Link key={action.href} href={action.href} className="group flex items-center gap-4 rounded-xl border border-[#EEE9E3] px-4 py-4 transition hover:border-[#A9B9D0] hover:bg-[#F8FAFD]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F2F1EE] text-[11px] font-semibold text-[#7C6852]">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-sm font-medium text-[#3A322C]">{action.label}</span>
                  <span className="text-[#385E9D] transition group-hover:translate-x-1">→</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="rounded-2xl border border-[#DCE1E9] bg-[#EDF1F7] px-6 py-5 sm:px-8">
          <p className="text-sm font-semibold text-[#2D3D5D]">SenSys Lab</p>
          <p className="mt-1 text-sm text-[#5F6B80]">Intelligent Sensing for One Health and Resilience</p>
        </section>
        {(isAdmin || isLabLeader) && (
          <div className="rounded-2xl border border-[#E2DDD5] bg-white px-6 py-5 text-sm text-[#6D635C]">
            <span className="font-semibold text-[#3C332C]">Lab location:</span> Room E3-480, EITC, Price Faculty of Engineering, University of Manitoba, Winnipeg, Canada.
          </div>
        )}
      </div>
    </main>
  );
}
