"use client";

import Link from "next/link";
import { useState } from "react";
import {
  projects,
  stats,
  workColumns,
  workers,
  workerStatus,
  type Project,
} from "@/lib/projects";
import s from "./hub.module.css";

// Internal hub: your private view of every project.
// Everything here is sample content until it's wired up to Supabase, Vercel and GitHub.

type TabId = "projects" | "work" | "team" | "learn";

const TABS: { id: TabId; label: string; count: number; icon: string }[] = [
  { id: "projects", label: "Projects", count: projects.length, icon: "M3 7h18M3 7v12h18V7M8 7V4h8v3" },
  { id: "work", label: "Work", count: workColumns.reduce((n, c) => n + c.cards.length, 0), icon: "M4 4h5v16H4zM10 4h5v10h-5zM16 4h4v7h-4z" },
  {
    id: "team",
    label: "Team",
    count: workers.length,
    icon: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a7 7 0 0 1 14 0v1M17 3.5a4 4 0 0 1 0 7M22 21v-1a6 6 0 0 0-3-5.2",
  },
  { id: "learn", label: "Learn", count: 12, icon: "M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z" },
];

const RING_R = 85;
const RING_C = 2 * Math.PI * RING_R;

const byId = (id: Project["id"]) => projects.find((p) => p.id === id)!;

function ProjectCard({ p }: { p: Project }) {
  const dash = `${((RING_C * p.pct) / 100).toFixed(1)} ${RING_C.toFixed(1)}`;
  return (
    <a href={p.url} className={s.projectCard} target="_blank" rel="noreferrer">
      <div
        aria-hidden="true"
        className={s.glow}
        style={{ background: `radial-gradient(closest-side, ${p.glow}, transparent)` }}
      />
      <div className={s.ringWrap}>
        <svg width="190" height="190" viewBox="0 0 190 190" role="img" aria-label={`${p.pct} percent done`}>
          <circle cx="95" cy="95" r={RING_R} fill="none" stroke="#2A2A2E" strokeWidth="10" />
          <circle
            cx="95"
            cy="95"
            r={RING_R}
            fill="none"
            stroke={p.ring}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={dash}
            transform="rotate(-90 95 95)"
          />
        </svg>
        <div className={s.ringLogo}>
          <img src="/images/gsla-logo-white.png" alt="GSLA logo" width={96} />
        </div>
      </div>
      <div className={s.cardBody}>
        <span className={s.cardTop}>
          <span className={s.cardTeam} style={{ color: p.ring }}>
            {p.team}
          </span>
          <span className={s.cardPct}>{p.pct}%</span>
        </span>
        <span className={s.cardName}>{p.name}</span>
        <span className={s.cardSite}>{p.site}</span>
        <span className={s.cardFoot}>
          <span className={s.cardStatus}>
            <span className={s.dot} />
            Live · {p.db}
          </span>
          <span className={s.cardOpen}>Open ›</span>
        </span>
      </div>
    </a>
  );
}

export default function Hub() {
  const [tab, setTab] = useState<TabId>("projects");

  return (
    <div className={s.page}>
      <header className={s.header}>
        <div className={s.headerInner}>
          <Link href="/" className={s.brand}>
            OrganisedMinds<span>OS</span>
          </Link>
          <div role="tablist" aria-label="Sections" className={s.tabsWrap}>
            <div className={s.tabs}>
              {TABS.map((t) => {
                const on = t.id === tab;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setTab(t.id)}
                    className={`${s.tab} ${on ? s.tabOn : ""}`}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={t.icon} />
                    </svg>
                    {t.label}
                    <span className={s.tabCount}>{t.count}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <span className={s.avatarWrap}>
            <span aria-label="Mark" className={s.avatar}>
              M
            </span>
          </span>
        </div>
      </header>

      <main className={s.main}>
        {tab === "projects" && (
          <>
            <section className={s.hero}>
              <h1>Your projects.</h1>
              <p>Everything you&apos;re building, in one place.</p>
            </section>
            <div className={s.projectGrid}>
              {projects.map((p) => (
                <ProjectCard key={p.id} p={p} />
              ))}
            </div>
            <div className={s.statGrid}>
              {stats.map((st) => (
                <div key={st.label} className={s.stat}>
                  <div className={s.statValue}>{st.value}</div>
                  <div className={s.statLabel}>{st.label}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "work" && (
          <section className={s.section}>
            <h2>Work in motion.</h2>
            <p className={s.sectionSub}>Every work order, from to do to done.</p>
            <div className={s.colGrid}>
              {workColumns.map((c) => (
                <div key={c.title} className={s.col}>
                  <div className={s.colHead}>
                    <span>{c.title}</span>
                    <span className={s.colCount}>{c.cards.length}</span>
                  </div>
                  {c.cards.map((k) => {
                    const p = byId(k.project);
                    return (
                      <div key={k.title} className={s.workCard}>
                        <span className={s.workProject} style={{ color: p.ring }}>
                          {p.name}
                        </span>
                        <span className={s.workTitle} style={{ color: k.done ? "#86868B" : "#F5F5F7" }}>
                          {k.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === "team" && (
          <section className={s.section}>
            <h2>Your team.</h2>
            <p className={s.sectionSub}>AI workers, and what each one is on.</p>
            <div className={s.workerList}>
              {workers.map((w) => (
                <div key={w.name} className={s.worker}>
                  <span className={s.workerInitial} style={{ background: w.color }}>
                    {w.name[0]}
                  </span>
                  <span className={s.workerText}>
                    <span className={s.workerName}>{w.name}</span>
                    <span className={s.workerTask}>{w.task}</span>
                  </span>
                  <span className={s.workerStatus} style={{ color: workerStatus[w.status].ink }}>
                    {workerStatus[w.status].label}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === "learn" && (
          <section className={`${s.section} ${s.learn}`}>
            <h2>Learn.</h2>
            <p className={s.sectionSub}>In plain English.</p>
            <div className={s.learnCard}>
              <div aria-hidden="true" className={s.learnGlow} />
              <span className={s.learnKicker}>Word of the week</span>
              <span className={s.learnTerm}>Row Level Security</span>
              <span className={s.learnText}>
                A bouncer checking every name against the guest list, not just checking the door is shut.
              </span>
              <a href="#learn" className={s.learnBtn}>
                Open glossary
              </a>
            </div>
          </section>
        )}

        <p className={s.note}>Progress, statuses, work orders and workers shown here are sample content.</p>
      </main>
    </div>
  );
}
