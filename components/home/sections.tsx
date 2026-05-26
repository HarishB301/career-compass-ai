"use client";

import { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Lightbulb,
  MessageCircle,
  Network,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  AppStage,
  ChatMessage,
  MonthPlan,
  Plan,
  TaskStatus,
  UserProfile,
} from "@/lib/career-types";

function calculateMonthProgress(month: MonthPlan): number {
  if (!month.tasks.length) return 0;
  const progressUnits = month.tasks.reduce((sum, task) => {
    if (task.status === "complete") return sum + 1;
    if (task.status === "in_progress") return sum + 0.5;
    return sum;
  }, 0);
  return Math.round((progressUnits / month.tasks.length) * 100);
}

function calculatePlanProgress(plan: Plan | null): number {
  if (!plan) return 0;
  const allTasks = plan.months.flatMap((m) => m.tasks);
  if (!allTasks.length) return 0;
  const progressUnits = allTasks.reduce((sum, task) => {
    if (task.status === "complete") return sum + 1;
    if (task.status === "in_progress") return sum + 0.5;
    return sum;
  }, 0);
  return Math.round((progressUnits / allTasks.length) * 100);
}

function formatTimestamp(ts: number) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(ts);
}

function JakeBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase text-emerald-400 shadow-sm shadow-emerald-400/10">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
      </span>
      Live
    </span>
  );
}

export function Navbar() {
  return (
    <nav className="rounded-2xl border border-white/[0.06] bg-white/[0.03] px-5 py-3.5 shadow-xl shadow-black/20 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-xs font-black text-slate-900 shadow-lg shadow-amber-500/30">
            CC
            <div className="absolute inset-0 rounded-xl ring-1 ring-amber-400/50" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight text-black-500">Career Compass AI</p>
            <p className="text-[10px] tracking-wider text-slate-500 uppercase font-medium">Private · Personalized · Powered by AI</p>
          </div>
        </div>
      </div>
    </nav>
  );
}

export function Header({
  stage,
  profile,
}: {
  stage: AppStage;
  profile: UserProfile | null;
}) {
  return (
    <header className="space-y-4">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1.5 text-[11px] text-slate-400 shadow-sm backdrop-blur-sm">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-[9px] font-black text-slate-900">
          CC
        </span>
        <span className="flex items-center gap-1.5 font-medium tracking-wide">
          Career Compass AI
          {stage === "plan" && (
            <>
              <span className="text-slate-600">·</span>
              <span className="flex items-center gap-1 text-amber-400">
                <Sparkles className="h-3 w-3" />
                AI-Powered Journey
              </span>
            </>
          )}
        </span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="bg-gradient-to-br from-white via-slate-900 to-slate-900 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-5xl leading-none">
            {profile?.name
              ? `Welcome back,\n${profile.name}.`
              : "Chart your path\nto success."}
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-400">
            {stage === "onboarding"
              ? "Tell us where you are today, and we'll build a personalized 12‑month roadmap to get you where you want to be."
              : "You're on a 12‑month journey—one month at a time. Track progress, adapt as needed, and let Hari guide you."}
          </p>
        </div>
        {stage === "plan" && profile && (
          <div className="flex gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/20 bg-amber-400/10 px-3.5 py-1.5 text-amber-300 font-medium shadow-sm shadow-amber-400/5">
              <Target className="h-3.5 w-3.5" />
              {profile.desiredRole}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1.5 text-slate-300 font-medium">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              {profile.timePerWeek}
            </span>
          </div>
        )}
      </div>
    </header>
  );
}

export function OnboardingCard({
  onSubmit,
  isGeneratingPlan,
  generationStepText,
}: {
  onSubmit: (profile: UserProfile) => Promise<void>;
  isGeneratingPlan: boolean;
  generationStepText: string;
}) {
  const [form, setForm] = useState<UserProfile>({
    name: "",
    currentRole: "",
    yearsExperience: "",
    desiredRole: "",
    timePerWeek: "",
    constraints: "",
    challenges: "",
  });
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  const isValid =
    form.name.trim() &&
    form.currentRole.trim() &&
    form.desiredRole.trim() &&
    form.timePerWeek.trim();

  const handleChange = (field: keyof UserProfile, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || isGeneratingPlan) return;
    await onSubmit(form);
  };

  const inputClass =
    "w-full rounded-xl border border-white/[0.07] bg-white/[0.04] px-4 py-3 text-sm text-white shadow-sm backdrop-blur-sm transition-all placeholder:text-slate-600 hover:border-amber-400/30 hover:bg-white/[0.06] focus:border-amber-400/60 focus:bg-white/[0.07] focus:outline-none focus:ring-2 focus:ring-amber-400/15 disabled:opacity-40";

  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-slate-900/90 via-slate-900/90 to-slate-900/90 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8 ">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-amber-500/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-orange-500/5 blur-2xl" />

      <div className="relative mb-7 flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/25">
            <Target className="h-5 w-5 text-slate-900" />
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-white">
              Start with your career destination
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              A few questions so we can shape a realistic, personalized 12‑month roadmap.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-400 ring-1 ring-amber-400/20">
          <Sparkles className="h-3 w-3" />
          Step1
        </span>
      </div>

      <form className="relative grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        {isGeneratingPlan && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 rounded-2xl bg-slate-900/95 backdrop-blur-md">
            <div className="relative">
              <div className="h-14 w-14 animate-spin rounded-full border-2 border-white/10 border-t-amber-400" />
              <Sparkles className="absolute inset-0 m-auto h-5 w-5 text-amber-400" />
            </div>
            <p className="text-base font-bold tracking-tight text-white">Generating your plan...</p>
            <p className="max-w-xs text-center text-sm text-slate-400">{generationStepText}</p>
            <div className="h-1 w-56 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-amber-400 to-orange-400" />
            </div>
          </div>
        )}

        {[
          { field: "name" as const, label: "Name", placeholder: "Alex", icon: Users },
          { field: "currentRole" as const, label: "Current role", placeholder: "e.g. Support Engineer", icon: Briefcase },
          { field: "yearsExperience" as const, label: "Years of experience", placeholder: "e.g. 3", icon: Calendar },
          { field: "desiredRole" as const, label: "Target role / goal", placeholder: "e.g. Senior Frontend Engineer", icon: Target },
          { field: "timePerWeek" as const, label: "Time you can invest per week", placeholder: "e.g. 5–8 hours", icon: Clock },
          { field: "constraints" as const, label: "Constraints (optional)", placeholder: "e.g. full‑time job, family, budget", icon: Zap },
        ].map(({ field, label, placeholder, icon: Icon }) => (
          <div key={field} className="space-y-2">
            <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
              <Icon className="h-3 w-3 text-amber-400/70" />
              {label}
            </label>
            <input
              ref={field === "name" ? nameInputRef : undefined}
              disabled={isGeneratingPlan}
              className={inputClass}
              placeholder={placeholder}
              value={form[field]}
              onChange={(e) => handleChange(field, e.target.value)}
            />
          </div>
        ))}

        <div className="space-y-2 md:col-span-2">
          <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
            <Lightbulb className="h-3 w-3 text-amber-400/70" />
            Biggest challenges (optional)
          </label>
          <textarea
            rows={3}
            disabled={isGeneratingPlan}
            className={cn(inputClass, "resize-none")}
            placeholder="What tends to get in the way? Confidence, time, direction, something else?"
            value={form.challenges}
            onChange={(e) => handleChange("challenges", e.target.value)}
          />
        </div>

        <div className="md:col-span-2 mt-2 flex flex-wrap items-center justify-between gap-4">
          <p className="flex items-center gap-1.5 text-xs leading-snug text-slate-500">
            <Lightbulb className="h-3.5 w-3.5 text-amber-400/60" />
            We'll use this to sketch a realistic, focused path. Adjust anytime with Hari.
          </p>
          <button
            type="submit"
            disabled={!isValid || isGeneratingPlan}
            className={cn(
              "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-7 py-3 text-sm font-bold text-slate-900 shadow-xl shadow-amber-500/30 transition-all hover:shadow-2xl hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:shadow-none",
              isGeneratingPlan && "animate-pulse"
            )}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            {isGeneratingPlan ? (
              <>
                <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-slate-900/30 border-t-slate-900" />
                Generating your 12-month plan...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
                Generate my 12‑month plan
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}

export function PlanSection({
  profile,
  plan,
  selectedMonth,
  onSelectMonth,
  onUpdateTaskStatus,
  onStartMonth,
}: {
  profile: UserProfile | null;
  plan: Plan;
  selectedMonth: MonthPlan | null;
  onSelectMonth: (id: string) => void;
  onUpdateTaskStatus: (monthId: string, taskId: string, status: TaskStatus) => void;
  onStartMonth: (monthId: string) => void;
}) {
  const overall = calculatePlanProgress(plan);

  return (
    <section className="space-y-5">
      {/* Progress header */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.07]  bg-gradient-to-br from-slate-900/90 to-slate-900/90 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-6">
        <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 -translate-y-1/4 translate-x-1/4 rounded-full bg-amber-500/8 blur-3xl" />
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/25">
              <TrendingUp className="h-5 w-5 text-slate-900" />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight text-white">Your 12‑month journey</h2>
              <p className="mt-1 max-w-md text-sm leading-relaxed text-slate-400">
                {profile?.desiredRole
                  ? `A realistic path from ${profile.currentRole || "where you are now"} to ${profile.desiredRole}.`
                  : "A structured plan that turns long‑term goals into monthly, doable steps."}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-3">
            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">Overall progress</p>
              <p className="text-3xl font-black tracking-tight text-white">
                {overall}
                <span className="text-base font-medium text-slate-500">%</span>
              </p>
            </div>
            <div className="relative h-1.5 w-44 overflow-hidden rounded-full bg-white/10">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 shadow-sm shadow-amber-400/50 transition-all duration-700"
                style={{ width: `${overall}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1.5fr)]">
        {/* Month grid */}
        <div className="space-y-4 rounded-2xl border border-white/[0.07] bg-gradient-to-br from-slate-900/90 to-slate-900/90 p-4 shadow-xl shadow-black/50 backdrop-blur-xl sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-amber-400" />
              <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Monthly themes</p>
            </div>
            <span className="text-[10px] font-medium text-slate-600">{plan.months.length} months</span>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {plan.months.map((month) => {
              const monthProgress = calculateMonthProgress(month);
              const isActive = selectedMonth?.id === month.id;
              const isStarted = month.tasks.some((task) => task.status !== "not_started");
              return (
                <button
                  key={month.id}
                  type="button"
                  onClick={() => onSelectMonth(month.id)}
                  className={cn(
                    "group relative flex flex-col items-start gap-2.5 overflow-hidden rounded-xl border px-3.5 py-3 text-left text-xs transition-all duration-200",
                    isActive
                      ? "border-amber-400/40 bg-amber-400/8 shadow-lg shadow-amber-400/10"
                      : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.05]"
                  )}
                >
                  {isActive && (
                    <div className="pointer-events-none absolute right-0 top-0 h-20 w-20 -translate-y-1/2 translate-x-1/2 rounded-full bg-amber-400/15 blur-2xl" />
                  )}
                  <div className="relative flex w-full items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[10px] font-black transition-all",
                          isActive
                            ? "bg-gradient-to-br from-amber-400 to-orange-500 text-slate-900 shadow-md shadow-amber-400/30"
                            : "bg-white/[0.06] text-slate-500 group-hover:bg-white/[0.10] group-hover:text-slate-300"
                        )}
                      >
                        {month.index}
                      </span>
                      <div className={cn("text-sm font-bold leading-tight", isActive ? "text-white" : "text-slate-300 group-hover:text-white transition-colors")}>
                        {month.title}
                      </div>
                    </div>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-bold",
                        monthProgress === 100
                          ? "bg-emerald-400/15 text-emerald-400"
                          : isActive
                          ? "bg-amber-400/15 text-amber-400"
                          : "bg-white/[0.06] text-slate-500"
                      )}
                    >
                      {monthProgress}%
                    </span>
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                      isStarted
                        ? "bg-emerald-400/10 text-emerald-400"
                        : "bg-white/[0.04] text-slate-600"
                    )}
                  >
                    {isStarted ? "● Started" : "○ Not started"}
                  </span>
                  <p className="relative line-clamp-2 text-xs leading-relaxed text-slate-500 group-hover:text-slate-400 transition-colors">{month.theme}</p>
                  <div className="relative mt-0.5 h-0.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-700",
                        monthProgress === 100
                          ? "bg-gradient-to-r from-emerald-400 to-emerald-300"
                          : "bg-gradient-to-r from-amber-400 to-orange-400"
                      )}
                      style={{ width: `${monthProgress}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Task detail */}
        <div className="space-y-4 rounded-2xl border border-white/[0.07] bg-gradient-to-br from-slate-900/90 to-slate-900/90 p-4 shadow-xl shadow-black/20 backdrop-blur-xl sm:p-5">
          {selectedMonth ? (
            <>
              {selectedMonth.tasks.every((task) => task.status === "not_started") && (
                <div className="rounded-xl border border-amber-400/20 bg-amber-800/5 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Ready to begin {selectedMonth.title}? Start now and we'll mark your first task as in progress.
                    </p>
                    <button
                      type="button"
                      onClick={() => onStartMonth(selectedMonth.id)}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2 text-[11px] font-bold text-slate-900 shadow-lg shadow-amber-400/20 transition-all hover:scale-[1.03] hover:shadow-amber-400/30 active:scale-[0.97]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Start this month
                    </button>
                  </div>
                </div>
              )}
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600">
                    Focus for {selectedMonth.title.toLowerCase()}
                  </p>
                  <h3 className="mt-1.5 text-base font-bold leading-tight text-white">{selectedMonth.theme}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{selectedMonth.summary}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Complete</p>
                  <p className="mt-1 text-3xl font-black tracking-tight text-white">
                    {calculateMonthProgress(selectedMonth)}
                    <span className="text-sm font-medium text-slate-500">%</span>
                  </p>
                </div>
              </div>
              <div className="mt-4 space-y-2.5">
                {selectedMonth.tasks.map((task) => {
                  const categoryIcon = {
                    learning: Lightbulb,
                    practice: Target,
                    networking: Network,
                    reflection: Sparkles,
                  }[task.category] || Briefcase;
                  const CategoryIcon = categoryIcon;

                  return (
                    <div
                      key={task.id}
                      className="group flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 text-xs transition-all duration-200 hover:border-white/[0.10] hover:bg-white/[0.04]"
                    >
                      <div className="mt-0.5 shrink-0">
                        <StatusPill
                          status={task.status}
                          onChange={(next) => onUpdateTaskStatus(selectedMonth.id, task.id, next)}
                        />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start gap-2.5">
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 ring-1 ring-amber-400/20">
                            <CategoryIcon className="h-3.5 w-3.5 text-amber-400" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-bold leading-tight text-slate-200">{task.title}</p>
                            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-white/[0.05] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500 ring-1 ring-white/[0.05]">
                              {task.category}
                            </span>
                          </div>
                        </div>
                        <p className="text-xs leading-relaxed text-slate-500 group-hover:text-slate-400 transition-colors">{task.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-4 text-center">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-400/20 to-orange-500/10 ring-1 ring-amber-400/20">
                <Target className="h-9 w-9 text-amber-400/60" />
                <div className="absolute inset-0 rounded-3xl bg-amber-400/5 blur-xl" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-300">Pick a month to see your focus tasks</p>
                <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-slate-500">
                  Each month balances learning, practice, networking, and reflection so you're always moving forward.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function StatusPill({
  status,
  onChange,
}: {
  status: TaskStatus;
  onChange: (next: TaskStatus) => void;
}) {
  const nextStatus: TaskStatus =
    status === "not_started" ? "in_progress" : status === "in_progress" ? "complete" : "not_started";
  const label = status === "not_started" ? "Not started" : status === "in_progress" ? "In progress" : "Done";
  const Icon = status === "complete" ? CheckCircle2 : status === "in_progress" ? Clock : Target;

  return (
    <button
      type="button"
      onClick={() => onChange(nextStatus)}
      className={cn(
        "group inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold shadow-sm transition-all duration-200 hover:scale-105 active:scale-95",
        status === "complete"
          ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-400 shadow-emerald-400/10 hover:shadow-emerald-400/20"
          : status === "in_progress"
          ? "border-amber-400/40 bg-amber-400/10 text-amber-400 shadow-amber-400/10 hover:shadow-amber-400/20"
          : "border-white/[0.08] bg-white/[0.04] text-slate-500 hover:border-white/[0.15] hover:text-slate-300"
      )}
    >
      <Icon className="h-3 w-3" />
      {label}
    </button>
  );
}

export function JakeChatPanel({
  messages,
  input,
  onInputChange,
  onSend,
  isSending,
}: {
  messages: ChatMessage[];
  input: string;
  onInputChange: (v: string) => void;
  onSend: () => void;
  isSending: boolean;
}) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages]);

  return (
    <section className="relative flex h-full w-full min-h-[320px] flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-slate-900/90 to-slate-900/90 p-4 text-xs shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-5">
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-amber-400/5 blur-3xl" />

      <div className="relative mb-4 flex items-start gap-3">
        <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-[11px] font-black text-slate-900 shadow-lg shadow-amber-500/25">
          J
          <div className="absolute inset-0 rounded-xl ring-1 ring-amber-400/40" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2.5">
            <h2 className="text-sm font-bold tracking-tight text-white">Hari, your career assistant</h2>
            <JakeBadge />
          </div>
          <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
            Ask about your plan, next steps, or how to adapt when things change.
          </p>
        </div>
      </div>

      <div className="relative mt-1 flex-1 overflow-hidden rounded-xl border border-white/[0.05] bg-black/20 p-2.5">
        <div ref={scrollContainerRef} className="flex h-full flex-col gap-3 overflow-y-auto pr-1">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex",
                msg.from === "user" ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-3.5 py-2.5 shadow-lg",
                  msg.from === "user"
                    ? "rounded-br-md bg-gradient-to-br from-amber-400 to-orange-500 text-slate-900 shadow-amber-500/20"
                    : "rounded-bl-md border border-white/[0.07] bg-white/[0.05] text-slate-200 shadow-black/20"
                )}
              >
                <p className="whitespace-pre-line text-xs leading-relaxed">{msg.content}</p>
                <div className="mt-2 flex items-center gap-1.5">
                  <div
                    className={cn(
                      "flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-black",
                      msg.from === "user"
                        ? "bg-slate-900/20 text-slate-900"
                        : "bg-amber-400/20 text-amber-400"
                    )}
                  >
                    {msg.from === "user" ? "Y" : "J"}
                  </div>
                  <p
                    className={cn(
                      "text-[9px] font-medium",
                      msg.from === "user" ? "text-slate-900/60" : "text-slate-600"
                    )}
                  >
                    {formatTimestamp(msg.timestamp)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form
        className="relative mt-4 flex items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          onSend();
        }}
      >
        <div className="relative flex-1">
          <textarea
            rows={3}
            className="h-10 w-full  resize-none overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.04] px-4 py-2.5 pr-10 text-xs text-white-800/90 shadow-sm backdrop-blur-sm transition-all placeholder:text-slate-600 hover:border-white/[0.12] hover:bg-white/[0.06] focus:border-amber-400/40 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-amber-400/10"
            placeholder="Ask Hari anything about your career journey..."
            value={input}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                onSend();
              }
            }}
          />
          <MessageCircle className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-700" />
        </div>
        <button
          type="submit"
          disabled={!input.trim() || isSending}
          className={cn(
            "group inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-5 text-xs font-bold text-slate-900 shadow-lg shadow-amber-500/25 transition-all hover:scale-[1.03] hover:shadow-xl hover:shadow-amber-500/30 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:shadow-none",
            isSending && "animate-pulse"
          )}
        >
          {isSending ? (
            <>
              <div className="h-3 w-3 animate-spin rounded-full border-2 border-slate-900/30 border-t-slate-900" />
              <span>Sending</span>
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5 transition-transform group-hover:rotate-12" />
              <span>Send</span>
            </>
          )}
        </button>
      </form>
    </section>
  );
}