import { Card, Toggle, Segmented } from "./common";
import { AUTONOMY_LABELS, AUTONOMY_STYLES } from "../data";
import type { Autonomy, Skill } from "../data";

const CATEGORIES: Skill["category"][] = ["Work", "Meetings", "Code", "Documents"];

export default function Skills({
  skills,
  onToggle,
  onAutonomy,
}: {
  skills: Skill[];
  onToggle: (id: string) => void;
  onAutonomy: (id: string, a: Autonomy) => void;
}) {
  return (
    <div className="space-y-6">
      <Card className="flex flex-wrap items-center gap-x-6 gap-y-2 p-4 text-xs text-slate-400">
        <span className="font-medium text-slate-200">Autonomy levels:</span>
        <span><span className="font-semibold text-slate-300">Ask me first</span> — waits for your approval</span>
        <span><span className="font-semibold text-amber-300">Do it, review after</span> — acts, you audit</span>
        <span><span className="font-semibold text-emerald-300">Fully autonomous</span> — end to end</span>
      </Card>

      {CATEGORIES.map((cat) => (
        <div key={cat}>
          <h3 className="mb-2.5 px-1 text-xs font-semibold uppercase tracking-widest text-slate-500">{cat}</h3>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {skills
              .filter((s) => s.category === cat)
              .map((s) => (
                <Card key={s.id} className={`p-4 transition-colors ${s.enabled ? "" : "opacity-55"}`}>
                  <div className="flex items-start gap-3">
                    <span className="text-xl">{s.icon}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-semibold">{s.name}</span>
                        <Toggle on={s.enabled} onChange={() => onToggle(s.id)} label={`Toggle ${s.name}`} />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">{s.desc}</p>
                      {s.enabled && (
                        <div className="mt-2.5 flex items-center gap-2">
                          <span className="text-[11px] text-slate-500">Autonomy</span>
                          <Segmented<Autonomy>
                            value={s.autonomy}
                            onChange={(a) => onAutonomy(s.id, a)}
                            options={[
                              { value: "ask", label: "Ask me" },
                              { value: "review", label: "Act + review" },
                              { value: "auto", label: "Autopilot" },
                            ]}
                          />
                          <span className={`hidden rounded-full border px-2 py-0.5 text-[10px] font-medium sm:inline ${AUTONOMY_STYLES[s.autonomy]}`}>
                            {AUTONOMY_LABELS[s.autonomy]}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
