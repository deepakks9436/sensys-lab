"use client";

import { archiveResearcher } from "../../app/hub/students/archive-actions";

type Props = { studentId: string; name: string };

export default function ResearcherArchiveButton({ studentId, name }: Props) {
  return (
    <form
      action={archiveResearcher}
      onSubmit={(event) => {
        if (!window.confirm(`Archive ${name} from the active researcher list? Their research history and Hub account will be retained.`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="student_id" value={studentId} />
      <button
        type="submit"
        className="rounded-full border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-600"
        aria-label={`Archive ${name}`}
      >
        Archive
      </button>
    </form>
  );
}
