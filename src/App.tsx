import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import type { View } from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Skills from "./components/Skills";
import Approvals from "./components/Approvals";
import Connectors from "./components/Connectors";
import Builder from "./components/Builder";
import { APPROVALS, CONNECTORS, INITIAL_ACTIVITY, LIVE_EVENTS, SKILLS, AUTONOMY_LABELS } from "./data";
import type { Activity, Approval, Autonomy, Connector, Skill, Toast } from "./data";

const VIEW_TITLES: Record<View, string> = {
  dashboard: "Command center",
  skills: "Skills & autonomy",
  approvals: "Waiting on you",
  connectors: "Connections",
  builder: "Build a worker",
};

function now() {
  return new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

export default function App() {
  const [view, setView] = useState<View>("dashboard");
  const [skills, setSkills] = useState<Skill[]>(SKILLS);
  const [approvals, setApprovals] = useState<Approval[]>(APPROVALS);
  const [activity, setActivity] = useState<Activity[]>(INITIAL_ACTIVITY);
  const [connectors, setConnectors] = useState<Connector[]>(CONNECTORS);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const idRef = useRef(1000);

  const toast = (icon: string, text: string) => {
    const id = ++idRef.current;
    setToasts((t) => [...t, { id, icon, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const event = LIVE_EVENTS[Math.floor(Math.random() * LIVE_EVENTS.length)];
      setActivity((prev) => [{ ...event, id: `live-${++idRef.current}`, time: now() }, ...prev].slice(0, 40));
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const toggleSkill = (id: string) => {
    setSkills((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        toast(s.enabled ? "⏸️" : "⚡", `${s.name} ${s.enabled ? "paused" : "activated"} for AIVA`);
        return { ...s, enabled: !s.enabled };
      }),
    );
  };

  const setAutonomy = (id: string, a: Autonomy) => {
    setSkills((prev) => prev.map((s) => (s.id === id ? { ...s, autonomy: a } : s)));
    const skill = skills.find((s) => s.id === id);
    if (skill) toast("🎚️", `${skill.name} → ${AUTONOMY_LABELS[a]}`);
  };

  const resolveApproval = (id: string, approved: boolean) => {
    const ap = approvals.find((a) => a.id === id);
    if (!ap) return;
    setApprovals((prev) => prev.filter((a) => a.id !== id));
    setActivity((prev) => [
      {
        id: `res-${++idRef.current}`,
        icon: ap.icon,
        title: approved ? `Approved: ${ap.title}` : `Declined: ${ap.title}`,
        detail: approved
          ? "AIVA executed immediately and logged it to your audit trail."
          : "AIVA will retry with a different approach or leave it for you.",
        status: "done",
        time: now(),
      },
      ...prev,
    ]);
    toast(approved ? "✅" : "🚫", approved ? `Approved — ${ap.title}` : `Declined — ${ap.title}`);
  };

  const toggleConnector = (id: string) => {
    setConnectors((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        toast(c.connected ? "🔌" : "🔗", `${c.name} ${c.connected ? "disconnected" : "connected"}`);
        return { ...c, connected: !c.connected };
      }),
    );
  };

  const createWorker = (name: string, workerSkills: Skill[], autonomy: Autonomy) => {
    const chosen = new Set(workerSkills.map((s) => s.id));
    setSkills((prev) => prev.map((s) => ({ ...s, enabled: chosen.has(s.id), autonomy })));
    setActivity((prev) => [
      {
        id: `born-${++idRef.current}`,
        icon: "✨",
        title: `Worker "${name}" is live`,
        detail: `${workerSkills.length} skills provisioned at "${AUTONOMY_LABELS[autonomy]}" default. Copilot Studio agent, flows and audit trail created.`,
        status: "running",
        time: now(),
      },
      ...prev,
    ]);
    toast("✨", `Worker "${name}" created and onboarding`);
    setView("dashboard");
  };

  const activeSkills = skills.filter((s) => s.enabled).length;

  return (
    <div className="flex h-screen overflow-hidden bg-[#07070f]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-fuchsia-600/10 blur-3xl" />
      </div>

      <Sidebar
        view={view}
        onNavigate={setView}
        pendingApprovals={approvals.length}
        activeSkills={activeSkills}
        totalSkills={skills.length}
      />

      <main className="relative z-10 flex-1 overflow-y-auto">
        <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-white/10 bg-[#07070f]/80 px-5 py-3.5 backdrop-blur-md">
          <div>
            <h1 className="text-base font-semibold tracking-tight">{VIEW_TITLES[view]}</h1>
            <p className="text-[11px] text-slate-500">One portal · your personal AI employee</p>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-400 sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-400 pulse-dot" />
              AIVA · working
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 text-xs font-semibold">
              AS
            </div>
          </div>
        </header>

        <div className="p-5">
          {view === "dashboard" && (
            <Dashboard activity={activity} skills={skills} pendingApprovals={approvals.length} onNavigate={setView} />
          )}
          {view === "skills" && <Skills skills={skills} onToggle={toggleSkill} onAutonomy={setAutonomy} />}
          {view === "approvals" && <Approvals approvals={approvals} onResolve={resolveApproval} />}
          {view === "connectors" && <Connectors connectors={connectors} onToggle={toggleConnector} />}
          {view === "builder" && <Builder onCreate={createWorker} />}
        </div>
      </main>

      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="slide-in flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#12121f]/95 px-4 py-2.5 text-xs font-medium text-slate-200 shadow-xl backdrop-blur"
          >
            <span className="text-base">{t.icon}</span>
            {t.text}
          </div>
        ))}
      </div>
    </div>
  );
}
