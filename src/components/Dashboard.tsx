import { Card, StatusPill, GradientText } from "./common";
import { WEEKLY_REVIEW } from "../data";
import type { Activity, Skill } from "../data";

function StatTile({ icon, value, label, accent }: { icon: string; value: string; label: string; accent: string }) {
  return (
    <Card className="p-4">
      <div className="text-xl">{icon}</div>
      <div className={`mt-2 text-2xl font-bold tracking-tight ${accent}`}>{value}</div>
      <div className="text-xs text-slate-500">{label}</div>
    </Card>
  );
}

export default function Dashboard({
  activity,
  skills,
  pendingApprovals,
  onNavigate,
}: {
  activity: Activity[];
  skills: Skill[];
  pendingApprovals: number;
  onNavigate: (v: "skills" | "approvals") => void;
}) {
  const active = skills.filter((s) => s.enabled).length;
  const auto = skills.filter((s) => s.enabled && s.autonomy === "auto").length;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="relative overflow-hidden p-5 lg:col-span-2">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-amber-400 text-2xl shadow-lg shadow-fuchsia-500/25">
              🤖
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold">AIVA</h2>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot" /> Online
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-400">
                Your personal AI worker — <GradientText>{active} skills active</GradientText>, {auto} running fully
                autonomous. Everything it does lands here in real time.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  onClick={() => onNavigate("skills")}
                  className="rounded-lg bg-indigo-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow shadow-indigo-500/30 transition hover:bg-indigo-400"
                >
                  Tune skills
                </button>
                <button
                  onClick={() => onNavigate("approvals")}
                  className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
                >
                  {pendingApprovals > 0 ? `${pendingApprovals} approvals waiting` : "Approvals"}
                </button>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <StatTile icon="✅" value="27" label="Tasks done today" accent="text-emerald-300" />
          <StatTile icon="⏱️" value="6.5h" label="Saved this week" accent="text-sky-300" />
          <StatTile icon="🔍" value="14" label="PRs reviewed" accent="text-fuchsia-300" />
          <StatTile icon="📬" value="9" label="Follow-ups sent" accent="text-amber-300" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
            <h3 className="text-sm font-semibold">Live activity</h3>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 pulse-dot" /> streaming
            </span>
          </div>
          <div className="max-h-[480px] space-y-1 overflow-y-auto p-2">
            {activity.map((a) => (
              <div
                key={a.id}
                className="slide-in flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.04]"
              >
                <span className="mt-0.5 text-base">{a.icon}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium">{a.title}</span>
                    <StatusPill status={a.status} />
                  </div>
                  <div className="mt-0.5 text-xs leading-relaxed text-slate-400">{a.detail}</div>
                </div>
                <span className="shrink-0 pt-0.5 text-[11px] text-slate-500">{a.time}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-sm font-semibold">Weekly review</h3>
          <p className="text-[11px] text-slate-500">Generated Friday 5 PM · week 47</p>
          <div className="mt-4 space-y-4 text-sm">
            <div>
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-300">Shipped</div>
              <ul className="space-y-1.5">
                {WEEKLY_REVIEW.shipped.map((s) => (
                  <li key={s} className="flex gap-2 text-xs text-slate-300">
                    <span className="text-emerald-400">▸</span> {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-amber-300">Slipped</div>
              <ul className="space-y-1.5">
                {WEEKLY_REVIEW.slipped.map((s) => (
                  <li key={s} className="flex gap-2 text-xs text-slate-300">
                    <span className="text-amber-400">▸</span> {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-sky-300">Next week</div>
              <ul className="space-y-1.5">
                {WEEKLY_REVIEW.next.map((s) => (
                  <li key={s} className="flex gap-2 text-xs text-slate-300">
                    <span className="text-sky-400">▸</span> {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
