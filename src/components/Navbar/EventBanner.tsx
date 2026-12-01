"use client";

import { useEffect, useState } from "react";

// Banner docked under the navbar for the next headline event.
// Belgium is on CET (UTC+1) in December, so all times below are +01:00.
type Phase = {
  // Phase is shown until this time, then the next phase takes over.
  until: number;
  title: string;
  subtitle: string;
  // Shorter copy for phones, where the banner row is tight.
  mobileTitle?: string;
  mobileSubtitle?: string;
  // Countdown target; omit to show the `status` text instead.
  countdownTo?: number;
  status?: string;
  links: { label: string; href: string; icon?: "play" }[];
};

const EVENT_START = new Date("2026-12-07T09:00:00+01:00").getTime();
const EVENT_END = new Date("2026-12-10T17:00:00+01:00").getTime();
const BOOTH_MAP_HREF = "https://unitedxr2026.expofp.com/?monash-nexus-for-emerging-technologies";

const PHASES: Phase[] = [
  {
    until: EVENT_START,
    title: "We're going to UnitedXR Europe!",
    subtitle: "07.12.26 – 10.12.26 · Belgium",
    mobileTitle: "UnitedXR Europe",
    mobileSubtitle: "07–10.12 · Belgium",
    countdownTo: EVENT_START,
    links: [{ label: "FIND OUR BOOTH", href: BOOTH_MAP_HREF }],
  },
  {
    until: EVENT_END,
    title: "We're at UnitedXR Europe",
    subtitle: "Booth S2 · Until 10.12 5PM CET",
    mobileTitle: "UnitedXR Europe",
    mobileSubtitle: "Booth S2 · Belgium",
    status: "Live now",
    links: [{ label: "FIND OUR BOOTH", href: BOOTH_MAP_HREF }],
  },
];

const pad = (n: number) => n.toString().padStart(2, "0");

const getRemaining = (target: number, now: number) => {
  const ms = Math.max(target - now, 0);
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor((ms % 86_400_000) / 3_600_000),
    minutes: Math.floor((ms % 3_600_000) / 60_000),
    seconds: Math.floor((ms % 60_000) / 1000),
  };
};

const buttonClass =
  "font-offbit-101 flex h-8 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#030CAB] px-3 text-xs md:flex-none md:text-sm tracking-wide text-white transition-all duration-500 [transition-timing-function:cubic-bezier(0,-0.03,0,1)] md:hover:-translate-y-0.5";

export function EventBanner({ scrolled }: { scrolled: boolean; }) {
  // null until mounted, so server and client render the same markup.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Before mount, render the first phase with placeholder digits.
  const phase = now === null ? PHASES[0] : PHASES.find((p) => now < p.until);
  if (!phase) return null;

  const links = phase.links.filter((l) => l.href);
  const remaining = phase.countdownTo ? getRemaining(phase.countdownTo, now ?? 0) : null;
  const cells: [string, number][] = remaining
    ? [
        ["D", remaining.days],
        ["H", remaining.hours],
        ["M", remaining.minutes],
        ["S", remaining.seconds],
      ]
    : [];

  return (
    <aside
      className={`nav-event-banner ${scrolled ? "scrolled" : ""}`}
      aria-label={phase.title}
    >
      <div className="flex w-full items-center justify-between gap-3 md:w-auto md:justify-start md:gap-6">
        <div className="flex min-w-0 flex-col">
          <p className="font-offbit flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white md:text-lg">
            <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[#DC003B]" aria-hidden="true" />
            <span className="md:hidden">{phase.mobileTitle ?? phase.title}</span>
            <span className="hidden md:inline">{phase.title}</span>
          </p>
          <p className="font-offbit-101 pl-3.5 text-xs uppercase tracking-wide text-white/85 md:text-sm">
            <span className="md:hidden">{phase.mobileSubtitle ?? phase.subtitle}</span>
            <span className="hidden md:inline">{phase.subtitle}</span>
          </p>
        </div>

        {remaining ? (
          <p
            className="font-offbit flex items-baseline gap-2 font-bold tabular-nums text-white md:gap-3"
            role="timer"
            aria-live="off"
          >
            {cells.map(([unit, value]) => (
              <span key={unit} className="flex items-baseline">
                <span className="text-base md:text-2xl">{now === null ? "--" : pad(value)}</span>
                <span className="font-offbit-101 ml-0.5 text-[10px] text-white/60 md:text-xs">{unit}</span>
              </span>
            ))}
          </p>
        ) : (
          phase.status && (
            <p className="font-offbit text-sm font-bold uppercase tracking-widest text-[#DC003B] md:text-lg">
              {phase.status}
            </p>
          )
        )}
      </div>

      {links.length > 0 && (
        <div className="flex w-full gap-2 md:w-auto md:gap-3">
          {links.map((link) => (
            <a
              key={link.label}
              data-ccursor
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass}
            >
              {link.icon === "play" && (
                <svg className="h-3 w-3 shrink-0" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                  <path d="M3 1.5v9l7.5-4.5z" />
                </svg>
              )}
              <span>{link.label}</span>
            </a>
          ))}
        </div>
      )}
    </aside>
  );
}
