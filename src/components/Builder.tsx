import { useState } from "react";
import { Card, Segmented } from "./common";
import { SKILLS, TEMPLATES } from "../data";
import type { Autonomy, Skill, WorkerTemplate } from "../data";

export default function Builder({ onCreate }: { onCreate: (name: string, skills: Skill[], autonomy: Autonomy) => void }) {
  const [step, setStep] = useState(1);
  const [template, setTemplate] = useState<WorkerTemplate | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [autonomy, setAutonomy] = useState<Autonomy>("ask");
  const [name, setName] = useState("");

  const pickTemplate = (t: WorkerTemplate) => {
    setTemplate(t);
    setSelected(new Set(t.skillIds));
    setStep(2);
  };

  const toggleSkill = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const create = () => {
    if (!template || !name.trim()) return;
    onCreate(name.trim(), SKILLS.filter((s) => selected.has(s.id)), autonomy);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex items-center gap-2">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <div
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                step >= s ? "bg-indigo-500 text-white" : "bg-white/10 text-slate-500"
              }`}
            >
              {s}
            </div>
            <span className={`text-xs ${step >= s ? "text-slate-200" : "text-slate-500"}`}>
              {s === 1 ? "Pick a blueprint" : s === 2 ? "Choose skills" : "Name & autonomy"}
            </span>
            {s < 3 && <div className={`h-px flex-1 ${step > s ? "bg-indigo-500" : "bg-white/10"}`} />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => pickTemplate(t)}
              className="group text-left"
            >
              <Card className="h-full p-5 transition-all group-hover:border-white/25 group-hover:bg-white/[0.07]">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl shadow-lg ${t.gradient}`}
                >
                  {t.icon}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <h3 className="text-base font-semibold">{t.name}</h3>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-slate-300">{t.tagline}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{t.desc}</p>
                <p className="mt-3 text-[11px] font-medium text-indigo-300">{t.skillIds.length} skills included →</p>
              </Card>
            </button>
          ))}
        </div>
      )}

      {step === 2 && template && (
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-xl ${template.gradient}`}>
              {template.icon}
            </div>
            <div>
              <h3 className="text-sm font-semibold">Skills for your {template.name}</h3>
              <p className="text-xs text-slate-400">Preselected from the blueprint — add or remove freely.</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {SKILLS.map((s) => {
              const on = selected.has(s.id);
              return (
                <button
                  key={s.id}
                  onClick={() => toggleSkill(s.id)}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                    on
                      ? "border-indigo-400/50 bg-indigo-500/15 text-indigo-200"
                      : "border-white/10 bg-white/[0.03] text-slate-500 hover:text-slate-300"
                  }`}
                >
                  <span>{s.icon}</span>
                  {s.name}
                  {on && <span className="text-indigo-300">✓</span>}
                </button>
              );
            })}
          </div>
          <div className="mt-5 flex gap-2">
            <button
              onClick={() => setStep(1)}
              className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={selected.size === 0}
              className="rounded-lg bg-indigo-500 px-4 py-2 text-xs font-semibold text-white shadow shadow-indigo-500/25 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue ({selected.size} skills)
            </button>
          </div>
        </Card>
      )}

      {step === 3 && template && (
        <Card className="p-5">
          <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Worker name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aarav's right hand"
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-indigo-400/60"
          />
          <div className="mt-5">
            <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Default autonomy</label>
            <p className="mt-1 text-xs text-slate-400">You can fine-tune this per skill afterwards.</p>
            <div className="mt-2">
              <Segmented<Autonomy>
                value={autonomy}
                onChange={setAutonomy}
                options={[
                  { value: "ask", label: "Ask me first" },
                  { value: "review", label: "Act + review" },
                  { value: "auto", label: "Autopilot" },
                ]}
              />
            </div>
          </div>
          <div className="mt-5 rounded-xl border border-white/10 bg-black/30 p-4 text-xs text-slate-400">
            <span className="font-medium text-slate-200">Summary:</span> {template.icon} {name || "Unnamed worker"} ·{" "}
            {selected.size} skills · {autonomy === "ask" ? "asks before acting" : autonomy === "review" ? "acts, you review" : "fully autonomous"} ·
            identity: yours (Entra ID) · audit: on
          </div>
          <div className="mt-5 flex gap-2">
            <button
              onClick={() => setStep(2)}
              className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10"
            >
              Back
            </button>
            <button
              onClick={create}
              disabled={!name.trim()}
              className="rounded-lg bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-2 text-xs font-semibold text-white shadow-lg shadow-fuchsia-500/25 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ✨ Create worker
            </button>
          </div>
        </Card>
      )}
    </div>
  );
}
