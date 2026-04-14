"use client";

import { useEffect, useMemo, useState } from "react";
import Chronometer from "./Chronometer";
import {
  LAUNCH_DATE,
  PHASES,
  TASKS,
  TRACKS,
  TRACK_COLORS,
  type Task,
  type TrackId,
  type Phase,
  type Priority,
  parseDate,
  fmtDate,
  daysBetween,
} from "@/lib/launch-data";

type ViewMode = "phase" | "track" | "date";
type PriorityFilter = "all" | Priority;
type StatusFilter = "all" | "open" | "done";

const STORAGE_KEY = "tf-launch-checked";

function useCheckedState() {
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setChecked(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);

  const toggle = (id: number) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  return { checked, toggle, hydrated };
}

function useNow() {
  // Today, refreshed at mount — the chronometer is a live instrument.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    // refresh at midnight
    const tick = () => {
      const d = new Date();
      const tomorrow = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 0, 5);
      const ms = tomorrow.getTime() - d.getTime();
      return setTimeout(() => setNow(new Date()), Math.max(60_000, ms));
    };
    const t = tick();
    return () => clearTimeout(t);
  }, []);
  return now;
}

export default function MissionConsole() {
  const { checked, toggle, hydrated } = useCheckedState();
  const now = useNow();

  const [view, setView] = useState<ViewMode>("phase");
  const [trackF, setTrackF] = useState<"all" | TrackId>("all");
  const [phaseF, setPhaseF] = useState<"all" | Phase["id"]>("all");
  const [priorityF, setPriorityF] = useState<PriorityFilter>("all");
  const [statusF, setStatusF] = useState<StatusFilter>("all");
  const [q, setQ] = useState("");

  const today = now ?? new Date("2026-04-14T00:00:00");
  const daysOut = daysBetween(today, LAUNCH_DATE);
  const currentPhase = PHASES.find(
    (p) => today >= parseDate(p.start) && today <= parseDate(p.end),
  ) ?? PHASES[0];

  const filtered = useMemo(() => {
    const query = q.toLowerCase();
    return TASKS.filter((t) => {
      if (trackF !== "all" && t.track !== trackF) return false;
      if (phaseF !== "all" && t.phase !== phaseF) return false;
      if (priorityF !== "all" && t.priority !== priorityF) return false;
      if (statusF === "open" && checked[t.id]) return false;
      if (statusF === "done" && !checked[t.id]) return false;
      if (query && !(t.title + " " + t.detail).toLowerCase().includes(query)) return false;
      return true;
    });
  }, [trackF, phaseF, priorityF, statusF, q, checked]);

  // Stats
  const total = TASKS.length;
  const done = Object.values(checked).filter(Boolean).length;
  const milestonesOpen = TASKS.filter((t) => t.priority === "milestone" && !checked[t.id]).length;
  const overdue = TASKS.filter((t) => !checked[t.id] && parseDate(t.date) < today).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  // Group tasks for rendering
  const groups = useMemo(() => {
    const sortByDate = (a: Task, b: Task) =>
      parseDate(a.date).getTime() - parseDate(b.date).getTime();

    if (view === "phase") {
      return PHASES.map((p) => ({
        key: p.id,
        title: p.name,
        dates: p.dates,
        tasks: filtered.filter((t) => t.phase === p.id).sort(sortByDate),
      })).filter((g) => g.tasks.length > 0);
    }
    if (view === "track") {
      return (Object.keys(TRACKS) as TrackId[])
        .map((tk) => ({
          key: tk,
          title: TRACKS[tk],
          dates: "",
          tasks: filtered.filter((t) => t.track === tk).sort(sortByDate),
        }))
        .filter((g) => g.tasks.length > 0);
    }
    return [
      {
        key: "date",
        title: "",
        dates: "",
        tasks: [...filtered].sort(sortByDate),
      },
    ].filter((g) => g.tasks.length > 0);
  }, [filtered, view]);

  return (
    <>
      <div className="masthead">
        <div className="monogram">T · F</div>
        <h1 className="masthead-title">
          The Ninety-Day <em>Manifest</em>
        </h1>
        <p className="subtitle">
          The Social Life of Small Enclosed Spaces
          <span className="sep">◆</span>
          Launch · July 14, 2026
          <span className="sep">◆</span>
          Prepared by Meridian
        </p>
      </div>

      {/* Instrument panel */}
      <div className="panel">
        <span className="rivet tl" />
        <span className="rivet tr" />
        <span className="rivet bl" />
        <span className="rivet br" />

        <div className="instrument-cluster">
          <div className="chrono-wrap">
            <Chronometer daysOut={daysOut} />
          </div>

          <div className="cluster-right">
            <div className="phase-card">
              <div className="phase-card-label">Current Phase</div>
              <div className="phase-card-name">{currentPhase.name}</div>
              <div className="phase-card-dates">{currentPhase.dates}</div>
            </div>

            <div className="gauge-row">
              <div className="gauge">
                <div className="gauge-num">{total}</div>
                <div className="gauge-label">Total</div>
              </div>
              <div className="gauge">
                <div className="gauge-num">{hydrated ? done : 0}</div>
                <div className="gauge-label">Done</div>
              </div>
              <div className="gauge accent">
                <div className="gauge-num">{hydrated ? milestonesOpen : TASKS.filter((t) => t.priority === "milestone").length}</div>
                <div className="gauge-label">Milestones</div>
              </div>
              <div className="gauge warn">
                <div className="gauge-num">{hydrated ? overdue : 0}</div>
                <div className="gauge-label">Overdue</div>
              </div>
            </div>

            <div className="progress-arc-wrap">
              <span className="progress-arc-label">Completion</span>
              <div className="progress-track">
                <div className="progress-bar-v2" style={{ width: `${pct}%` }} />
              </div>
              <span className="progress-arc-pct">{pct}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Strategy ledger */}
      <div className="panel">
        <span className="rivet tl" />
        <span className="rivet tr" />
        <span className="rivet bl" />
        <span className="rivet br" />
        <div className="section-note">
          <strong className="strategy-heading">The core strategy in five lines.</strong>
          <div className="strategy-row">
            <div>
              <strong>Distribution</strong>Wide. KDP + Apple + Kobo + Google via D2D. IngramSpark + KDP Print for physical. ACX + Findaway for audio.
            </div>
            <div>
              <strong>Pricing</strong>Kindle $7.99 launch. Raise to $9.99 at T+30 if Amazon rank holds. Hardcover premium via IngramSpark.
            </div>
            <div>
              <strong>The list</strong>Modus stays sacred. Three bridge essays feed a separate fiction list. Target 500–750 founding readers.
            </div>
            <div>
              <strong>PR</strong>No tour. One or two tier-1 podcasts. VA handles scheduling. Warm intros only.
            </div>
            <div>
              <strong>Series</strong>Book 2 at T+90 (Oct 14). Alpha drop to $127+ patrons in August. Audiobook releases October.
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="legend">
        {(Object.keys(TRACKS) as TrackId[]).map((tk) => (
          <span key={tk}>
            <span className="dot" style={{ background: TRACK_COLORS[tk] }} />
            {TRACKS[tk]}
          </span>
        ))}
        <span>◆ = Milestone</span>
      </div>

      {/* Controls */}
      <div className="controls">
        <div className="filter-group">
          <span className="filter-label">Track</span>
          <select value={trackF} onChange={(e) => setTrackF(e.target.value as "all" | TrackId)}>
            <option value="all">All tracks</option>
            {(Object.keys(TRACKS) as TrackId[]).map((tk) => (
              <option key={tk} value={tk}>
                {TRACKS[tk]}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <span className="filter-label">Phase</span>
          <select value={phaseF} onChange={(e) => setPhaseF(e.target.value as "all" | Phase["id"])}>
            <option value="all">All phases</option>
            {PHASES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <span className="filter-label">Priority</span>
          <select value={priorityF} onChange={(e) => setPriorityF(e.target.value as PriorityFilter)}>
            <option value="all">All</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
            <option value="milestone">Milestones only</option>
          </select>
        </div>
        <div className="filter-group">
          <span className="filter-label">Status</span>
          <select value={statusF} onChange={(e) => setStatusF(e.target.value as StatusFilter)}>
            <option value="all">All</option>
            <option value="open">Open</option>
            <option value="done">Done</option>
          </select>
        </div>
        <div className="filter-group">
          <span className="filter-label">Search</span>
          <input
            type="text"
            placeholder="Search tasks..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            style={{ width: 200 }}
          />
        </div>
        <div className="view-toggle">
          <button className={view === "phase" ? "active" : ""} onClick={() => setView("phase")}>
            By Phase
          </button>
          <button className={view === "track" ? "active" : ""} onClick={() => setView("track")}>
            By Track
          </button>
          <button className={view === "date" ? "active" : ""} onClick={() => setView("date")}>
            By Date
          </button>
        </div>
      </div>

      {/* Task groups */}
      {groups.map((g) => (
        <div key={g.key} className="phase-frame">
          {g.title && (
            <div className="phase-header">
              <h2>{g.title}</h2>
              {g.dates && <span className="phase-dates">{g.dates}</span>}
              <span className="phase-count">{g.tasks.length} tasks</span>
            </div>
          )}
          {g.tasks.map((t) => (
            <TaskRow
              key={t.id}
              task={t}
              checked={!!checked[t.id]}
              today={today}
              onToggle={() => toggle(t.id)}
            />
          ))}
        </div>
      ))}
    </>
  );
}

function TaskRow({
  task,
  checked,
  today,
  onToggle,
}: {
  task: Task;
  checked: boolean;
  today: Date;
  onToggle: () => void;
}) {
  const d = parseDate(task.date);
  const overdue = !checked && d < today;
  const isMilestone = task.priority === "milestone";
  const classes = ["task"];
  if (checked) classes.push("done");
  if (isMilestone) classes.push("milestone");
  const priorityLabel = isMilestone ? "◆ MS" : task.priority.toUpperCase();

  return (
    <div className={classes.join(" ")}>
      <input type="checkbox" checked={checked} onChange={onToggle} />
      <span className="date">
        {overdue ? (
          <span className="overdue">
            {fmtDate(task.date)} ⚠
          </span>
        ) : (
          fmtDate(task.date)
        )}
      </span>
      <span
        className="track-badge"
        style={{ color: TRACK_COLORS[task.track] }}
      >
        {TRACKS[task.track]}
      </span>
      <span className={`priority-badge prio-${task.priority}`}>{priorityLabel}</span>
      <div className="task-body">
        <div className="task-title">
          {isMilestone && <span className="milestone-star">◆</span>}
          {task.title}
        </div>
        <div
          className="task-detail"
          dangerouslySetInnerHTML={{ __html: task.detail }}
        />
      </div>
    </div>
  );
}
