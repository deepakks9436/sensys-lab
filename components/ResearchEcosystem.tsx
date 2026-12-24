"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";

type Perspective = {
  id: string;
  number: string;
  title: string;
  kicker: string;
  color: string;
  icon: string;
  image: string;
  copy: string;
  platform: string;
  href: string;
  x: number;
  y: number;
};

const perspectives: Perspective[] = [
  {
    id: "systems",
    number: "01",
    title: "Intelligent Systems",
    kicker: "FROM SIGNAL TO INTELLIGENCE",
    color: "#F4AF14",
    icon: "/brand/research-icons/systems.webp",
    image: "/research/thrusts/intelligent-diagnostics.jpg",
    copy: "Connected instruments, microfluidics and embedded intelligence that transform sensing into informed decisions.",
    platform: "Portable electrochemical instrumentation",
    href: "/research#intelligent-diagnostics",
    x: 27,
    y: 25,
  },
  {
    id: "health",
    number: "02",
    title: "One Health",
    kicker: "HEALTH WITHOUT BOUNDARIES",
    color: "#2D9BEC",
    icon: "/brand/research-icons/health.webp",
    image: "/research/thrusts/biointegrated-systems.png",
    copy: "Integrated sensing for human, animal and environmental health, including diagnostics and pathogen detection.",
    platform: "Biointegrated and pathogen sensing",
    href: "/research#biointegrated-systems",
    x: 76,
    y: 37,
  },
  {
    id: "resilience",
    number: "03",
    title: "Resilience",
    kicker: "BUILT TO SENSE IN THE REAL WORLD",
    color: "#20C6A1",
    icon: "/brand/research-icons/resilience.webp",
    image: "/research/thrusts/agri-environmental-intelligence.jpg",
    copy: "Field-ready, dependable technologies for environmental intelligence and resilient cyber-physical sensing systems.",
    platform: "Portable pesticide and water monitoring",
    href: "/research#agri-environment",
    x: 66,
    y: 80,
  },
  {
    id: "materials",
    number: "04",
    title: "Materials & Devices",
    kicker: "ENGINEERING THE BUILDING BLOCKS",
    color: "#D38B6E",
    icon: "/brand/research-icons/materials.webp",
    image: "/research/thrusts/intelligent-microsystems.png",
    copy: "Functional materials, microfabricated interfaces and next-generation electrochemical and optical sensing devices.",
    platform: "Engineered electrodes and microsensors",
    href: "/research#intelligent-microsystems",
    x: 19,
    y: 69,
  },
];

const CYCLE = 7000;

export default function ResearchEcosystem() {
  const [active, setActive] = useState(0);
  // A separate orbit counter keeps each shuffle moving clockwise, including 04 → 01.
  const [orbitStep, setOrbitStep] = useState(0);

  const advance = (index: number) => {
    setActive(index);
    setOrbitStep((step) => step + 1);
  };
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const selected = perspectives[active];

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (isPaused || isHovering || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActive((previous) => (previous + 1) % perspectives.length);
      setOrbitStep((step) => step + 1);
    }, CYCLE);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovering, reducedMotion]);

  const moveField = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reducedMotion || !stageRef.current) return;
    const bounds = stageRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    stageRef.current.style.setProperty("--mouse-x", `${(x + 0.5) * 100}%`);
    stageRef.current.style.setProperty("--mouse-y", `${(y + 0.5) * 100}%`);
    stageRef.current.style.setProperty("--parallax-x", `${x * 23}px`);
    stageRef.current.style.setProperty("--parallax-y", `${y * 23}px`);
  };

  const resetField = () => {
    setIsHovering(false);
    if (!stageRef.current) return;
    stageRef.current.style.setProperty("--mouse-x", "50%");
    stageRef.current.style.setProperty("--mouse-y", "50%");
    stageRef.current.style.setProperty("--parallax-x", "0px");
    stageRef.current.style.setProperty("--parallax-y", "0px");
  };

  const theme = { "--signal-color": selected.color } as CSSProperties;

  return (
    <section
      id="research-ecosystem"
      aria-labelledby="signal-heading"
      className="signal-section relative isolate overflow-hidden bg-[var(--surface-soft)] px-5 py-20 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 grid gap-5 lg:grid-cols-[.5fr_1fr] lg:items-end lg:gap-16">
          <div className="flex items-center gap-4">
            <span className="h-[2px] w-9 bg-[var(--um-gold)]" />
            <p className="text-xs font-semibold uppercase tracking-[.29em] text-[var(--um-blue)]">SenSys Lab Research</p>
          </div>
          <div>
            <h2 id="signal-heading" className="text-4xl font-semibold leading-[1.03] tracking-[-.055em] text-[var(--foreground)] md:text-6xl">
              Four connected perspectives.<br />
              <span className="text-[var(--um-blue)]">One SenSys ecosystem.</span>
            </h2>
          </div>
        </div>

        <div className="signal-shell relative overflow-hidden rounded-[28px] border border-[var(--sf-border)] bg-[var(--sf-shell)] text-[var(--sf-text)] shadow-[var(--sf-shell-shadow)]" style={theme}>
          <div className="signal-noise pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="signal-shell-glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative grid min-h-[570px] lg:grid-cols-[1.02fr_.98fr]">
            <div
              ref={stageRef}
              onPointerMove={moveField}
              onPointerLeave={resetField}
              className="signal-stage relative min-h-[450px] overflow-hidden lg:min-h-[570px]"
              style={{ "--mouse-x": "50%", "--mouse-y": "50%", "--parallax-x": "0px", "--parallax-y": "0px" } as CSSProperties}
            >
              <div className="signal-coordinates pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="signal-spotlight pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="pointer-events-none absolute left-7 top-8 z-10 text-[10px] font-semibold tracking-[.24em] text-[var(--sf-muted)] sm:left-10">THE SENSYS SIGNAL FIELD</div>
              <div className="pointer-events-none absolute right-7 top-8 z-10 font-mono text-[10px] tracking-[.13em] text-[var(--sf-muted)] sm:right-10">04 / CONNECTED</div>
              <div className="signal-parallax pointer-events-none absolute inset-0" aria-hidden="true">
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 620" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <linearGradient id="sen-link-gradient" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#F4AF14" stopOpacity=".35" />
                      <stop offset=".5" stopColor="#2D9BEC" stopOpacity=".65" />
                      <stop offset="1" stopColor="#20C6A1" stopOpacity=".45" />
                    </linearGradient>
                  </defs>
                  <circle cx="300" cy="310" r="180" fill="none" stroke="#BDD7DB" strokeOpacity=".48" />
                  <circle cx="300" cy="310" r="205" fill="none" stroke="#78A8B8" strokeOpacity=".28" strokeDasharray="2 10" />
                  <circle cx="300" cy="310" r="145" fill="none" stroke="#78A8B8" strokeOpacity=".23" />
                  <circle cx="300" cy="310" r="92" fill="none" stroke="#78A8B8" strokeOpacity=".17" />
                  <path d="M162 155 Q300 200 456 229 Q450 375 397 495 Q255 520 117 428 Q105 300 162 155Z" fill="none" stroke="url(#sen-link-gradient)" strokeWidth="1.8" />
                  <path className="signal-trace" d="M162 155 Q300 200 456 229 Q450 375 397 495 Q255 520 117 428 Q105 300 162 155Z" fill="none" stroke="url(#sen-link-gradient)" strokeWidth="2.2" strokeDasharray="15 60" />
                  <path d="M162 155 Q295 320 397 495 M117 428 Q300 260 456 229" fill="none" stroke="#7AA8B5" strokeOpacity=".24" strokeWidth="1" />
                </svg>
              </div>
              <div className="signal-core pointer-events-none absolute left-1/2 top-1/2 flex h-[128px] w-[128px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[var(--sf-border)] bg-[var(--sf-core)] text-center shadow-[0_14px_36px_rgba(54,103,116,.12)] backdrop-blur-xl sm:h-[154px] sm:w-[154px]">
                <span className="text-[10px] font-semibold uppercase tracking-[.18em] text-[var(--sf-muted)]">Connecting</span>
                <span className="mt-2 text-3xl font-semibold tracking-[-.06em] text-[var(--sf-heading)] sm:text-4xl">SenSys</span>
                <span className="mt-3 h-[3px] w-9 rounded-full bg-[var(--signal-color)]" />
              </div>
              {perspectives.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => advance(index)}
                  onPointerEnter={() => setIsHovering(true)}
                  onFocus={() => setIsHovering(true)}
                  onBlur={() => setIsHovering(false)}
                  onPointerLeave={() => setIsHovering(false)}
                  aria-label={`Show ${item.title}`}
                  aria-pressed={active === index}
                  className={`signal-node group absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 outline-none ${active === index ? "signal-node-active" : ""}`}
                  style={{
                    // Move the entire icon + title clockwise to the next research position.
                    // We do not rotate each symbol, so the SenSys marks stay upright.
                    left: `${perspectives[(index + orbitStep) % perspectives.length].x}%`,
                    top: `${perspectives[(index + orbitStep) % perspectives.length].y}%`,
                    "--node-color": item.color,
                    "--node-index": index,
                  } as CSSProperties}
                >
                  <span className="signal-orb relative flex h-[86px] w-[86px] items-center justify-center rounded-full sm:h-[100px] sm:w-[100px]">
                    <span className="signal-orb-halo absolute -inset-3 rounded-full border border-[#ACCDD4]/50" aria-hidden="true" />
                    <Image src={item.icon} alt="" fill className="object-contain" sizes="100px" />
                  </span>
                  <span className="signal-node-caption max-w-[180px] rounded-full border border-[var(--sf-border)] bg-[var(--sf-pill)] px-3 py-2 text-center text-[10px] font-semibold text-[var(--sf-heading)] shadow-sm backdrop-blur-md sm:text-xs">{item.title}</span>
                </button>
              ))}
              <div className="pointer-events-none absolute bottom-7 left-8 flex items-center gap-3 text-[10px] tracking-[.18em] text-[var(--sf-muted)] sm:left-10">
                <span className="signal-live-dot h-1.5 w-1.5 rounded-full bg-[#3CA48E]" /> FOUR PERSPECTIVES · ONE LAB
              </div>
            </div>

            <div className="signal-editorial relative flex min-w-0 flex-col border-t border-[var(--sf-border)] bg-[var(--sf-panel)] px-7 py-9 sm:px-11 sm:py-12 lg:border-l lg:border-t-0 lg:px-12 lg:py-12">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[10px] font-semibold uppercase tracking-[.25em] text-[var(--sf-muted)]">Research dimension</span>
                <span className="font-mono text-xs text-[var(--sf-heading)]">{selected.number}<span className="text-[var(--sf-muted)]"> / 04</span></span>
              </div>
              <div key={`text-${active}`} className="signal-enter mt-8 sm:mt-10" aria-live="polite" aria-atomic="true">
                <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.26em]" style={{ color: selected.color }}>{selected.kicker}</p>
                <h3 className="max-w-[560px] text-[clamp(2.6rem,4vw,4.2rem)] font-semibold leading-[.98] tracking-[-.065em] text-[var(--sf-heading)]">{selected.title}</h3>
                <p className="mt-6 max-w-md text-sm leading-7 text-[var(--sf-muted)] sm:text-base sm:leading-8">{selected.copy}</p>
              </div>
              <div className="signal-visual relative mt-7 overflow-hidden rounded-2xl border border-[var(--sf-border)] bg-[var(--sf-image-bg)] shadow-[var(--sf-image-shadow)] sm:mt-9">
                <div key={`image-${active}`} className="signal-image-enter relative aspect-[16/7.2]">
                  <Image src={selected.image} alt={selected.platform} fill className="object-contain p-3 sm:p-4" sizes="(max-width: 1024px) 100vw, 42vw" />
                </div>
                <div className="flex items-center gap-3 border-t border-[var(--sf-border)] px-5 py-3">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: selected.color }} />
                  <span className="text-xs font-medium text-[var(--sf-muted)]">{selected.platform}</span>
                </div>
              </div>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-5 pt-8">
                <Link href={selected.href} className="signal-cta inline-flex items-center gap-3 rounded-full border border-[var(--um-blue)] bg-[var(--um-blue)] px-5 py-3 text-sm font-semibold !text-white transition hover:-translate-y-0.5 hover:!text-white hover:bg-[var(--um-blue-dark)] hover:shadow-[0_8px_30px_rgba(53,91,113,.18)]">
                  Explore research <span aria-hidden="true">↗</span>
                </Link>
                <div className="flex items-center gap-2">
                  <button type="button" aria-label="Previous research dimension" className="signal-control" onClick={() => advance((active + 3) % perspectives.length)}>←</button>
                  <button type="button" aria-label={isPaused ? "Resume automatic highlighting" : "Pause automatic highlighting"} aria-pressed={isPaused} className="signal-control" onClick={() => setIsPaused((p) => !p)}>{isPaused ? "▶" : "Ⅱ"}</button>
                  <button type="button" aria-label="Next research dimension" className="signal-control" onClick={() => advance((active + 1) % perspectives.length)}>→</button>
                </div>
              </div>
              <div className="mt-6 flex gap-2" role="group" aria-label="Research dimension navigation">
                {perspectives.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => advance(index)}
                    aria-label={`View ${item.title}`}
                    aria-pressed={active === index}
                    className="signal-track relative h-[3px] flex-1 overflow-hidden rounded-full bg-[var(--sf-track)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315E80]"
                  >
                    {index === active && <span key={`progress-${index}-${isPaused}`} className={`signal-progress absolute inset-y-0 left-0 rounded-full ${isPaused || reducedMotion || isHovering ? "signal-progress-frozen" : ""}`} style={{ background: item.color, animationDuration: `${CYCLE}ms` }} />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        /* Uses the site's light/dark theme without changing global styles. */
        .signal-shell {
          isolation: isolate;
          --sf-shell: #F9FBF8;
          --sf-panel: rgba(255,255,255,.88);
          --sf-text: #2C4652;
          --sf-heading: #25485A;
          --sf-muted: #617985;
          --sf-border: #DCE6E5;
          --sf-core: rgba(255,255,255,.96);
          --sf-pill: rgba(255,255,255,.94);
          --sf-image-bg: #FFFFFF;
          --sf-track: #DDE7E7;
          --sf-shell-shadow: 0 16px 65px rgba(27,62,75,.07);
          --sf-image-shadow: 0 12px 32px rgba(34,70,80,.075);
        }
        .dark .signal-shell, [data-theme="dark"] .signal-shell, [data-mode="dark"] .signal-shell, .signal-shell[data-theme="dark"] {
          --sf-shell: #101E2C;
          --sf-panel: rgba(17,32,45,.92);
          --sf-text: #E4EFF2;
          --sf-heading: #F0F6F7;
          --sf-muted: #B4C8D0;
          --sf-border: rgba(169,199,208,.22);
          --sf-core: rgba(26,47,62,.97);
          --sf-pill: rgba(27,48,63,.96);
          --sf-image-bg: #F7F9F8;
          --sf-track: #375262;
          --sf-shell-shadow: 0 20px 75px rgba(0,0,0,.22);
          --sf-image-shadow: 0 12px 38px rgba(0,0,0,.13);
        }
        .signal-stage {
          background: radial-gradient(ellipse 66% 62% at 52% 43%,color-mix(in srgb,var(--signal-color) 9%,transparent),transparent 80%),
            radial-gradient(ellipse 38% 43% at 9% 90%,rgba(67,180,159,.12),transparent 90%);
        }
        .signal-stage::before {
          content:""; position:absolute;inset:0;pointer-events:none;
          background:linear-gradient(125deg,transparent 36%,color-mix(in srgb,var(--signal-color) 7%,transparent) 51%,transparent 65%);
          background-size:230% 100%;animation:signal-sheen 18s linear infinite;opacity:.7;
        }
        .signal-editorial::before {
          content:"";position:absolute;top:0;left:0;right:0;height:3px;
          background:linear-gradient(90deg,transparent,var(--signal-color),transparent);opacity:.75;
        }
        /* Each research symbol glides to its next anchor whenever the focus changes.
           Clockwise travel is independent of the order in which content is selected. */
        .signal-node {
          transition: left 1200ms cubic-bezier(.22,1,.36,1), top 1200ms cubic-bezier(.22,1,.36,1);
          will-change: left, top;
        }
        .signal-node-caption {
          color:var(--sf-heading)!important;
          box-shadow:0 5px 18px rgba(33,67,75,.06);
        }
        .signal-node-active .signal-node-caption,.signal-node:hover .signal-node-caption {
          background:color-mix(in srgb,var(--node-color) 13%,var(--sf-pill));
          color:var(--sf-heading)!important;
        }
        .signal-core { box-shadow:0 0 0 10px color-mix(in srgb,var(--sf-core) 40%,transparent),0 0 0 11px var(--sf-border),0 12px 35px rgba(35,83,99,.09); }
        .signal-control { background:var(--sf-pill)!important;color:var(--sf-heading)!important;border-color:var(--sf-border)!important; }
        .signal-control:hover {background:color-mix(in srgb,var(--signal-color) 10%,var(--sf-pill))!important;}
        .signal-coordinates {opacity:.75;}
        .signal-shell-glow {opacity:.6;}
        .signal-visual { transition:transform .3s ease,box-shadow .3s ease; }
        .signal-visual:hover {transform:translateY(-3px);box-shadow:0 18px 42px rgba(35,76,89,.10);}
        @keyframes signal-sheen{to{background-position:-230% 0}}

        .signal-noise {
          opacity: .64;
          background-image: linear-gradient(rgba(91,149,164,.08) 1px, transparent 1px), linear-gradient(90deg,rgba(91,149,164,.08) 1px,transparent 1px);
          background-size: 48px 48px;
          mask-image: radial-gradient(ellipse at 32% 51%,black 15%,transparent 78%);
        }
        .signal-shell-glow {
          background: radial-gradient(ellipse 42% 62% at 20% 20%,rgba(236,187,73,.17),transparent 80%), radial-gradient(ellipse 48% 60% at 52% 85%,rgba(63,182,167,.12),transparent 80%);
        }
        .signal-coordinates { background: radial-gradient(circle at 50% 50%,rgba(112,181,190,.08),transparent 59%); }
        .signal-spotlight { background: radial-gradient(ellipse 225px 225px at var(--mouse-x,50%) var(--mouse-y,50%),color-mix(in srgb,var(--signal-color) 15%,transparent),transparent 82%); }
        .signal-parallax { transform: translate(calc(var(--parallax-x,0px) * -.45),calc(var(--parallax-y,0px) * -.45)); transition:transform .38s ease-out; }
        .signal-trace { animation:signal-flow 13s linear infinite; }
        .signal-core { box-shadow:0 0 0 10px color-mix(in srgb,var(--sf-core) 40%,transparent),0 0 0 11px var(--sf-border); }
        .signal-orb { filter:drop-shadow(0 8px 14px rgba(40,84,94,.11)); transition:transform .5s cubic-bezier(.2,.8,.2,1),filter .5s ease; animation:signal-float 6.3s ease-in-out infinite; animation-delay:calc(var(--node-index) * -1.35s); }
        .signal-orb-halo { border-color:color-mix(in srgb,var(--node-color) 28%,transparent); opacity:.44; transform:scale(.92); transition:transform .45s ease,opacity .45s ease,box-shadow .45s ease; }
        .signal-node:hover .signal-orb,.signal-node:focus-visible .signal-orb,.signal-node-active .signal-orb { transform:translateY(-7px) scale(1.07); filter:drop-shadow(0 13px 24px color-mix(in srgb,var(--node-color) 24%,transparent)); animation-play-state:paused; }
        .signal-node-active .signal-orb-halo { opacity:1; transform:scale(1.12); box-shadow:0 0 34px color-mix(in srgb,var(--node-color) 14%,transparent); }
        .signal-node:focus-visible .signal-orb-halo { outline:2px solid #315E80;outline-offset:6px; }
        .signal-node-caption { transition:background .3s ease,border-color .3s ease,color .3s ease,transform .3s ease; }
        .signal-node-active .signal-node-caption,.signal-node:hover .signal-node-caption { border-color:color-mix(in srgb,var(--node-color) 45%,#fff); background:color-mix(in srgb,var(--node-color) 10%,var(--sf-pill)); color:var(--sf-heading);transform:translateY(-3px); }
        .signal-enter { animation:signal-reveal .6s cubic-bezier(.2,.8,.2,1) both; }
        .signal-image-enter { animation:signal-image-in .65s cubic-bezier(.2,.8,.2,1) both; }
        .signal-control { display:grid;place-items:center;width:40px;height:40px;border:1px solid var(--sf-border);border-radius:999px;background:var(--sf-pill);color:var(--sf-heading);transition:background .2s ease,transform .2s ease; }
        .signal-control:hover { background:color-mix(in srgb,var(--signal-color) 10%,var(--sf-pill));transform:translateY(-2px); }
        .signal-control:focus-visible { outline:2px solid #315E80;outline-offset:3px; }
        .signal-live-dot { box-shadow:0 0 0 5px rgba(60,164,142,.12);animation:signal-blink 2.5s ease-in-out infinite; }
        .signal-progress { width:100%;transform-origin:left;animation:signal-progress linear both; }
        .signal-progress-frozen { animation-play-state:paused; }
        @keyframes signal-float { 0%,100%{translate:0 0}50%{translate:0 -7px} }
        @keyframes signal-flow { to{stroke-dashoffset:-300} }
        @keyframes signal-blink { 50%{opacity:.45} }
        @keyframes signal-progress { from{transform:scaleX(0)}to{transform:scaleX(1)} }
        @keyframes signal-reveal { from{opacity:0;transform:translateY(16px);filter:blur(7px)}to{opacity:1;transform:translateY(0);filter:blur(0)} }
        @keyframes signal-image-in { from{opacity:.45;transform:scale(1.04)}to{opacity:1;transform:scale(1)} }
        @media (max-width:640px) {
          .signal-stage {min-height:440px;}
          .signal-node .signal-orb {width:77px;height:77px;}
          .signal-node-caption {font-size:10px;max-width:120px;padding:6px 9px;}
          .signal-core {width:100px;height:100px;}
          .signal-core span:nth-child(2) {font-size:23px;}
        }
        @media (prefers-reduced-motion:reduce) {
          .signal-stage::before {animation:none!important;}
          .signal-trace,.signal-live-dot,.signal-orb,.signal-enter,.signal-image-enter,.signal-progress {animation:none!important;}
          .signal-parallax,.signal-node,.signal-node .signal-orb,.signal-node-caption,.signal-control {transition:none!important;}
        }
      `}</style>
    </section>
  );
}
