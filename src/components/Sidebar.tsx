import { Card } from "./common";

export type View = "dashboard" | "skills" | "approvals" | "connectors" | "builder";

const NAV: { id: View; icon: string; label: string }[] = [
  { id: "dashboard", icon: "🏠", label: "Dashboard" },
  { id: "skills", icon: "🧩", label: "Skills" },
  { id: "approvals", icon: "✅", label: "Approvals" },
  { id: "connectors", icon: "🔌", label: "Connectors" },
  { id: "builder", icon: "✨", label: "Build Worker" },
];

export default function Sidebar({
  view,
  onNavigate,
  pendingApprovals,
  activeSkills,
  totalSkills,
}: {
  view: View;
  onNavigate: (v: View) => void;
  pendingApprovals: number;
  activeSkills: number;
  totalSkills: number;
}) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-black/40 p-4 md:flex">
      <div className="mb-8 flex items-center gap-3 px-2 pt-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-amber-400 text-lg shadow-lg shadow-fuchsia-500/20">
          🤖
        </div>
        <div>
          <div className="font-semibold tracking-tight">AIVA Portal</div>
          <div className="text-[11px] text-slate-500">Personal AI workers</div>
        </div>
      </div>

      <nav className="flex flex-col gap-1">
        {NAV.map((n) => (
          <button
            key={n.id}
            onClick={() => onNavigate(n.id)}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
              view === n.id
                ? "bg-white/10 font-medium text-white"
                : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
            }`}
          >
            <span className="text-base">{n.icon}</span>
            {n.label}
            {n.id === "approvals" && pendingApprovals > 0 && (
              <span className="ml-auto rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                {pendingApprovals}
              </span>
            )}
          </button>
        ))}
      </nav>

      <Card className="mt-auto p-3">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400 pulse-dot" />
          AIVA is online
        </div>
        <div className="mt-1.5 text-[11px] text-slate-500">
          {activeSkills}/{totalSkills} skills active
        </div>
      </Card>

      <div className="mt-3 flex items-center gap-3 rounded-xl px-2 py-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 text-sm font-semibold">
          AS
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-medium">Aarav Sharma</div>
          <div className="truncate text-[11px] text-slate-500">Operations · Entra ID</div>
        </div>
      </div>
    </aside>
  );
}
