"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "../../../lib/hub/auth";
import { createAdminClient } from "../../../lib/supabase/admin";
import { createClient } from "../../../lib/supabase/server";

const invalidAccount = "/hub/team?error=Invalid%20account";

export async function resendActivationLink(formData: FormData) {
  await requireAdmin();

  const userId = String(formData.get("user_id") ?? "").trim();
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(userId)) {
    redirect(invalidAccount);
  }

  const admin = createAdminClient();
  const { data: profile, error: readError } = await admin
    .from("profiles")
    .select("id, email, role, is_active, onboarding_complete")
    .eq("id", userId)
    .maybeSingle();

  if (readError || !profile) {
    redirect("/hub/team?error=Account%20not%20found");
  }
  if (!profile.is_active || profile.onboarding_complete) {
    redirect("/hub/team?error=Only%20active%20pending%20accounts%20can%20receive%20activation%20links");
  }

  const email = profile.email?.trim();
  if (!email) {
    redirect("/hub/team?error=Account%20email%20is%20missing");
  }

  // This issues a recovery email for the existing account.
  // It does not create a second auth user or researcher record.
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: "https://sensys.ca/reset-password",
  });

  if (error) {
    redirect(`/hub/team?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/hub/team");
  redirect(`/hub/team?message=${encodeURIComponent(`Password-setup link requested for ${email}`)}`);
}
