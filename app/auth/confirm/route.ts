import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "../../../lib/supabase/server";

const allowedTypes: EmailOtpType[] = ["invite", "recovery", "email", "signup", "magiclink"];

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const tokenHash = url.searchParams.get("token_hash");
  const rawType = url.searchParams.get("type");
  const type = allowedTypes.find((item) => item === rawType);

  // Avoid open redirects. Only these two local password-setting destinations
  // are used by SenSys Hub's current email templates.
  const requestedNext = url.searchParams.get("next");
  const next =
    type === "recovery"
      ? "/reset-password"
      : "/reset-password?mode=invite";

  // An email template can supply next, but it cannot redirect elsewhere.
  const safeNext =
    requestedNext === next ? requestedNext : next;

  if (tokenHash && type) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash: tokenHash,
    });

    if (!error) {
      return NextResponse.redirect(new URL(safeNext, url.origin));
    }
  }

  const errorUrl = new URL("/login", url.origin);
  errorUrl.searchParams.set(
    "error",
    "The verification link is invalid or has expired. Please request a new link."
  );
  return NextResponse.redirect(errorUrl);
}
