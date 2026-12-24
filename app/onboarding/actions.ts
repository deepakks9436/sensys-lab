
"use server";

import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import { createAdminClient } from "../../lib/supabase/admin";

function optionalText(value: FormDataEntryValue | null) {
  const text = String(value ?? "").trim();
  return text || null;
}

function onboardingError(message: string): never {
  redirect(`/onboarding?error=${encodeURIComponent(message)}`);
}

export async function completeOnboarding(formData: FormData) {
  // Authenticate with the user's actual Supabase session.
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const fullName = String(
    formData.get("full_name") ?? ""
  ).trim();

  if (!fullName) {
    onboardingError("Please enter your name.");
  }

  // Server-only administrator client.
  // Never accept a user ID or role from the form.
  const admin = createAdminClient();

  const {
    data: profile,
    error: profileReadError,
  } = await admin
    .from("profiles")
    .select("id, role, is_active, onboarding_complete")
    .eq("id", user.id)
    .maybeSingle();

  if (
    profileReadError ||
    !profile ||
    !profile.is_active
  ) {
    redirect(
      "/login?error=Your%20SenSys%20Hub%20account%20is%20not%20active."
    );
  }

  if (profile.onboarding_complete) {
    redirect("/hub");
  }

  // Update the researcher's linked record first.
  // The student ID is resolved from the authenticated
  // user's ID, never from user-supplied FormData.
  if (profile.role === "student") {
    const {
      data: student,
      error: studentReadError,
    } = await admin
      .from("students")
      .select("id")
      .eq("user_id", user.id)
      .is("archived_at", null)
      .maybeSingle();

    if (studentReadError) {
      onboardingError(studentReadError.message);
    }

    if (!student) {
      onboardingError(
        "Your research record is not linked. Please contact the SenSys Hub administrator."
      );
    }

    const { data: updatedStudent, error: studentError } =
      await admin
        .from("students")
        .update({
          full_name: fullName,
          research_area: optionalText(
            formData.get("research_area")
          ),
          current_priority: optionalText(
            formData.get("current_priority")
          ),
          updated_by: user.id,
        })
        .eq("id", student.id)
        .eq("user_id", user.id)
        .select("id")
        .maybeSingle();

    if (studentError || !updatedStudent) {
      onboardingError(
        studentError?.message ??
          "Unable to update your research record."
      );
    }
  }

  // Save the approved personal fields and mark
  // onboarding complete in the same profile update.
  // Account role and activation status are untouched.
  const {
    data: updatedProfile,
    error: profileError,
  } = await admin
    .from("profiles")
    .update({
      full_name: fullName,
      phone: optionalText(formData.get("phone")),
      short_bio: optionalText(formData.get("short_bio")),
      orcid: optionalText(formData.get("orcid")),
      google_scholar_url: optionalText(
        formData.get("google_scholar_url")
      ),
      linkedin_url: optionalText(
        formData.get("linkedin_url")
      ),
      onboarding_complete: true,
    })
    .eq("id", user.id)
    .eq("is_active", true)
    .eq("onboarding_complete", false)
    .select("id")
    .maybeSingle();

  if (profileError || !updatedProfile) {
    onboardingError(
      profileError?.message ??
        "Unable to complete your profile."
    );
  }

  // Notification settings are noncritical to
  // successful account activation.
  const { error: preferenceError } = await supabase
    .from("notification_preferences")
    .upsert(
      { user_id: user.id },
      { onConflict: "user_id" }
    );

  if (preferenceError) {
    console.error(
      "SenSys onboarding notification preferences:",
      preferenceError.message
    );
  }

  redirect("/hub?onboarding=complete");
}
