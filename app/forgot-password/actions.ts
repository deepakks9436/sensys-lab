"use server";

import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";

export async function requestPasswordReset(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  if (!email) {
    redirect("/forgot-password?error=Please%20enter%20your%20email%20address.");
  }

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://sensys.ca")
    .trim()
    .replace(/\/$/, "");

  if (!siteUrl.startsWith("https://")) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTPS URL.");
  }

  const supabase = await createClient();
  // The recovery email template must use /auth/confirm with type=recovery.
  // The canonical redirectTo is included for Supabase allowlist validation.
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl}/reset-password`,
  });

  // Do not reveal whether an account exists for this email.
  if (error) {
    console.error("Password reset request error:", error.message);
  }

  redirect("/forgot-password?sent=1");
}
