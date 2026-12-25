import { resendActivationLink } from "../../app/hub/team/resend-actions";

export default function ResendActivationButton({ userId }: { userId: string }) {
  return (
    <form action={resendActivationLink}>
      <input type="hidden" name="user_id" value={userId} />
      <button
        type="submit"
        className="w-full rounded-full border border-[#385E9D] bg-white px-4 py-2.5 text-xs font-semibold text-[#385E9D] transition hover:bg-[#EDF2FA]"
      >
        Resend Activation Link
      </button>
    </form>
  );
}
