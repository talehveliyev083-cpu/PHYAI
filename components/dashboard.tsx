"use client";

import { useMemo, useState } from "react";
import {
  Activity, BarChart3, Bot, CalendarDays, Check, ChevronDown, CircleHelp,
  Clock3, Command, FileText, Gauge, LayoutDashboard, Menu, MessageSquare,
  MoreHorizontal, Plus, Search, Send, Settings, ShieldCheck, Sparkles,
  Video, X, Youtube, Zap
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis
} from "recharts";

const nav = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "AI Assistant", icon: Bot },
  { label: "Analytics", icon: BarChart3 },
  { label: "Video Manager", icon: Video },
  { label: "Content Studio", icon: FileText },
  { label: "Scheduler", icon: CalendarDays },
  { label: "AutoPilot", icon: Zap }
];

const chartData = [
  { day: "Mon", views: 120 }, { day: "Tue", views: 185 },
  { day: "Wed", views: 150 }, { day: "Thu", views: 260 },
  { day: "Fri", views: 220 }, { day: "Sat", views: 310 },
  { day: "Sun", views: 280 }
];

const suggestions = [
  "Analyze my channel performance",
  "Give me 5 physics video ideas",
  "Create a 7-day content plan"
];

export default function Dashboard() {
  const [active, setActive] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
  const [notice, setNotice] = useState("Demo workspace · YouTube not connected");
  const [showHelp, setShowHelp] = useState(false);

  const pageTitle = useMemo(() => active === "Overview" ? "Channel overview" : active, [active]);

  function sendMessage(value = prompt) {
    const trimmed = value.trim();
    if (!trimmed) return;
    setMessages((old) => [...old, { role: "you", text: trimmed },
      { role: "phyai", text: "I’ve received your request. The AI provider connection will be configured in a later phase. Your prompt is shown here so the conversation interface can be tested." }]);
    setPrompt("");
    setActive("AI Assistant");
  }

  function choose(label: string) {
    setActive(label);
    setMobileOpen(false);
    if (label !== "AI Assistant") setNotice(`${label} module · Phase 1 preview`);
  }

  return (
    <div className="min-h-screen bg-[#080d18] text-[#edf2fb]">
      <div className="flex min-h-screen">
        {mobileOpen && <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-30 bg-black/60 lg:hidden" />}
        <aside className={`${mobileOpen ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 left-0 z-40 flex w-[258px] flex-col border-r border-white/[0.07] bg-[#0b1220] transition-transform lg:static lg:translate-x-0`}>
          <div className="flex h-[76px] items-center justify-between border-b border-white/[0.07] px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300"><Activity size={21}/></div>
              <div><div className="text-[18px] font-bold tracking-[0.16em]">PHYAI</div><div className="text-[10px] tracking-[0.18em] text-slate-500">CHANNEL INTELLIGENCE</div></div>
            </div>
            <button onClick={() => setMobileOpen(false)} className="text-slate-400 lg:hidden"><X size={19}/></button>
          </div>

          <div className="px-4 pt-6">
            <div className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">Workspace</div>
            <button onClick={() => setNotice("Connect YouTube will be available in Phase 2.")} className="flex w-full items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 text-left hover:bg-white/[0.06]">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10 text-red-400"><Youtube size={19}/></div>
              <div className="min-w-0 flex-1"><div className="truncate text-xs font-semibold">Fizikadan dərslər</div><div className="mt-1 text-[10px] text-slate-500">Not connected</div></div>
              <ChevronDown size={14} className="text-slate-500"/>
            </button>
          </div>

          <nav className="flex-1 px-4 pt-7">
            <div className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">Main menu</div>
            <div className="space-y-1">
              {nav.map(({ label, icon: Icon }) => (
                <button key={label} onClick={() => choose(label)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] transition ${active === label ? "bg-blue-500/12 font-semibold text-blue-300 ring-1 ring-blue-400/15" : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"}`}>
                  <Icon size={17}/><span>{label}</span>
                  {label === "AutoPilot" && <span className="ml-auto rounded-md bg-amber-400/10 px-1.5 py-0.5 text-[9px] text-amber-300">SOON</span>}
                </button>
              ))}
            </div>
            <div className="mb-3 mt-8 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">Preferences</div>
            <button onClick={() => choose("Settings")} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] ${active === "Settings" ? "bg-blue-500/12 text-blue-300" : "text-slate-400 hover:bg-white/[0.04]"}`}><Settings size={17}/>Settings</button>
            <button onClick={() => setShowHelp(true)} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] text-slate-400 hover:bg-white/[0.04]"><CircleHelp size={17}/>Help center</button>
          </nav>

          <div className="m-4 rounded-xl border border-blue-400/10 bg-blue-500/[0.06] p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-200"><ShieldCheck size={15}/> Private workspace</div>
            <p className="mt-2 text-[11px] leading-5 text-slate-500">Single-owner mode. Your channel data stays under your account permissions.</p>
          </div>
          <div className="border-t border-white/[0.07] p-4">
            <div className="flex items-center gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-xs font-bold">U</div><div><div className="text-xs font-semibold">Channel Owner</div><div className="text-[10px] text-slate-500">Personal workspace</div></div><MoreHorizontal className="ml-auto text-slate-500" size={18}/></div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#080d18]/90 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
            <div className="flex items-center gap-3">
              <button onClick={() => setMobileOpen(true)} className="text-slate-400 lg:hidden"><Menu size={21}/></button>
              <div><div className="text-sm font-semibold">{pageTitle}</div><div className="mt-1 text-[10px] text-slate-500">Friday, December 11, 2026</div></div>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="hidden items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-[11px] text-slate-500 md:flex"><Search size={14}/> Search <kbd className="ml-5 rounded border border-white/10 px-1.5 py-0.5 text-[9px]">⌘ K</kbd></div>
              <button onClick={() => setNotice("Notifications are not configured yet.")} className="relative rounded-lg p-2 text-slate-400 hover:bg-white/[0.05]"><Activity size={18}/><span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-blue-400"/></button>
              <div className="h-8 w-8 rounded-full border border-white/10 bg-gradient-to-br from-blue-400 to-indigo-700"/>
            </div>
          </header>

          <div className="mx-auto max-w-[1450px] p-4 sm:p-7 lg:p-9">
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-300"><span className="h-1.5 w-1.5 rounded-full bg-blue-400"/> Personal AI workspace</div><h1 className="text-2xl font-semibold tracking-tight sm:text-[30px]">Good to see you.</h1><p className="mt-2 text-sm text-slate-500">Here’s your channel workspace at a glance.</p></div>
              <button onClick={() => { setActive("AI Assistant"); setPrompt("Analyze my channel and recommend the next best actions."); }} className="flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-950/40 transition hover:bg-blue-400"><Sparkles size={15}/> Ask PHYAI</button>
            </div>

            <div className="mb-6 flex items-center gap-3 rounded-xl border border-amber-400/15 bg-amber-400/[0.05] px-4 py-3 text-xs text-amber-200/90"><Clock3 size={16} className="shrink-0 text-amber-300"/><span>{notice}. All figures below are illustrative demo data, not live YouTube analytics.</span></div>

            {active === "AI Assistant" ? (
              <section className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1626]">
                <div className="border-b border-white/[0.07] p-5"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300"><Bot size={21}/></div><div><h2 className="text-sm font-semibold">PHYAI Assistant</h2><p className="mt-1 text-[11px] text-slate-500">Your channel strategy copilot · AI connection pending</p></div><span className="ml-auto rounded-full border border-amber-400/15 bg-amber-400/[0.06] px-2.5 py-1 text-[9px] text-amber-200">Preview</span></div></div>
                <div className="min-h-[350px] space-y-4 p-5">
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-blue-400/10 bg-blue-500/[0.07] p-4 text-sm leading-6 text-slate-300"><div className="mb-2 text-[10px] font-semibold text-blue-300">PHYAI</div>Hello! I’m your YouTube channel management assistant. Once the AI and YouTube integrations are configured, I’ll be able to analyze your channel and help plan its growth. What would you like to work on?</div>
                  {messages.map((m, i) => <div key={i} className={`max-w-[85%] rounded-2xl p-4 text-sm leading-6 ${m.role === "you" ? "ml-auto rounded-tr-sm bg-blue-600 text-white" : "rounded-tl-sm border border-white/[0.08] bg-white/[0.04] text-slate-300"}`}><div className="mb-1 text-[10px] font-semibold opacity-70">{m.role === "you" ? "YOU" : "PHYAI"}</div>{m.text}</div>)}
                  <div className="pt-2"><div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-600">Try asking</div><div className="flex flex-wrap gap-2">{suggestions.map(s => <button key={s} onClick={() => sendMessage(s)} className="rounded-full border border-white/[0.09] px-3 py-2 text-[11px] text-slate-400 transition hover:border-blue-400/30 hover:text-blue-200">{s}</button>)}</div></div>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }} className="flex gap-2 border-t border-white/[0.07] p-4"><input value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Ask PHYAI anything about your channel..." className="min-w-0 flex-1 rounded-xl border border-white/[0.08] bg-[#080d18] px-4 py-3 text-sm outline-none placeholder:text-slate-600 focus:border-blue-400/40"/><button aria-label="Send message" className="rounded-xl bg-blue-500 px-4 text-white hover:bg-blue-400"><Send size={17}/></button></form>
              </section>
            ) : active === "Overview" ? (
              <>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { label: "Total views", value: "—", sub: "Connect YouTube to load data", icon: BarChart3, color: "text-blue-300", bg: "bg-blue-400/10" },
                    { label: "Subscribers", value: "—", sub: "Live subscriber count unavailable", icon: Activity, color: "text-violet-300", bg: "bg-violet-400/10" },
                    { label: "Watch time", value: "—", sub: "Waiting for channel connection", icon: Clock3, color: "text-cyan-300", bg: "bg-cyan-400/10" },
                    { label: "Published videos", value: "—", sub: "Your video library will appear here", icon: Video, color: "text-emerald-300", bg: "bg-emerald-400/10" }
                  ].map((item) => <div key={item.label} className="rounded-2xl border border-white/[0.07] bg-[#0d1626] p-5"><div className="flex items-center justify-between"><span className="text-xs text-slate-400">{item.label}</span><span className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.bg} ${item.color}`}><item.icon size={18}/></span></div><div className="mt-5 text-3xl font-semibold tracking-tight">{item.value}</div><div className="mt-2 text-[10px] text-slate-600">{item.sub}</div></div>)}
                </div>

                <div className="mt-5 grid gap-5 xl:grid-cols-[1.65fr_1fr]">
                  <section className="rounded-2xl border border-white/[0.07] bg-[#0d1626] p-5">
                    <div className="flex items-start justify-between"><div><h2 className="text-sm font-semibold">Views overview</h2><p className="mt-1 text-[11px] text-slate-500">Illustrative trend · replace with YouTube Analytics</p></div><button className="rounded-lg border border-white/[0.08] px-3 py-2 text-[10px] text-slate-400">Last 7 days <ChevronDown size={12} className="ml-2 inline"/></button></div>
                    <div className="mt-6 h-[230px] w-full">
                      <ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}><defs><linearGradient id="viewsFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4388f5" stopOpacity={0.25}/><stop offset="95%" stopColor="#4388f5" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#ffffff0c" vertical={false}/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }}/><YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 10 }}/><Tooltip contentStyle={{ background: "#111c2e", border: "1px solid #ffffff18", borderRadius: 10, fontSize: 12 }}/><Area type="monotone" dataKey="views" stroke="#5595ff" strokeWidth={2} fill="url(#viewsFill)"/></AreaChart></ResponsiveContainer>
                    </div>
                  </section>
                  <section className="rounded-2xl border border-white/[0.07] bg-[#0d1626] p-5">
                    <div className="flex items-center justify-between"><h2 className="text-sm font-semibold">AI recommendations</h2><Sparkles size={16} className="text-blue-300"/></div>
                    <p className="mt-1 text-[11px] text-slate-500">Starter suggestions · not based on live analytics</p>
                    <div className="mt-5 space-y-3">
                      {[["01","Build a repeatable series","Create a recognizable weekly physics series."],["02","Strengthen the opening","Test a clear question in the first seconds."],["03","Review audience retention","Use retention data after connecting YouTube."]].map(([n,t,d]) => <div key={n} className="flex gap-3 rounded-xl bg-white/[0.025] p-3"><span className="pt-0.5 text-[10px] font-bold text-blue-300">{n}</span><div><div className="text-xs font-semibold">{t}</div><p className="mt-1 text-[11px] leading-5 text-slate-500">{d}</p></div></div>)}
                    </div>
                    <button onClick={() => setActive("AI Assistant")} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-400/20 py-3 text-xs font-semibold text-blue-300 hover:bg-blue-500/10">Open AI Assistant <Sparkles size={14}/></button>
                  </section>
                </div>

                <div className="mt-5 grid gap-5 lg:grid-cols-2">
                  <section className="rounded-2xl border border-white/[0.07] bg-[#0d1626] p-5"><div className="flex items-center justify-between"><h2 className="text-sm font-semibold">Recent videos</h2><button onClick={() => choose("Video Manager")} className="text-[11px] text-blue-300">View all</button></div><div className="flex min-h-[125px] flex-col items-center justify-center text-center"><div className="mb-3 rounded-xl bg-white/[0.04] p-3 text-slate-500"><Video size={20}/></div><p className="text-xs text-slate-400">No videos loaded yet</p><p className="mt-1 text-[10px] text-slate-600">Connect your YouTube channel in Phase 2.</p></div></section>
                  <section className="rounded-2xl border border-white/[0.07] bg-[#0d1626] p-5"><div className="flex items-center justify-between"><h2 className="text-sm font-semibold">Upcoming content</h2><button onClick={() => choose("Scheduler")} className="text-[11px] text-blue-300">Open calendar</button></div><div className="flex min-h-[125px] flex-col items-center justify-center text-center"><div className="mb-3 rounded-xl bg-white/[0.04] p-3 text-slate-500"><CalendarDays size={20}/></div><p className="text-xs text-slate-400">Your schedule is empty</p><p className="mt-1 text-[10px] text-slate-600">Content planning tools are coming next.</p></div></section>
                </div>
              </>
            ) : (
              <section className="rounded-2xl border border-white/[0.07] bg-[#0d1626] p-8 text-center sm:p-14"><div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300"><Command size={25}/></div><h2 className="text-lg font-semibold">{active}</h2><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">This module is included in the PHYAI architecture. Its functional implementation is scheduled for a later development phase.</p><button onClick={() => setActive("Overview")} className="mt-6 rounded-xl border border-white/10 px-4 py-2.5 text-xs text-slate-300 hover:bg-white/5">Back to overview</button></section>
            )}
            <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-5 text-[10px] text-slate-600 sm:flex-row"><span>PHYAI v0.1.0 · Phase 1 foundation</span><span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-amber-400"/> Demo mode · Integrations pending</span></footer>
          </div>
        </main>
      </div>
      {showHelp && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"><div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#111c2e] p-6"><h3 className="font-semibold">PHYAI help</h3><p className="mt-2 text-sm leading-6 text-slate-400">This is the Phase 1 interface preview. YouTube OAuth, live analytics and the AI model will be connected in later phases.</p><button onClick={() => setShowHelp(false)} className="mt-5 w-full rounded-xl bg-blue-500 py-3 text-sm font-semibold">Got it</button></div></div>}
    </div>
  );
}
