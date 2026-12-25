"use server";

import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";

export async function updatePassword(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirm_password") ?? "");
  const mode = String(formData.get("mode") ?? "");

  const errorBase =
    mode === "invite"
      ? "/reset-password?mode=invite"
      : mode === "change"
        ? "/reset-password?mode=change"
        : "/reset-password";

  const errorUrl = (message: string) =>
    `${errorBase}${errorBase.includes("?") ? "&" : "?"}error=${encodeURIComponent(message)}`;

  if (password.length < 8) {
    redirect(errorUrl("Password must contain at least 8 characters."));
  }

  if (password !== confirmPassword) {
    redirect(errorUrl("The passwords do not match."));
  }

  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/login?error=Your%20password-reset%20session%20has%20expired.%20Please%20request%20another%20link.");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("is_active, onboarding_complete")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || !profile || !profile.is_active) {
    redirect("/login?error=Your%20SenSys%20Hub%20account%20is%20not%20active.");
  }

  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    redirect(errorUrl(error.message));
  }

  // Do not trust the link's mode alone: recovery emails serve both
  // incoming researchers and existing members who forgot a password.
  if (!profile.onboarding_complete) {
    redirect("/onboarding");
  }

  redirect("/hub?passwordChanged=1");
}
