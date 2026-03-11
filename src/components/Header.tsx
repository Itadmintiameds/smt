"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useCallback, createContext, useContext } from "react";

// ── Dark mode context ─────────────────────────────────────────────────
export const DarkModeContext = createContext<{
  dark: boolean;
  toggle: () => void;
}>({ dark: false, toggle: () => {} });

export function DarkModeProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);
  return (
    <DarkModeContext.Provider value={{ dark, toggle: () => setDark(d => !d) }}>
      {children}
    </DarkModeContext.Provider>
  );
}

export function useDarkMode() { return useContext(DarkModeContext); }

// ── Compact toggle ────────────────────────────────────────────────────
function PillToggle({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  return (
    <>
      <style>{`
        .pt-wrap {
          position: relative;
          width: 44px;
          height: 24px;
          border-radius: 100px;
          cursor: pointer;
          padding: 0;
          flex-shrink: 0;
          overflow: hidden;
          transition: background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease;
        }
        .pt-thumb {
          position: absolute;
          top: 2px;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: left 0.38s cubic-bezier(0.34, 1.56, 0.64, 1),
                      background 0.4s ease,
                      box-shadow 0.4s ease;
          z-index: 2;
        }
        @keyframes pt-icon-in {
          from { transform: rotate(-60deg) scale(0.4); opacity: 0; }
          to   { transform: rotate(0deg)  scale(1);   opacity: 1; }
        }
        .pt-icon { animation: pt-icon-in 0.38s ease forwards; }
        @keyframes pt-star {
          0%, 100% { opacity: 0.9; } 50% { opacity: 0.35; }
        }
        .pt-s1 { animation: pt-star 2.1s ease-in-out infinite; }
        .pt-s2 { animation: pt-star 1.7s ease-in-out 0.3s infinite; }
        .pt-s3 { animation: pt-star 2.4s ease-in-out 0.7s infinite; }
      `}</style>

      <button
        className="pt-wrap"
        onClick={onToggle}
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        style={{
          background: dark
            ? "linear-gradient(135deg, #0c1929 0%, #0f172a 100%)"
            : "linear-gradient(135deg, #fde68a 0%, #fbbf24 100%)",
          border: dark
            ? "1px solid rgba(148,163,184,0.18)"
            : "1px solid rgba(251,191,36,0.55)",
          boxShadow: dark
            ? "0 1px 8px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.05)"
            : "0 1px 8px rgba(251,191,36,0.3), inset 0 1px 0 rgba(255,255,255,0.7)",
        }}
      >
        {dark && (
          <>
            <span className="pt-s1" style={{ position:"absolute", top:4,  left:6,  width:2,   height:2,   borderRadius:"50%", background:"rgba(255,255,255,0.9)" }} />
            <span className="pt-s2" style={{ position:"absolute", top:9,  left:4,  width:1.5, height:1.5, borderRadius:"50%", background:"rgba(255,255,255,0.6)" }} />
            <span className="pt-s3" style={{ position:"absolute", top:13, left:9,  width:1,   height:1,   borderRadius:"50%", background:"rgba(255,255,255,0.5)" }} />
          </>
        )}
        {!dark && (
          <>
            <span style={{ position:"absolute", top:6,  left:5,  width:9,  height:4, borderRadius:"10px", background:"rgba(255,255,255,0.55)" }} />
            <span style={{ position:"absolute", top:11, left:7,  width:6,  height:3, borderRadius:"10px", background:"rgba(255,255,255,0.35)" }} />
          </>
        )}
        <div className="pt-thumb" style={{
          left: dark ? "22px" : "2px",
          background: dark
            ? "linear-gradient(145deg, #e2e8f0 0%, #94a3b8 100%)"
            : "linear-gradient(145deg, #fef9c3 0%, #fbbf24 100%)",
          boxShadow: dark
            ? "0 1px 5px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.4)"
            : "0 1px 5px rgba(251,191,36,0.5), inset 0 1px 0 rgba(255,255,255,0.8)",
        }}>
          {!dark && (
            <svg className="pt-icon" width="11" height="11" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="4.5" fill="white" opacity="0.95"/>
              {[0,45,90,135,180,225,270,315].map((deg, i) => (
                <line key={i}
                  x1={12+Math.cos(deg*Math.PI/180)*7.5} y1={12+Math.sin(deg*Math.PI/180)*7.5}
                  x2={12+Math.cos(deg*Math.PI/180)*10}  y2={12+Math.sin(deg*Math.PI/180)*10}
                  stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.85"
                />
              ))}
            </svg>
          )}
          {dark && (
            <svg className="pt-icon" width="10" height="10" viewBox="0 0 24 24" fill="none">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
                fill="#1e293b" stroke="#64748b" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
      </button>
    </>
  );
}

// ── Liquid pill nav (desktop) ─────────────────────────────────────────
interface Rect { left: number; top: number; width: number; height: number; cx: number; cy: number }

const LINKS = [
  { label: "Home",       href: "/" },
  { label: "Blood Bank", href: "/blood-bank" },
  { label: "SAV",        href: "/sav" },
  { label: "Contact Us", href: "/contact" },
  { label: "Donations",  href: "/donations" },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function getRect(refs: React.MutableRefObject<HTMLAnchorElement[]>, nav: HTMLElement | null, idx: number): Rect | null {
  const el = refs.current[idx];
  if (!el || !nav) return null;
  const nr = nav.getBoundingClientRect();
  const er = el.getBoundingClientRect();
  const left = er.left - nr.left, top = er.top - nr.top;
  return { left, top, width: er.width, height: er.height, cx: left + er.width / 2, cy: top + er.height / 2 };
}

function LiquidPill({ activeIdx, dark, onToggle }: {
  activeIdx: number; dark: boolean; onToggle: () => void;
}) {
  const navRef   = useRef<HTMLElement>(null);
  const linkRefs = useRef<HTMLAnchorElement[]>([]);
  const rafRef   = useRef<number | null>(null);
  const pillRef   = useRef<Rect | null>(null);
  const targetRef = useRef<Rect | null>(null);
  const [pill, setPill] = useState<Rect | null>(null);
  const isDragRef    = useRef(false);
  const bubPosRef    = useRef({ x: 0, y: 0 });
  const bubTargetRef = useRef({ x: 0, y: 0 });
  const [bubPos, setBubPos]   = useState({ x: 0, y: 0 });
  const [isDrag, setIsDrag]   = useState(false);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const animate = useCallback(() => {
    let dirty = false;
    if (targetRef.current && pillRef.current) {
      const t = targetRef.current, p = pillRef.current;
      const nl = lerp(p.left, t.left, 0.18);
      const nw = lerp(p.width, t.width, 0.18);
      const nc = lerp(p.cx, t.cx, 0.18);
      if (Math.abs(nl - t.left) > 0.1 || Math.abs(nw - t.width) > 0.1) {
        pillRef.current = { ...p, left: nl, width: nw, cx: nc };
        dirty = true;
      } else { pillRef.current = t; }
    }
    if (isDragRef.current) {
      bubPosRef.current = {
        x: lerp(bubPosRef.current.x, bubTargetRef.current.x, 0.22),
        y: lerp(bubPosRef.current.y, bubTargetRef.current.y, 0.22),
      };
      setBubPos({ ...bubPosRef.current });
      dirty = true;
    }
    if (dirty) setPill(pillRef.current ? { ...pillRef.current } : null);
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [animate]);

  useEffect(() => {
    const p = getRect(linkRefs, navRef.current, hoverIdx ?? activeIdx);
    if (!p) return;
    targetRef.current = p;
    if (!pillRef.current) { pillRef.current = p; setPill(p); }
  }, [activeIdx, hoverIdx]);

  const onLinkPD = (e: React.PointerEvent<HTMLAnchorElement>, idx: number) => {
    e.preventDefault();
    (e.currentTarget as HTMLAnchorElement).setPointerCapture(e.pointerId);
    const p = getRect(linkRefs, navRef.current, idx);
    if (p) { bubPosRef.current = { x: p.cx, y: p.cy }; bubTargetRef.current = { x: p.cx, y: p.cy }; setBubPos({ x: p.cx, y: p.cy }); }
    isDragRef.current = true;
    setDragIdx(idx); setIsDrag(true);
  };

  const onPM = useCallback((e: PointerEvent) => {
    if (!isDragRef.current) return;
    const nav = navRef.current; if (!nav) return;
    const nr = nav.getBoundingClientRect();
    const pr = nav.offsetHeight / 2 - 2;
    bubTargetRef.current = {
      x: Math.max(pr, Math.min(nr.width - pr, e.clientX - nr.left)),
      y: Math.max(pr, Math.min(nr.height - pr, e.clientY - nr.top)),
    };
  }, []);

  const onPU = useCallback(() => {
    isDragRef.current = false;
    setIsDrag(false); setDragIdx(null);
  }, []);

  useEffect(() => {
    window.addEventListener("pointermove", onPM);
    window.addEventListener("pointerup", onPU);
    return () => { window.removeEventListener("pointermove", onPM); window.removeEventListener("pointerup", onPU); };
  }, [onPM, onPU]);

  const meta = (() => {
    if (!isDrag || !pill) return null;
    const { cx: ox, cy: oy, width, height } = pill;
    const { x: bx, y: by } = bubPos;
    const pr = height / 2;
    const dist = Math.hypot(bx - ox, by - oy);
    const angle = Math.atan2(by - oy, bx - ox);
    const t = Math.min(dist / (width * 1.1), 1);
    const fade = Math.max(0, 1 - t * 1.25);
    const bubR = pr * (0.88 - t * 0.18);
    const neckW = pr * fade * 0.72;
    const pa = angle + Math.PI / 2;
    const cpx = (ox + bx) / 2, cpy = (oy + by) / 2;
    const eRx = width / 2 + (t < 0.7 ? Math.abs(Math.cos(angle)) * t * pr * 0.8 : 0);
    const eRy = pr - (t < 0.7 ? Math.abs(Math.sin(angle)) * t * pr * 0.25 : 0);
    return { ox, oy, bx, by, pr, bubR, neckW, pa, cpx, cpy, eRx, eRy, fade };
  })();

  const pillFill  = dark ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.92)";
  const pillShine = dark ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.98)";
  const navBg     = dark ? "rgba(20,12,6,0.75)"    : "rgba(255,255,255,0.45)";
  const navBorder = dark ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.65)";
  const navShadow = dark
    ? "0 4px 24px rgba(0,0,0,0.5), inset 0 1.5px 0 rgba(255,255,255,0.08)"
    : "0 4px 24px rgba(0,0,0,0.08), inset 0 1.5px 0 rgba(255,255,255,1)";

  return (
    <nav
      ref={navRef}
      className="px-2 py-2 rounded-[100px] inline-flex items-center gap-1 overflow-hidden"
      style={{
        background: navBg,
        backdropFilter: "blur(24px) saturate(180%) brightness(1.05)",
        WebkitBackdropFilter: "blur(24px) saturate(180%) brightness(1.05)",
        border: `1px solid ${navBorder}`,
        boxShadow: navShadow,
        position: "relative",
        transition: "background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
      }}
      onMouseLeave={() => { if (!isDrag) setHoverIdx(null); }}
    >
      <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%", pointerEvents:"none", zIndex:1, overflow:"hidden" }}>
        <defs>
          <filter id="lg-goo" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5.5" result="blur"/>
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11" result="cm"/>
            <feBlend in="SourceGraphic" in2="cm" mode="normal"/>
          </filter>
          <linearGradient id="lg-gf" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor={pillShine}/>
            <stop offset="55%"  stopColor={pillFill}/>
            <stop offset="100%" stopColor={dark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.55)"}/>
          </linearGradient>
          <radialGradient id="lg-shine" cx="38%" cy="32%" r="58%">
            <stop offset="0%"   stopColor="rgba(255,255,255,0.95)"/>
            <stop offset="60%"  stopColor="rgba(255,255,255,0.4)"/>
            <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
          </radialGradient>
        </defs>
        {pill && !isDrag && (
          <rect x={pill.left} y={pill.top} width={pill.width} height={pill.height}
            rx={pill.height/2} ry={pill.height/2} fill="url(#lg-gf)"
            style={{ filter:"drop-shadow(0 1px 6px rgba(0,0,0,0.08))" }}/>
        )}
        {meta && (
          <>
            <g filter="url(#lg-goo)">
              <ellipse cx={meta.ox} cy={meta.oy} rx={meta.eRx} ry={meta.eRy} fill="url(#lg-gf)"/>
              <circle  cx={meta.bx} cy={meta.by} r={meta.bubR} fill="url(#lg-gf)"/>
              {meta.fade > 0.03 && (
                <path fill="url(#lg-gf)" d={`
                  M ${meta.ox+Math.cos(meta.pa)*meta.neckW} ${meta.oy+Math.sin(meta.pa)*meta.neckW}
                  C ${meta.cpx+Math.cos(meta.pa)*meta.neckW} ${meta.cpy+Math.sin(meta.pa)*meta.neckW},
                    ${meta.bx+Math.cos(meta.pa)*meta.neckW*0.5} ${meta.by+Math.sin(meta.pa)*meta.neckW*0.5},
                    ${meta.bx+Math.cos(meta.pa)*meta.neckW*0.28} ${meta.by+Math.sin(meta.pa)*meta.neckW*0.28}
                  L ${meta.bx-Math.cos(meta.pa)*meta.neckW*0.28} ${meta.by-Math.sin(meta.pa)*meta.neckW*0.28}
                  C ${meta.bx-Math.cos(meta.pa)*meta.neckW*0.5} ${meta.by-Math.sin(meta.pa)*meta.neckW*0.5},
                    ${meta.cpx-Math.cos(meta.pa)*meta.neckW} ${meta.cpy-Math.sin(meta.pa)*meta.neckW},
                    ${meta.ox-Math.cos(meta.pa)*meta.neckW} ${meta.oy-Math.sin(meta.pa)*meta.neckW}
                  Z`}/>
              )}
            </g>
            <circle cx={meta.bx-meta.bubR*0.18} cy={meta.by-meta.bubR*0.22} r={meta.bubR*0.42} fill="url(#lg-shine)"/>
            <circle cx={meta.bx+meta.bubR*0.22} cy={meta.by-meta.bubR*0.28} r={meta.bubR*0.10} fill="rgba(255,255,255,0.75)"/>
          </>
        )}
      </svg>

      <div style={{ position: "relative", zIndex: 3, paddingLeft: 6, paddingRight: 4 }}>
        <PillToggle dark={dark} onToggle={onToggle} />
      </div>
      <div style={{
        width: 1, height: 20, flexShrink: 0, position: "relative", zIndex: 3,
        background: dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)",
        borderRadius: 1, margin: "0 2px",
      }} />
      {LINKS.map((link, idx) => (
        <Link
          key={link.href}
          href={link.href}
          ref={(el) => { if (el) linkRefs.current[idx] = el; }}
          className="text-sm font-bold font-['DM_Sans'] leading-5"
          style={{
            position: "relative", zIndex: 2,
            padding: "10px 18px",
            borderRadius: "100px",
            whiteSpace: "nowrap",
            touchAction: "none",
            userSelect: "none",
            transition: "opacity .2s ease, color 0.4s ease",
            opacity: isDrag && dragIdx === idx ? 0.15 : 1,
            color: dark ? "rgba(240,232,223,0.88)" : "rgba(0,0,0,0.85)",
            WebkitTapHighlightColor: "transparent",
          }}
          onPointerDown={(e: React.PointerEvent<HTMLAnchorElement>) => onLinkPD(e, idx)}
          onMouseEnter={() => { if (!isDrag) setHoverIdx(idx); }}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

// ── Mobile Nav with scroll-aware collapse ─────────────────────────────
function MobileNav({ dark, onToggle, pathname }: {
  dark: boolean;
  onToggle: () => void;
  pathname: string;
}) {
  const [expanded, setExpanded] = useState(true);
  const scrollYRef = useRef(0);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isScrollingRef = useRef(false);

  const activeLink = LINKS.find(l => l.href === pathname) ?? LINKS[0];

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - scrollYRef.current;
      scrollYRef.current = currentY;

      // If actively scrolling (any direction), collapse
      if (Math.abs(delta) > 1) {
        isScrollingRef.current = true;
        setExpanded(false);

        // Clear any pending expand timer
        if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);

        // Re-expand after scroll stops (600ms debounce)
        scrollTimerRef.current = setTimeout(() => {
          isScrollingRef.current = false;
          setExpanded(true);
        }, 600);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const navBg = dark ? "rgba(10,6,3,0.97)" : "rgba(255,255,255,0.97)";
  const borderColor = dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)";

  return (
    <>
      <style>{`
        .mob-nav-inner {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 0.4rem 8px 0;
          position: relative;
        }

        /* Each link slot is always rendered — we animate width/opacity/scale */
        .mob-link-slot {
          overflow: hidden;
          white-space: nowrap;
          transition:
            max-width 0.42s cubic-bezier(0.4, 0, 0.2, 1),
            opacity   0.32s cubic-bezier(0.4, 0, 0.2, 1),
            transform 0.38s cubic-bezier(0.34, 1.3, 0.64, 1),
            flex      0.42s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .mob-link-slot.visible {
          max-width: 120px;
          flex: 1;
          opacity: 1;
          transform: scale(1) translateY(0px);
        }
        .mob-link-slot.hidden-slot {
          max-width: 0px;
          flex: 0;
          opacity: 0;
          transform: scale(0.7) translateY(6px);
          pointer-events: none;
        }

        /* Active tab always visible, grows when others are hidden */
        .mob-link-slot.active-slot {
          max-width: 200px;
          flex: 2;
          opacity: 1;
          transform: scale(1) translateY(0px);
        }

        .mob-link-inner {
          font-size: 0.62rem;
          font-weight: 700;
          font-family: 'DM Sans', sans-serif;
          white-space: nowrap;
          text-align: center;
          padding: 6px 10px;
          border-radius: 100px;
          width: 100%;
          display: block;
          transition: color 0.3s, background 0.3s, font-size 0.35s ease;
        }
        .mob-link-slot.active-slot .mob-link-inner {
          font-size: 0.72rem;
        }
      `}</style>

      <div
        className="sm:hidden fixed bottom-0 left-0 right-0 z-50 w-full"
        style={{
          background: navBg,
          borderTop: `1px solid ${borderColor}`,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          transition: "background 0.4s ease",
          paddingBottom: "calc(0.4rem + env(safe-area-inset-bottom, 0px))",
        }}
      >
        <div className="mob-nav-inner">
          {/* Dark mode toggle — always shown */}
          <div style={{ flexShrink: 0, paddingLeft: 4 }}>
            <PillToggle dark={dark} onToggle={onToggle} />
          </div>

          {/* Thin separator */}
          <div style={{
            width: 1, height: 18, flexShrink: 0,
            background: dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
            borderRadius: 1, margin: "0 2px",
          }} />

          {/* All links always in DOM — CSS drives show/hide */}
          {LINKS.map((link) => {
            const isActive = pathname === link.href;
            let slotClass = "mob-link-slot ";
            if (isActive) {
              slotClass += "active-slot";
            } else if (expanded) {
              slotClass += "visible";
            } else {
              slotClass += "hidden-slot";
            }

            return (
              <div key={link.href} className={slotClass}>
                <Link
                  href={link.href}
                  className="mob-link-inner"
                  style={{
                    color: isActive
                      ? "#92400e"
                      : (dark ? "rgba(240,232,223,0.6)" : "rgba(0,0,0,0.55)"),
                    background: isActive
                      ? (dark ? "rgba(146,64,14,0.22)" : "rgba(146,64,14,0.09)")
                      : "transparent",
                  }}
                >
                  {link.label}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

// ── Header ────────────────────────────────────────────────────────────
export default function Header() {
  const pathname  = usePathname();
  const activeIdx = LINKS.findIndex(l => l.href === pathname);
  const { dark, toggle } = useDarkMode();

  return (
    <header className="w-full flex flex-col items-center" style={{ transition: "background 0.4s ease" }}>

      {/* Top bar */}
      <div
        className="self-stretch flex justify-start items-center"
        style={{
          background: dark ? "rgba(10,6,3,0.97)" : "#ffffff",
          borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.05)"}`,
          transition: "background 0.4s ease, border-color 0.4s ease",
        }}
      >
        <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 md:px-10 h-20 md:h-28 flex items-center justify-between">
          <img
            src="/header/logo.png"
            alt="SMT Trust"
            className="w-10 h-12 md:w-12 md:h-14"
            style={{
              filter: dark ? "brightness(0.88) drop-shadow(0 0 8px rgba(255,180,60,0.12))" : "none",
              transition: "filter 0.4s ease",
            }}
          />
          <div className="flex items-center gap-5 md:gap-7">
            {[
              { src: "/header/ig.png",       alt: "Instagram" },
              { src: "/header/linkedin.png", alt: "LinkedIn"  },
            ].map(({ src, alt }) => (
              <img key={alt} src={src} alt={alt} className="w-6 h-6 cursor-pointer"
                style={{
                  filter: dark ? "invert(1) opacity(0.6)" : "none",
                  transition: "filter 0.4s ease, transform 0.2s ease",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.18)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop floating pill */}
      <div className="fixed left-1/2 top-4 z-50 -translate-x-1/2 hidden sm:block">
        <LiquidPill activeIdx={activeIdx >= 0 ? activeIdx : 0} dark={dark} onToggle={toggle} />
      </div>

      {/* Mobile scroll-aware nav */}
      <MobileNav dark={dark} onToggle={toggle} pathname={pathname} />
    </header>
  );
}