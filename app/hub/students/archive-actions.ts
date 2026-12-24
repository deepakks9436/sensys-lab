"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "../../../lib/hub/auth";
import { createAdminClient } from "../../../lib/supabase/admin";

function getId(formData: FormData) {
  const id = String(formData.get("student_id") ?? "").trim();
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    redirect("/hub/students?error=Invalid%20researcher%20ID");
  }
  return id;
}

/** Archive a researcher without deleting projects, check-ins, or authentication data. */
export async function archiveResearcher(formData: FormData) {
  const actor = await requireAdmin();
  const studentId = getId(formData);
  const admin = createAdminClient();
  const { data: student, error: readError } = await admin
    .from("students")
    .select("id, full_name, user_id, archived_at")
    .eq("id", studentId)
    .maybeSingle();

  if (readError || !student) {
    redirect("/hub/students?error=Researcher%20not%20found");
  }
  if (student.user_id === actor.userId) {
    redirect("/hub/students?error=You%20cannot%20archive%20your%20own%20researcher%20record");
  }
  if (student.archived_at) {
    redirect("/hub/students?error=Researcher%20is%20already%20archived");
  }

  const { error } = await admin.from("students").update({
    archived_at: new Date().toISOString(),
    archived_by: actor.userId,
    updated_by: actor.userId,
  }).eq("id", studentId).is("archived_at", null);
  if (error) {
    redirect(`/hub/students?error=${encodeURIComponent(error.message)}`);
  }

  // Does NOT delete or disable an existing login. Team Access manages login permissions.
  const { error: auditError } = await admin.from("team_access_audit").insert({
    actor_user_id: actor.userId,
    target_user_id: student.user_id ?? null,
    action: "researcher_archived",
    previous_role: null,
    new_role: null,
    details: { student_id: studentId, full_name: student.full_name },
  });
  if (auditError) console.error("Researcher archive audit:", auditError.message);

  revalidatePath("/hub/students");
  revalidatePath("/hub");
  redirect("/hub/students?message=Researcher%20archived");
}

/** Restore an archived researcher. */
export async function restoreResearcher(formData: FormData) {
  const actor = await requireAdmin();
  const studentId = getId(formData);
  const admin = createAdminClient();
  const { error } = await admin.from("students").update({
    archived_at: null,
    archived_by: null,
    updated_by: actor.userId,
  }).eq("id", studentId).not("archived_at", "is", null);
  if (error) redirect(`/hub/students?error=${encodeURIComponent(error.message)}`);
  revalidatePath("/hub/students");
  revalidatePath("/hub");
  redirect("/hub/students?message=Researcher%20restored");
}
