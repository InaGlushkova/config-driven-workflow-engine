import type { Submission } from "../types";

type SubmissionsListProps = {
  submissions: Submission[];
};

export function SubmissionsList({ submissions }: SubmissionsListProps) {
  return (
    <section className="panel">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Persisted data</p>
          <h2 className="heading-md mt-3">Submissions</h2>
        </div>

        <span className="badge-dark">{submissions.length}</span>
      </div>

      {submissions.length === 0 ? (
        <p className="muted-text">No submissions yet.</p>
      ) : (
        <div className="space-y-4">
          {submissions.map((submission) => (
            <article
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
              key={submission.id}
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-black text-slate-950">
                    {submission.workflow}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {new Date(submission.createdAt).toLocaleString()}
                  </p>
                </div>

                <span className="badge-green">{submission.status}</span>
              </div>

              <pre className="code-block">
                {JSON.stringify(submission.data, null, 2)}
              </pre>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}