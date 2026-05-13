import { useState, useEffect, useRef } from "react";
import type { ReactNode } from "react";
import {
  PROFILES,
  STAGES,
  ACTIVITIES,
  DETAIL_ACTIVITY_IDS,
  UNIVERSITIES,
  TREE_NODES,
  JOURNEY_STEPS,
  METRICS,
  SCHEDULE_BLOCKS,
  OPENING_EVENT,
  LUNCH_EVENT,
  REFLECTION_EVENT,
  FLOOR_ROOMS,
  type Stage,
  type Activity,
  type Speaker,
  type Org,
  type UniEntry,
  type FloorRoom,
  type ProfileSpeaker,
  type JourneyItem,
} from "@/data/forumData";

const TEAL = "#4DD9AC";
const YELLOW = "#F5E12B";
const PURPLE = "#6B21E8";
const UNBOUNDED = "'Unbounded', sans-serif";
const NUNITO = "'Nunito', sans-serif";

/* ─── Count-up hook ─── */
function useCountUp(target: string, duration = 1200) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const num = parseInt(target.replace(/\D/g, ""), 10);
    if (isNaN(num)) { setDisplay(target); return; }
    const suffix = target.replace(/[\d]/g, "");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = Date.now();
        const tick = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(String(Math.round(eased * num)) + suffix);
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);
  return { display, ref };
}

/* ─── Scroll progress ─── */
function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const handler = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return progress;
}

/* ─── Scroll spy ─── */
function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);
  return active;
}

/* ─── Fade-in on scroll ─── */
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
        obs.disconnect();
      }
    }, { threshold: 0.07 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useFadeIn();
  return (
    <div
      ref={ref}
      className={className}
      style={{ opacity: 0, transform: "translateY(22px)", transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ─── Design helpers ─── */
function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-black tracking-[0.18em] uppercase mb-2" style={{ color: TEAL, fontFamily: UNBOUNDED }}>
      {children}
    </p>
  );
}
function SectionTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`font-black leading-tight text-white ${className}`}
      style={{ fontFamily: UNBOUNDED, fontSize: "clamp(1.4rem, 3.5vw, 2.2rem)", letterSpacing: "-0.02em" }}>
      {children}
    </h2>
  );
}

function CabinetChip({ cabinet, color }: { cabinet: string; color: string }) {
  return (
    <span className="text-xs font-black px-1.5 py-0.5 rounded-md flex-shrink-0"
      style={{ background: color + "28", color: YELLOW, border: `1px solid ${color}50` }}>
      {/^\d/.test(cabinet) ? `каб. ${cabinet}` : cabinet}
    </span>
  );
}

function SpeakerBadge({ speaker }: { speaker: Speaker }) {
  return (
    <div className="inline-flex flex-col px-3 py-2 rounded-xl text-xs gap-0.5 w-full sm:w-auto"
      style={{ background: "rgba(107,33,232,0.35)", border: "1.5px solid rgba(139,63,255,0.45)" }}>
      <div className="flex items-start justify-between gap-2">
        <span className="font-black leading-snug text-white">{speaker.name}</span>
        {speaker.cabinet && <CabinetChip cabinet={speaker.cabinet} color={PURPLE} />}
      </div>
      <span className="font-medium leading-snug" style={{ color: "rgba(196,181,253,0.85)" }}>{speaker.role}</span>
      {speaker.topic && <span className="font-semibold italic leading-snug" style={{ color: TEAL }}>{speaker.topic}</span>}
    </div>
  );
}

function OrgBadge({ org }: { org: Org }) {
  return (
    <div className="inline-flex flex-col px-3 py-2 rounded-xl text-xs gap-0.5 w-full sm:w-auto"
      style={{ background: "rgba(77,217,172,0.1)", border: "1.5px solid rgba(77,217,172,0.32)" }}>
      <div className="flex items-start justify-between gap-2">
        <span className="font-black leading-snug" style={{ color: TEAL }}>{org.name}</span>
        {org.cabinet && <CabinetChip cabinet={org.cabinet} color={TEAL} />}
      </div>
      {org.role && <span className="font-medium leading-snug" style={{ color: "rgba(255,255,255,0.6)" }}>{org.role}</span>}
      {org.speakerName && (
        <span className="font-semibold leading-snug" style={{ color: "rgba(255,255,255,0.8)" }}>
          👤 {org.speakerName}{org.speakerRole ? ` · ${org.speakerRole}` : ""}
        </span>
      )}
      {org.topic && <span className="font-semibold italic leading-snug" style={{ color: YELLOW }}>{org.topic}</span>}
    </div>
  );
}

function ProfileSpeakerBadge({ speaker, color }: { speaker: ProfileSpeaker; color: string }) {
  return (
    <div className="flex items-start gap-2 px-3 py-2 rounded-xl text-xs"
      style={{ background: "rgba(255,255,255,0.07)", border: `1.5px solid ${color}45` }}>
      <span className="flex-shrink-0 mt-0.5 text-sm">👤</span>
      <div className="min-w-0">
        <p className="font-black leading-snug truncate text-white">{speaker.name}</p>
        <p className="font-medium leading-snug" style={{ color: color + "cc" }}>{speaker.role}</p>
      </div>
    </div>
  );
}

function UniEntryBadge({ entry }: { entry: UniEntry }) {
  const color = entry.color ?? "#2E4A7C";
  return (
    <div className="inline-flex flex-col px-3 py-2 rounded-xl text-xs gap-0.5 w-full sm:w-auto"
      style={{ background: color + "22", border: `1.5px solid ${color}60` }}>
      <div className="flex items-start justify-between gap-2">
        <span className="font-black leading-snug text-white">{entry.name}</span>
        <CabinetChip cabinet={entry.cabinet} color={color} />
      </div>
      <span className="font-medium leading-snug" style={{ color: "rgba(255,255,255,0.6)" }}>{entry.profile}</span>
    </div>
  );
}

/* ─── Detail card ─── */
function DetailCard({ activity }: { activity: Activity }) {
  const isLab = activity.id === "lab";
  const isUniversities = activity.id === "universities";
  const speakerLabel = isLab ? "ЕКСПЕРТИ" : "СПІКЕРИ";
  const orgLabel = isLab ? "ОРГАНІЗАЦІЇ та БІЗНЕСИ" : "ОРГАНІЗАЦІЇ";
  return (
    <div
      className="flex flex-col gap-3 p-4 sm:p-5 rounded-2xl h-full"
      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", transition: "transform 0.25s, border-color 0.25s" }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(77,217,172,0.45)"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)"; }}
      data-testid={`card-detail-${activity.id}`}
    >
      <div>
        <p className="text-xl sm:text-2xl font-black mb-0.5" style={{ color: YELLOW, fontFamily: UNBOUNDED }}>
          {activity.time}
          {activity.timeEnd && <span className="text-sm sm:text-base font-semibold ml-1" style={{ color: "rgba(255,255,255,0.35)" }}>– {activity.timeEnd}</span>}
        </p>
        <div className="flex items-center gap-1.5 mb-1">
          <span className="text-lg">{activity.emoji}</span>
          {activity.isParentTrack && (
            <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(77,217,172,0.15)", color: TEAL, border: `1px solid rgba(77,217,172,0.35)` }}>
              👨‍👩‍👧 Батьки
            </span>
          )}
        </div>
        <h3 className="text-sm sm:text-base font-black leading-tight text-white">{activity.title}</h3>
        <p className="text-xs font-medium mt-0.5" style={{ color: TEAL }}>📍 {activity.location}</p>
      </div>
      <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.58)" }}>{activity.description}</p>
      {activity.speakers && activity.speakers.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-black tracking-widest" style={{ color: TEAL }}>{speakerLabel}</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2">
            {activity.speakers.map((s, i) => <SpeakerBadge key={i} speaker={s} />)}
          </div>
        </div>
      )}
      {activity.uniEntries && activity.uniEntries.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-black tracking-widest" style={{ color: TEAL }}>УНІВЕРСИТЕТИ</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2">
            {activity.uniEntries.map((u, i) => <UniEntryBadge key={i} entry={u} />)}
          </div>
        </div>
      )}
      {activity.orgs && activity.orgs.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-black tracking-widest" style={{ color: TEAL }}>{isUniversities ? "УНІВЕРСИТЕТИ" : orgLabel}</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2">
            {activity.orgs.map((o, i) => <OrgBadge key={i} org={o} />)}
          </div>
        </div>
      )}
      {activity.bullets.length > 0 && (
        <ul className="space-y-1">
          {activity.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2 text-xs" style={{ color: "rgba(255,255,255,0.72)" }}>
              <span className="mt-0.5 flex-shrink-0" style={{ color: TEAL }}>→</span>{b}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ─── Inline expanded detail ─── */
function InlineDetail({ activityId }: { activityId: string }) {
  const activity = ACTIVITIES.find((a) => a.id === activityId);
  if (!activity) return null;
  const isLab = activity.id === "lab";
  const isUniversities = activity.id === "universities";
  const speakerLabel = isLab ? "ЕКСПЕРТИ" : "СПІКЕРИ";
  const orgLabel = isLab ? "ОРГАНІЗАЦІЇ та БІЗНЕСИ" : "ОРГАНІЗАЦІЇ";
  return (
    <div className="mx-3 sm:mx-4 mb-3 rounded-xl p-3 sm:p-4 flex flex-col gap-2.5"
      style={{ background: "rgba(107,33,232,0.2)", border: "1.5px solid rgba(139,63,255,0.3)" }}>
      <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>{activity.description}</p>
      {activity.speakers && activity.speakers.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-black tracking-widest" style={{ color: TEAL }}>{speakerLabel}</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-1.5">
            {activity.speakers.map((s, i) => <SpeakerBadge key={i} speaker={s} />)}
          </div>
        </div>
      )}
      {activity.uniEntries && activity.uniEntries.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-black tracking-widest" style={{ color: TEAL }}>УНІВЕРСИТЕТИ</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-1.5">
            {activity.uniEntries.map((u, i) => <UniEntryBadge key={i} entry={u} />)}
          </div>
        </div>
      )}
      {activity.orgs && activity.orgs.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-black tracking-widest" style={{ color: TEAL }}>{isUniversities ? "УНІВЕРСИТЕТИ" : orgLabel}</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-1.5">
            {activity.orgs.map((o, i) => <OrgBadge key={i} org={o} />)}
          </div>
        </div>
      )}
      {activity.bullets.length > 0 && (
        <ul className="space-y-0.5">
          {activity.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-1.5 text-xs" style={{ color: "rgba(255,255,255,0.68)" }}>
              <span className="mt-0.5 flex-shrink-0" style={{ color: TEAL }}>→</span>{b}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ─── Floor room card ─── */
function RoomCard({ room }: { room: FloorRoom }) {
  return (
    <div className="rounded-xl p-3 flex flex-col gap-1.5"
      style={{ background: room.color + "18", border: `1.5px solid ${room.color}55` }}>
      <div className="flex items-start justify-between gap-1.5">
        <span className="text-xs font-black px-2 py-0.5 rounded-lg text-white flex-shrink-0 leading-tight"
          style={{ backgroundColor: room.color }}>{room.cabinet}</span>
        <span className="text-xs text-right leading-tight" style={{ color: "rgba(255,255,255,0.4)" }}>{room.time}</span>
      </div>
      <p className="text-xs font-semibold leading-snug text-white">{room.label}</p>
      {room.participants.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {room.participants.map((p, i) => (
            <span key={i} className="text-xs px-1.5 py-0.5 rounded-full font-medium leading-tight"
              style={{ background: room.color + "30", color: room.color, border: `1px solid ${room.color}55` }}>
              {p}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── University card ─── */
function UniversityCard({ uni }: { uni: (typeof UNIVERSITIES)[0] }) {
  const UNI_LOGOS: Record<string, string> = {
    kai: "/logos/kai-new.png",
    knu: "/logos/knu.png",
    kse: "/logos/kse.png",
    auk: "/logos/epam.png",
    nam: "/logos/nam.webp",
    nubip: "/logos/nubip-new.png",
    knuba: "/logos/knuba.png",
  };
  const logo = UNI_LOGOS[uni.id];
  return (
    <div className="rounded-2xl overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1"
      style={{ backgroundColor: uni.color, border: "1px solid rgba(255,255,255,0.15)" }}
      data-testid={`card-uni-${uni.id}`}>
      {logo ? (
        <div className="w-full h-14 flex items-center justify-center bg-white/90 p-2">
          <img src={logo} alt={uni.short} className="max-h-10 max-w-full object-contain" />
        </div>
      ) : (
        <div className="w-full h-14 flex items-center justify-center bg-white/15">
          <span className="text-2xl">{uni.emoji}</span>
        </div>
      )}
      <div className="p-3 flex flex-col flex-1">
        <div className="font-black text-lg text-white mb-0.5" style={{ fontFamily: UNBOUNDED }}>{uni.short}</div>
        <div className="text-white/70 text-xs leading-relaxed flex-1">{uni.full}</div>
        <div className="mt-2 flex items-center justify-between">
          <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: uni.profileDot }} />
          <span className="text-xs font-bold px-2 py-0.5 rounded-full"
            style={{ backgroundColor: "rgba(255,255,255,0.18)", color: "white", border: "1px solid rgba(255,255,255,0.3)" }}>
            {uni.badge}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── Standalone event row ─── */
function StandaloneEventRow({ event, accentColor }: { event: { time: string; title: string; location: string; emoji: string }; accentColor: string }) {
  return (
    <div className="rounded-2xl px-4 sm:px-5 py-3 sm:py-4 flex items-center gap-3 sm:gap-4"
      style={{ background: `${accentColor}18`, border: `2px solid ${accentColor}45` }}>
      <span className="text-xl sm:text-2xl flex-shrink-0">{event.emoji}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-black leading-tight text-white">{event.title}</p>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-1 text-xs font-medium"
          style={{ color: "rgba(255,255,255,0.5)" }}>
          <span>⏱ {event.time}</span>
          <span>📍 {event.location}</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Metric card ─── */
function MetricCard({ m, index }: { m: { value: string; unit: string; desc: string }; index: number }) {
  const { display, ref } = useCountUp(m.value, 1000 + index * 150);
  return (
    <div ref={ref}
      className="rounded-2xl p-3 sm:p-4 text-center flex flex-col gap-1 transition-transform duration-300 hover:scale-105 hover:-translate-y-1"
      style={{ background: "rgba(255,255,255,0.07)", border: `1px solid rgba(245,225,43,0.32)` }}
      data-testid={`card-metric-${index}`}>
      <div className="text-2xl sm:text-3xl font-black tabular-nums" style={{ color: YELLOW, fontFamily: UNBOUNDED }}>{display}</div>
      <div className="text-xs font-black tracking-widest text-white" style={{ fontFamily: UNBOUNDED }}>{m.unit}</div>
      <div className="text-xs leading-tight" style={{ color: "rgba(255,255,255,0.48)" }}>{m.desc}</div>
    </div>
  );
}

/* ─── Top nav ─── */
const NAV_IDS = ["schedule", "detail", "map", "profiles"];

function TopNav({ scrollProgress }: { scrollProgress: number }) {
  const active = useScrollSpy(NAV_IDS);
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const navItems = [
    { id: "schedule", label: "Програма", emoji: "⏰" },
    { id: "detail", label: "Розклад", emoji: "📅" },
    { id: "map", label: "Картосхема", emoji: "🗺️" },
    { id: "profiles", label: "Профілі", emoji: "🎯" },
  ];
  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Scroll progress bar */}
      <div className="absolute top-0 left-0 h-[3px] z-10"
        style={{ width: `${scrollProgress}%`, background: `linear-gradient(90deg, ${TEAL}, ${YELLOW})`, transition: "width 0.12s", boxShadow: `0 0 8px rgba(77,217,172,0.6)` }} />

      {/* Nav bar */}
      <nav style={{ background: "rgba(22,6,82,0.92)", backdropFilter: "blur(28px)", WebkitBackdropFilter: "blur(28px)", borderBottom: "1px solid rgba(255,255,255,0.09)" }}>
        <div className="max-w-5xl mx-auto px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2">

          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <img src="/forum-logo.png" alt="FUTURE is NOW" className="h-8 object-contain" style={{ mixBlendMode: "screen", filter: "drop-shadow(0 0 6px rgba(77,217,172,0.4))" }} />
            <div className="font-black text-xs hidden sm:block" style={{ fontFamily: UNBOUNDED, letterSpacing: "-0.01em", lineHeight: 1.2 }}>
              <span className="text-white">FUTURE</span>
              <br />
              <span style={{ color: TEAL }}>is NOW</span>
            </div>
          </div>

          {/* Nav pills */}
          <div className="flex items-center gap-1 py-0.5" style={{ overflowX: "auto", scrollbarWidth: "none", msOverflowStyle: "none" }}>
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <button key={item.id} onClick={() => scrollTo(item.id)}
                  className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap flex-shrink-0 transition-all duration-200"
                  style={isActive ? {
                    background: `linear-gradient(135deg, rgba(77,217,172,0.25), rgba(107,33,232,0.35))`,
                    color: TEAL,
                    border: `1px solid rgba(77,217,172,0.5)`,
                    boxShadow: `0 0 12px rgba(77,217,172,0.2)`,
                  } : {
                    background: "rgba(255,255,255,0.05)",
                    color: "rgba(255,255,255,0.5)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}>
                  <span>{item.emoji}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* PDF */}
          <button onClick={() => window.print()}
            className="no-print hidden sm:flex items-center gap-1 text-xs font-black px-3 py-1.5 rounded-full flex-shrink-0 transition-all hover:scale-105 hover:brightness-110"
            style={{ background: YELLOW, color: "#2D0A8C", fontFamily: UNBOUNDED, boxShadow: `0 2px 12px rgba(245,225,43,0.3)` }}>
            ↓ PDF
          </button>
        </div>
      </nav>
    </div>
  );
}

/* ─── Main page ─── */
export default function Home() {
  const [activeFloor, setActiveFloor] = useState<1 | 2>(1);
  const [activeStage, setActiveStage] = useState<Stage>("all");
  const [expandedTracks, setExpandedTracks] = useState<Set<string>>(new Set());
  const scrollProgress = useScrollProgress();

  function toggleTrack(activityId: string) {
    setExpandedTracks((prev) => {
      const next = new Set(prev);
      if (next.has(activityId)) next.delete(activityId); else next.add(activityId);
      return next;
    });
  }

  const detailActivities = ACTIVITIES.filter((a) => DETAIL_ACTIVITY_IDS.includes(a.id));
  const filteredDetails = activeStage === "all" ? detailActivities : detailActivities.filter((a) => a.stage === activeStage);

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(155deg,#2D0A8C 0%,#5B17D0 45%,#4A0FA3 100%)", fontFamily: NUNITO, color: "white", overflowX: "hidden" }}>
      <TopNav scrollProgress={scrollProgress} />

      {/* ── HERO ── */}
      <div className="relative pt-[52px] overflow-hidden">
        {/* Big bg graffiti */}
        <div className="pointer-events-none select-none absolute right-0 top-1/2 -translate-y-1/2 w-1/2">
          <img src="/forum-graffiti.png" alt="" className="w-full object-contain" style={{ mixBlendMode: "screen", opacity: 0.12 }} />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16 relative z-10">
          <FadeIn delay={0}>
            <div className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-full text-xs font-bold tracking-[0.1em] uppercase"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.78)" }}>
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: TEAL }} />
              Форум старшокласників · ЛІКО-школа · 16 травня 2025
            </div>
          </FadeIn>

          <FadeIn delay={80}>
            <div className="mb-3">
              <img src="/forum-logo.png" alt="FUTURE is NOW" data-testid="text-title"
                className="object-contain" style={{ height: "clamp(6rem,18vw,14rem)", mixBlendMode: "screen", filter: "drop-shadow(0 0 20px rgba(77,217,172,0.3))" }} />
            </div>
          </FadeIn>

          <FadeIn delay={160}>
            <p className="text-base sm:text-lg font-bold mb-1" style={{ color: "rgba(255,255,255,0.5)", fontFamily: UNBOUNDED }}>
              Форум старшокласників
            </p>
            <p className="text-xs font-bold tracking-[0.14em] uppercase mb-7" style={{ color: "rgba(255,255,255,0.38)" }}>
              усвідомлюємо · проєктуємо · діємо
            </p>
          </FadeIn>

          <FadeIn delay={240}>
            <div className="flex flex-wrap gap-3 sm:gap-5 mb-8">
              {[
                { icon: "📅", label: "16 травня", sub: "дата події", href: "https://calendar.google.com/calendar/ical/g51jf7ban57ha7h6clkqfegbg6jvjomb%40import.calendar.google.com/public/basic.ics" },
                { icon: "📍", label: "ЛІКО-школа", sub: "вул. Композитора Мейтуса, 5А", href: "https://maps.app.goo.gl/pgKDKgqYfgwRViJq9" },
                { icon: "🕙", label: "10:00–16:00", sub: "тривалість", href: null },
                { icon: "👥", label: "100+ учасників", sub: "старшокласники та партнери", href: null },
              ].map((item, i) => {
                const inner = (
                  <div className="flex items-center gap-2.5" key={i}>
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm flex-shrink-0"
                      style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm font-black leading-tight" style={{ color: item.href ? TEAL : "white" }}>{item.label}</p>
                      <p className="text-xs leading-tight" style={{ color: "rgba(255,255,255,0.48)" }}>{item.sub}</p>
                    </div>
                  </div>
                );
                return item.href
                  ? <a key={i} href={item.href} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-80">{inner}</a>
                  : inner;
              })}
            </div>
          </FadeIn>

          <FadeIn delay={320}>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => window.print()}
                className="no-print inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-black text-sm text-white transition-all hover:-translate-y-0.5"
                style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", fontFamily: UNBOUNDED }}>
                🖨️ Зберегти PDF
              </button>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* ── METRICS STRIP ── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-10">
        <FadeIn>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {METRICS.map((m, i) => <MetricCard key={i} m={m} index={i} />)}
          </div>
        </FadeIn>
      </div>

      {/* ── MAIN SECTIONS ── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-14 pb-16">

        {/* ПРОГРАМА ДНЯ */}
        <section id="schedule" style={{ scrollMarginTop: "56px" }}>
          <FadeIn>
            <SectionLabel>Розклад форуму</SectionLabel>
            <SectionTitle className="mb-5">⏰ Програма <span style={{ color: YELLOW }}>дня</span></SectionTitle>
          </FadeIn>
          <div className="space-y-2.5 sm:space-y-3">
            <FadeIn delay={50}><StandaloneEventRow event={OPENING_EVENT} accentColor="#8B3FFF" /></FadeIn>

            {SCHEDULE_BLOCKS.map((block, bi) => (
              <FadeIn key={block.stage} delay={bi * 70}>
                <div>
                  {block.stage === "3" && (
                    <div className="mb-2.5"><StandaloneEventRow event={LUNCH_EVENT} accentColor={TEAL} /></div>
                  )}
                  {block.preNote && (
                    <div className="mb-2 px-3 sm:px-4 py-2.5 rounded-xl flex items-center gap-2 sm:gap-3"
                      style={{ background: "rgba(77,217,172,0.08)", border: "1.5px solid rgba(77,217,172,0.22)" }}>
                      <span className="text-base flex-shrink-0">🎯</span>
                      <p className="text-xs sm:text-sm font-semibold" style={{ color: TEAL }}>{block.preNote}</p>
                    </div>
                  )}
                  <div className="rounded-2xl overflow-hidden"
                    style={{ border: `1px solid ${block.stageColor}32`, background: "rgba(0,0,0,0.18)" }}>
                    <div className="px-4 sm:px-5 py-2" style={{ backgroundColor: `${block.stageColor}22` }}>
                      <span className="text-xs font-black tracking-widest" style={{ color: block.stageColor, fontFamily: UNBOUNDED }}>
                        {block.stage === "1" ? "① " : block.stage === "2" ? "② " : "③ "}{block.stageLabel.toUpperCase()}
                      </span>
                    </div>
                    {block.description && (
                      <div className="px-4 sm:px-5 py-2.5 border-b flex flex-col gap-2"
                        style={{ borderColor: `${block.stageColor}15`, background: `${block.stageColor}08` }}>
                        <p className="text-xs italic" style={{ color: "rgba(255,255,255,0.58)" }}>{block.description}</p>
                        {block.callToAction && (
                          <span className="self-start text-xs font-black px-3 py-1 rounded-full"
                            style={{ background: `${block.stageColor}22`, color: block.stageColor, border: `1.5px solid ${block.stageColor}55` }}>
                            📌 {block.callToAction}
                          </span>
                        )}
                      </div>
                    )}
                    {block.items.map((item, i) => {
                      const isExpanded = item.activityId ? expandedTracks.has(item.activityId) : false;
                      const isClickable = Boolean(item.activityId);
                      return (
                        <div key={i} className="border-b last:border-b-0" style={{ borderColor: `${block.stageColor}15` }}>
                          <div
                            className={`px-4 sm:px-5 py-3 flex items-start gap-3 sm:gap-4 ${isClickable ? "cursor-pointer hover:bg-white/[0.04] transition-colors" : ""}`}
                            style={item.isTrack ? { backgroundColor: `${block.stageColor}07` } : undefined}
                            onClick={isClickable ? () => toggleTrack(item.activityId!) : undefined}
                          >
                            <span className="text-base sm:text-lg flex-shrink-0 mt-0.5">{item.emoji}</span>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold mb-0.5" style={{ color: block.stageColor }}>{item.time}</p>
                              <p className="text-xs sm:text-sm font-semibold leading-snug text-white">{item.title}</p>
                              {item.speakerName && (
                                <p className="text-xs font-semibold mt-0.5" style={{ color: TEAL }}>👤 {item.speakerName}</p>
                              )}
                              <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.42)" }}>📍 {item.location}</p>
                              {item.badges && item.badges.length > 0 && (
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {item.badges.map((badge, b) => (
                                    <span key={b} className="text-xs font-black px-2 py-0.5 rounded-full"
                                      style={{ backgroundColor: `${block.stageColor}25`, color: block.stageColor, border: `1px solid ${block.stageColor}55` }}>
                                      {badge}
                                    </span>
                                  ))}
                                </div>
                              )}
                              {item.subItems && item.subItems.length > 0 && (
                                <ul className="mt-1.5 space-y-0.5">
                                  {item.subItems.map((sub, j) => (
                                    <li key={j} className="text-xs flex items-start gap-1.5" style={{ color: "rgba(255,255,255,0.52)" }}>
                                      <span className="flex-shrink-0" style={{ color: block.stageColor }}>→</span>{sub}
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 flex-shrink-0 self-center">
                              {item.isTrack && (
                                <span className="text-xs font-bold px-1.5 sm:px-2 py-0.5 rounded-full hidden sm:inline"
                                  style={{ backgroundColor: `${block.stageColor}22`, color: block.stageColor, border: `1px solid ${block.stageColor}45`, whiteSpace: "nowrap" }}>
                                  Окрема лінійка
                                </span>
                              )}
                              {isClickable && (
                                <span className="text-sm font-bold transition-transform"
                                  style={{ color: block.stageColor, display: "inline-block", transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)" }}>
                                  ▾
                                </span>
                              )}
                            </div>
                          </div>
                          {isExpanded && item.activityId && <InlineDetail activityId={item.activityId} />}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </FadeIn>
            ))}
            <FadeIn><StandaloneEventRow event={REFLECTION_EVENT} accentColor="#B39DDB" /></FadeIn>
          </div>
        </section>

        {/* ДЕТАЛЬНИЙ РОЗКЛАД */}
        <section id="detail" style={{ scrollMarginTop: "56px" }}>
          <FadeIn>
            <SectionLabel>Детальна програма</SectionLabel>
            <SectionTitle className="mb-4">📅 Детальний <span style={{ color: YELLOW }}>розклад</span></SectionTitle>
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-5 no-print">
              {STAGES.map((s) => (
                <button key={s.id} onClick={() => setActiveStage(s.id)}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all"
                  style={activeStage === s.id
                    ? { background: `linear-gradient(135deg,${TEAL},${PURPLE})`, color: "white" }
                    : { background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.68)", border: "1px solid rgba(255,255,255,0.16)" }}
                  data-testid={`button-stage-${s.id}`}>
                  {s.id === "1" ? "① " : s.id === "2" ? "② " : s.id === "3" ? "③ " : ""}{s.label}
                </button>
              ))}
            </div>
          </FadeIn>
          {filteredDetails.length === 0 ? (
            <p className="text-white/40 text-sm text-center py-8">Немає активностей для цього етапу</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {filteredDetails.map((activity, i) => (
                <FadeIn key={activity.id} delay={i * 45}>
                  <DetailCard activity={activity} />
                </FadeIn>
              ))}
            </div>
          )}
        </section>

        {/* КАРТОСХЕМА */}
        <section id="map" style={{ scrollMarginTop: "56px" }}>
          <FadeIn>
            <SectionLabel>Розміщення</SectionLabel>
            <SectionTitle className="mb-3">🗺️ Картосхема <span style={{ color: YELLOW }}>ЛІКО-Школи</span></SectionTitle>
            <div className="flex gap-2 mb-4 sm:mb-5 no-print">
              {([1, 2] as const).map((floor) => (
                <button key={floor} onClick={() => setActiveFloor(floor)}
                  className="flex-1 sm:flex-none px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all"
                  style={activeFloor === floor
                    ? { background: `linear-gradient(135deg,${TEAL},${PURPLE})`, color: "white" }
                    : { background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.68)", border: "1px solid rgba(255,255,255,0.16)" }}
                  data-testid={`button-floor-${floor}`}>
                  {floor === 1 ? "1 поверх · каб. 0xx та 1xx" : "2 поверх · каб. 2xx"}
                </button>
              ))}
            </div>
          </FadeIn>
          {activeFloor === 1 && (
            <FadeIn>
              <div className="rounded-2xl p-4 sm:p-5" style={{ background: "rgba(0,0,0,0.22)", border: "1px solid rgba(255,255,255,0.1)" }}>
                <p className="text-center text-xs font-black tracking-widest italic mb-4" style={{ color: TEAL, fontFamily: UNBOUNDED }}>
                  1 ПОВЕРХ · АТРІУМ, HUB ТА КАБ. 0xx–1xx
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                  {FLOOR_ROOMS.filter((r) => r.floor === 1).map((room, i) => <RoomCard key={i} room={room} />)}
                </div>
                <div className="mt-4 pt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.55)" }}>
                  {PROFILES.map((p) => (
                    <span key={p.id} className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: p.dot }} />{p.title}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          )}
          {activeFloor === 2 && (
            <FadeIn>
              <div className="rounded-2xl p-4 sm:p-5" style={{ background: "rgba(0,0,0,0.22)", border: "1px solid rgba(255,255,255,0.1)" }}>
                <p className="text-center text-xs font-black tracking-widest italic mb-4" style={{ color: TEAL, fontFamily: UNBOUNDED }}>
                  2 ПОВЕРХ · КАБ. 2xx · УНІВЕРСИТЕТИ ТА ЕКСПЕРТИ
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 mb-6">
                  {FLOOR_ROOMS.filter((r) => r.floor === 2).map((room, i) => <RoomCard key={i} room={room} />)}
                </div>
                <h3 className="text-xs font-black tracking-widest mb-3" style={{ color: TEAL, fontFamily: UNBOUNDED }}>УНІВЕРСИТЕТИ ПО ПРОФІЛЯХ</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {UNIVERSITIES.map((uni) => <UniversityCard key={uni.id} uni={uni} />)}
                </div>
              </div>
            </FadeIn>
          )}
        </section>

        {/* ПРОФІЛІ */}
        <section id="profiles" style={{ scrollMarginTop: "56px" }}>
          <FadeIn>
            <SectionLabel>Навчальні напрямки</SectionLabel>
            <SectionTitle className="mb-1">🎯 Профілі від <span style={{ color: TEAL }}>ЛІКО</span></SectionTitle>
            <p className="text-xs sm:text-sm mb-5" style={{ color: "rgba(255,255,255,0.48)" }}>Знайди свій профіль і потрапи до потрібного університету</p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {PROFILES.map((profile, i) => (
              <FadeIn key={profile.id} delay={i * 55}>
                <div className="rounded-2xl overflow-hidden flex flex-col h-full"
                  style={{ border: `2px solid ${profile.color}38` }}
                  data-testid={`card-profile-${profile.id}`}>
                  <div className="p-4" style={{ backgroundColor: profile.color }}>
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-2xl">{profile.emoji}</span>
                      <span className="text-4xl font-black leading-none" style={{ color: "rgba(255,255,255,0.14)", fontFamily: UNBOUNDED }}>{profile.number}</span>
                    </div>
                    <h3 className="font-black text-white text-sm leading-tight" style={{ fontFamily: UNBOUNDED }}>{profile.title}</h3>
                  </div>
                  <div className="p-4 flex-1 flex flex-col gap-3" style={{ background: "rgba(0,0,0,0.28)" }}>
                    <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>{profile.description}</p>
                    {profile.activities.length > 0 && (
                      <div>
                        <p className="text-xs font-black tracking-widest mb-1.5" style={{ color: profile.color }}>АКТИВНОСТІ</p>
                        <ul className="space-y-0.5">
                          {profile.activities.map((a, ai) => (
                            <li key={ai} className="text-xs flex items-start gap-1" style={{ color: "rgba(255,255,255,0.72)" }}>
                              <span style={{ color: profile.color }}>→</span>{a}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {profile.speakers && profile.speakers.length > 0 && (
                      <div>
                        <p className="text-xs font-black tracking-widest mb-1.5" style={{ color: profile.color }}>СПІКЕРИ ЛІКО</p>
                        <div className="flex flex-col gap-1.5">
                          {profile.speakers.map((s, si) => <ProfileSpeakerBadge key={si} speaker={s} color={profile.color} />)}
                        </div>
                      </div>
                    )}
                    {profile.universities.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-auto pt-1">
                        <p className="w-full text-xs font-black tracking-widest mb-1" style={{ color: profile.color }}>УНІВЕРСИТЕТИ</p>
                        {profile.universities.map((u, ui) => (
                          <span key={ui} className="text-xs font-bold px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: `${profile.color}28`, color: profile.color, border: `1px solid ${profile.color}55` }}>
                            {u}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ДЕРЕВО ПОДІЙ */}
        <FadeIn>
          <div className="rounded-2xl p-4 sm:p-5" style={{ background: "rgba(0,0,0,0.22)", border: `1px solid rgba(77,217,172,0.22)` }}>
            <SectionLabel>Структура дня</SectionLabel>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {TREE_NODES.map((node, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-lg sm:text-xl flex-shrink-0">{node.emoji}</span>
                  <div>
                    <p className="font-bold text-xs" style={{ color: TEAL }}>{node.label}</p>
                    <p className="font-semibold text-xs text-white/65 mb-0.5">{node.subtitle}</p>
                    <p className="text-xs text-white/42 leading-snug">{node.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* ПОДОРОЖ */}
        <FadeIn>
          <div className="rounded-2xl p-4 sm:p-6"
            style={{ background: "linear-gradient(135deg,#1A0840 0%,#2A1260 100%)", border: "2px solid rgba(107,33,232,0.45)" }}>
            <SectionLabel>Крок за кроком</SectionLabel>
            <h2 className="text-sm sm:text-base font-black mb-4 tracking-wide" style={{ color: YELLOW, fontFamily: UNBOUNDED }}>
              👥 ПОДОРОЖ УЧАСНИКА ФОРУМУ
            </h2>
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {(JOURNEY_STEPS as JourneyItem[]).map((item, i) => {
                const isLast = i === JOURNEY_STEPS.length - 1;
                if (item.type === "group") {
                  return (
                    <div key={i} className="flex items-center gap-2 sm:gap-2.5">
                      <div className="rounded-xl px-3 py-2 flex flex-col gap-1.5"
                        style={{ background: item.color + "25", border: `2px solid ${item.color}65` }}>
                        {item.items.map((sub, j) => (
                          <div key={j} className="flex items-center gap-1.5 text-xs">
                            <span>{sub.emoji}</span>
                            <span className="font-bold"
                              style={{ color: item.color === "#7C3AED" ? "#C4B5FD" : "#67E8F9" }}>
                              {sub.label}
                            </span>
                          </div>
                        ))}
                      </div>
                      {!isLast && <span className="text-base font-black" style={{ color: "rgba(245,225,43,0.5)" }}>→</span>}
                    </div>
                  );
                }
                return (
                  <div key={i} className="flex items-center gap-2 sm:gap-2.5">
                    {item.separate && <span className="text-base font-black" style={{ color: "rgba(245,225,43,0.5)" }}>→</span>}
                    <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold"
                      style={{
                        background: item.separate ? "rgba(245,225,43,0.14)" : "rgba(255,255,255,0.1)",
                        border: item.separate ? `1.5px solid rgba(245,225,43,0.45)` : "1.5px solid rgba(255,255,255,0.2)",
                        color: item.separate ? YELLOW : "white",
                      }}>
                      <span>{item.emoji}</span>
                      <span>{item.label}</span>
                    </div>
                    {!isLast && !item.separate && <span className="text-base font-black" style={{ color: "rgba(245,225,43,0.5)" }}>→</span>}
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* МЕТРИКИ */}
        <section>
          <FadeIn>
            <SectionLabel>Цифри форуму</SectionLabel>
            <SectionTitle className="mb-4">📊 Ключові <span style={{ color: YELLOW }}>метрики</span></SectionTitle>
          </FadeIn>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {METRICS.map((m, i) => <MetricCard key={i} m={m} index={i} />)}
          </div>
        </section>

      </div>

      {/* FOOTER */}
      <footer style={{ background: "rgba(0,0,0,0.35)", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <div className="font-black text-xl mb-2 text-white" style={{ fontFamily: UNBOUNDED }}>
              FUTURE is <span style={{ color: TEAL }}>NOW</span>
            </div>
            <p className="text-sm mb-1" style={{ color: "rgba(255,255,255,0.52)" }}>Форум старшокласників</p>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.36)" }}>
              Усвідомлюємо. Проєктуємо. Діємо.<br />16 травня · ЛІКО-школа, Київ
            </p>
          </div>
          <div>
            <p className="text-xs font-black tracking-widest uppercase mb-3" style={{ color: TEAL, fontFamily: UNBOUNDED }}>Контакти</p>
            <p className="text-sm font-black text-white mb-0.5">Владислав Лопуга</p>
            <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.55)" }}>Програмний координатор</p>
            <p className="text-xs mb-1">
              <a href="tel:+380932641050" className="hover:underline" style={{ color: YELLOW }}>📞 +38 093 264 10 50</a>
            </p>
            <p className="text-xs">
              <a href="mailto:futureisnow@liko-school.kyiv.ua" className="hover:underline" style={{ color: YELLOW }}>✉️ futureisnow@liko-school.kyiv.ua</a>
            </p>
          </div>
        </div>
        <div className="text-center pb-4 text-xs" style={{ color: "rgba(255,255,255,0.22)" }}>
          © 2025 Future is NOW · ЛІКО-школа, Київ · Майбутнє починається зараз
        </div>
      </footer>
    </div>
  );
}
