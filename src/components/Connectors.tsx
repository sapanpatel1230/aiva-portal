import { Card } from "./common";
import type { Connector } from "../data";

const CATEGORIES: Connector["category"][] = ["Microsoft", "Dev tools", "Enterprise", "AI models"];

export default function Connectors({
  connectors,
  onToggle,
}: {
  connectors: Connector[];
  onToggle: (id: string) => void;
}) {
  return (
    <div className="space-y-6">
      <Card className="p-4 text-xs leading-relaxed text-slate-400">
        Connectors give your worker <span className="font-medium text-slate-200">scoped, audited access</span> — each
        one runs under your identity (Entra ID on-behalf-of), with only the permissions you grant. New tools arrive as
        MCP servers, so the gallery keeps growing without code changes.
      </Card>

      {CATEGORIES.map((cat) => (
        <div key={cat}>
          <h3 className="mb-2.5 px-1 text-xs font-semibold uppercase tracking-widest text-slate-500">{cat}</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {connectors
              .filter((c) => c.category === cat)
              .map((c) => (
                <Card key={c.id} className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{c.icon}</span>
                      <div>
                        <div className="text-sm font-semibold">{c.name}</div>
                        <p className="mt-0.5 text-xs text-slate-400">{c.desc}</p>
                      </div>
                    </div>
                    {c.connected && (
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => onToggle(c.id)}
                    className={`mt-3 w-full rounded-lg py-1.5 text-xs font-semibold transition ${
                      c.connected
                        ? "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                        : "bg-indigo-500 text-white shadow shadow-indigo-500/25 hover:bg-indigo-400"
                    }`}
                  >
                    {c.connected ? "Manage access" : "Connect"}
                  </button>
                </Card>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
