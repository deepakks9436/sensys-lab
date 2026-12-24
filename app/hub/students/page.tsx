import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "../../../lib/supabase/server";
import { createAdminClient } from "../../../lib/supabase/admin";
import ResearcherArchiveButton from "../../../components/hub/ResearcherArchiveButton";
import { restoreResearcher } from "./archive-actions";

type Researcher = {
  id: string;
  user_id: string | null;
  full_name: string | null;
  programme: string | null;
  research_area: string | null;
  intake: string | null;
  status: string | null;
  archived_at: string | null;
};

type Account = {
  id: string;
  onboarding_complete: boolean | null;
  is_active: boolean | null;
};

export default async function StudentsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: ownProfile, error: ownError } = await supabase
    .from("profiles")
    .select("role, is_active")
    .eq("id", user.id)
    .maybeSingle();

  if (ownError || !ownProfile || !ownProfile.is_active) {
    redirect("/login");
  }

  const isAdmin = ownProfile.role === "admin";
  const canViewDirectory =
    isAdmin || ownProfile.role === "research_manager";

  // IMPORTANT: Authorize BEFORE creating the service-role client or
  // loading any student / account records. Hiding navigation is insufficient.
  if (!canViewDirectory) {
    redirect("/hub");
  }

  const canManage = isAdmin;
  const admin = createAdminClient();

  const [
    { data, error },
    { data: accounts, error: accountError },
  ] = await Promise.all([
    admin
      .from("students")
      .select(
        "id, user_id, full_name, programme, research_area, intake, status, archived_at"
      )
      .order("full_name", { ascending: true }),
    admin
      .from("profiles")
      .select("id, onboarding_complete, is_active"),
  ]);

  const query = await searchParams;
  const researchers = (data ?? []) as Researcher[];
  const accountById = new Map(
    ((accounts ?? []) as Account[]).map((p) => [p.id, p])
  );

  // Invitations create student records before activation; only active,
  // onboarded, non-archived users appear in the active roster.
  const active = researchers.filter((person) => {
    if (person.archived_at || !person.user_id) return false;
    const account = accountById.get(person.user_id);
    return (
      account?.is_active === true &&
      account?.onboarding_complete === true
    );
  });

  const activeIds = new Set(active.map((person) => person.id));
  const pending = researchers.filter(
    (person) => !person.archived_at && !activeIds.has(person.id)
  );
  const archived = researchers.filter((person) => Boolean(person.archived_at));

  return (
    <main className="px-5 py-8 md:px-8 md:py-10 xl:px-10">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#385E9D]">
              People · SenSys Hub
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-[-0.035em] md:text-5xl">
              Graduate Researchers.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#706963]">
              Active SenSys researchers who have completed their Hub onboarding.
              Research tasks and review schedules are managed through Microsoft Planner.
            </p>
          </div>
          {canManage && (
            <Link
              href="/hub/team/invite"
              className="inline-flex rounded-full bg-[#385E9D] px-6 py-3 text-sm font-semibold !text-white hover:bg-[#27456F]"
            >
              + Invite Researcher
            </Link>
          )}
        </div>

        {query.error && (
          <p role="alert" className="mt-6 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800">
            {query.error}
          </p>
        )}
        {query.message && (
          <p role="status" className="mt-6 border-l-4 border-green-600 bg-green-50 px-4 py-3 text-sm text-green-800">
            {query.message}
          </p>
        )}
        {(error || accountError) && (
          <p role="alert" className="mt-6 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800">
            Could not load researcher records: {error?.message || accountError?.message}
          </p>
        )}

        {!error && !accountError && (
          <>
            <section className="mt-9 overflow-hidden rounded-2xl border border-[#DDD6CF] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E1DB] bg-[#FAF9F7] px-6 py-5">
                <h2 className="text-xl font-semibold">Active researchers</h2>
                <span className="text-xs font-semibold text-[#385E9D]">
                  {active.length} active
                </span>
              </div>
              {active.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <h3 className="text-xl font-semibold">No active researchers yet</h3>
                  <p className="mt-2 text-sm text-[#706963]">
                    Researchers appear here after they accept their invitation and complete onboarding.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#EEE9E4]">
                  {active.map((person) => (
                    <div key={person.id} className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                      <div>
                        <Link
                          href={`/hub/students/${person.id}`}
                          className="font-semibold text-[#385E9D] hover:underline"
                        >
                          {person.full_name || "Unnamed researcher"}
                        </Link>
                        <p className="mt-1 text-sm text-[#706963]">
                          {person.programme || "Programme to be confirmed"} · {person.research_area || "Research focus to be confirmed"}
                        </p>
                        {person.intake && (
                          <p className="mt-1 text-xs text-[#928980]">{person.intake}</p>
                        )}
                      </div>
                      {isAdmin && (
                        <ResearcherArchiveButton
                          studentId={person.id}
                          name={person.full_name || "this researcher"}
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {isAdmin && (
              <section className="mt-8 overflow-hidden rounded-2xl border border-[#DDD6CF] bg-white">
                <div className="border-b border-[#E7E1DB] bg-[#FAF9F7] px-6 py-5">
                  <h2 className="text-lg font-semibold">
                    Pending onboarding &amp; unlinked records ({pending.length})
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-[#706963]">
                    Visible only to administrators. Old test records can be archived here. Do not archive genuine pending invitations.
                  </p>
                </div>
                {pending.length === 0 ? (
                  <p className="px-6 py-6 text-sm text-[#706963]">No pending records.</p>
                ) : (
                  <div className="divide-y divide-[#EEE9E4]">
                    {pending.map((person) => (
                      <div key={person.id} className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
                        <div>
                          <p className="font-semibold">{person.full_name || "Unnamed researcher"}</p>
                          <p className="mt-1 text-xs text-[#706963]">
                            {person.programme || "Other"} · {person.user_id ? "Account not fully activated" : "Not linked to a login"}
                          </p>
                        </div>
                        <ResearcherArchiveButton
                          studentId={person.id}
                          name={person.full_name || "this researcher"}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {isAdmin && archived.length > 0 && (
              <section className="mt-8 overflow-hidden rounded-2xl border border-[#DDD6CF] bg-white">
                <div className="border-b border-[#E7E1DB] bg-[#FAF9F7] px-6 py-5">
                  <h2 className="text-lg font-semibold">
                    Archived researchers ({archived.length})
                  </h2>
                </div>
                <div className="divide-y divide-[#EEE9E4]">
                  {archived.map((person) => (
                    <div key={person.id} className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
                      <div>
                        <p className="font-semibold">{person.full_name || "Unnamed researcher"}</p>
                        <p className="text-xs text-[#706963]">Research history retained</p>
                      </div>
                      <form action={restoreResearcher}>
                        <input type="hidden" name="student_id" value={person.id} />
                        <button
                          type="submit"
                          className="rounded-full border border-[#385E9D] px-4 py-2 text-xs font-semibold text-[#385E9D] hover:bg-[#EDF2FA]"
                        >
                          Restore
                        </button>
                      </form>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </main>
  );
}
