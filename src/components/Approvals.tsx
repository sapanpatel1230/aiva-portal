import { Card } from "./common";
import type { Approval } from "../data";

export default function Approvals({
  approvals,
  onResolve,
}: {
  approvals: Approval[];
  onResolve: (id: string, approved: boolean) => void;
}) {
  if (approvals.length === 0) {
    return (
      <Card className="flex flex-col items-center justify-center p-16 text-center">
        <div className="text-4xl">🎉</div>
        <h3 className="mt-3 text-sm font-semibold">Inbox zero for AIVA</h3>
        <p className="mt-1 max-w-sm text-xs text-slate-400">
          Nothing is waiting on you. Your worker keeps operating within the autonomy levels you set.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {approvals.map((a) => (
        <Card key={a.id} className="p-4 transition-colors hover:bg-white/[0.06]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-xl">
              {a.icon}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm font-semibold">{a.title}</h4>
                <span
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                    a.urgency === "now"
                      ? "border-rose-400/30 bg-rose-500/15 text-rose-300"
                      : "border-slate-400/30 bg-slate-500/15 text-slate-300"
                  }`}
                >
                  {a.urgency === "now" ? "Needs attention now" : "Today"}
                </span>
                <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-medium text-indigo-300">
                  {a.skill}
                </span>
                <span className="text-[11px] text-slate-500">{a.createdAt}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{a.detail}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                onClick={() => onResolve(a.id, true)}
                className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-white shadow shadow-emerald-500/25 transition hover:bg-emerald-400"
              >
                Approve
              </button>
              <button
                onClick={() => onResolve(a.id, false)}
                className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/10"
              >
                Decline
              </button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
