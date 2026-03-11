"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import { useDarkMode } from "@/components/Header";
import Footer from "@/components/Footer";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); }, { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

type FadeDir = "up" | "left" | "right" | "none";
function Fade({ children, delay = 0, dir = "up", className = "", style }: {
  children: ReactNode; delay?: number; dir?: FadeDir; className?: string; style?: React.CSSProperties;
}) {
  const { ref, inView } = useInView();
  const offsets: Record<FadeDir, string> = {
    up: "translateY(32px)", left: "translateX(32px)",
    right: "translateX(-32px)", none: "none",
  };
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "none" : offsets[dir],
      transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
      ...style,
    }}>{children}</div>
  );
}

function getTheme(dark: boolean) {
  return {
    bg:        dark ? "#0f0a07" : "#ffffff",
    text:      dark ? "#f0e8df" : "#0a0604",
    textMuted: dark ? "#9a8070" : "#737373",
    border:    dark ? "rgba(255,255,255,0.08)" : "#e5e7eb",
    borderRow: dark ? "rgba(255,255,255,0.12)" : "#78716c",
    iconBg:    dark ? "rgba(146,64,14,0.2)"   : "rgba(146,64,14,0.08)",
  };
}

// ── Service row ───────────────────────────────────────────────────────
function ServiceRow({ title, desc, delay, dark }: {
  title: string; desc: string; delay: number; dark: boolean;
}) {
  const t = getTheme(dark);
  const [hov, setHov] = useState(false);
  return (
    <Fade delay={delay} dir="up">
      <div
        className="self-stretch flex flex-col md:flex-row justify-start items-start gap-8 md:gap-28 py-14 md:py-20 cursor-default"
        style={{
          borderTop: `1px solid ${t.borderRow}`,
          background: hov ? (dark ? "rgba(146,64,14,0.06)" : "rgba(146,64,14,0.03)") : "transparent",
          transition: "background 0.3s ease, border-color 0.4s ease",
        }}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
      >
        <div className="flex-1 flex items-center">
          <h3 style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)", fontWeight: 400, color: t.text, transition: "color 0.4s ease" }}>
            {title}
          </h3>
        </div>
        <div className="flex-1">
          <p style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1rem, 1.8vw, 1.1rem)", color: t.textMuted, lineHeight: 1.7, transition: "color 0.4s ease" }}>
            {desc}
          </p>
        </div>
      </div>
    </Fade>
  );
}

export default function SavPage() {
  const { dark } = useDarkMode();
  const t = getTheme(dark);

  const services = [
    { title: "Diagnostic Services", desc: "On-site testing enables rapid detection of infections, chronic diseases, and risks through portable diagnostics, ensuring early treatment, convenience, and better care" },
    { title: "Treatment",           desc: "Immediate care provides swift diagnosis and treatment for acute and chronic conditions, ensuring timely relief, preventing complications, and enhancing patient outcomes" },
    { title: "Emergency Care",      desc: "First aid ensures rapid response to injuries or medical issues, while emergency transport swiftly moves patients to partner hospitals for advanced care and treatment" },
    { title: "Health Education",    desc: "Community workshops educate on hygiene, nutrition, and disease prevention, promoting healthier lifestyles, reducing illness risks, and empowering proactive well-being" },
  ];

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-10px); }
        }
        .sav-title { animation: fadeUp 0.9s ease 0.1s both; }
        .sav-sub   { animation: fadeUp 0.9s ease 0.28s both; }
        .sav-img   { animation: fadeUp 0.9s ease 0.5s both; }
        .sav-float { animation: float 5s ease-in-out infinite; }
        .sav-stat-card { position: relative; }
        .sav-stat-card::after {
          content: ''; position: absolute; bottom: 0; left: 0;
          width: 0; height: 2px; background: #92400e; transition: width 0.4s ease;
        }
        .sav-stat-card:hover::after { width: 100%; }
        .sav-img-hover { transition: transform 0.5s ease, box-shadow 0.5s ease; }
        .sav-img-hover:hover { transform: scale(1.02); box-shadow: 0 20px 48px rgba(0,0,0,0.14); }
      `}</style>

      <div style={{ background: t.bg, transition: "background 0.4s ease", width: "100%" }}
        className="flex flex-col items-center overflow-hidden pb-10">

        {/* ── HERO ── */}
        <div className="w-full max-w-[1500px] px-4 sm:px-6 md:px-10 pt-6 flex flex-col items-center gap-10 md:gap-16">
          <div className="sav-title w-full flex flex-col items-center gap-4 text-center">
            <h1 style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(2rem, 6vw, 3.75rem)", fontWeight: 400, lineHeight: 1.2, color: t.text, transition: "color 0.4s ease" }}>
              Sudhanand Arogya Vahini (SAV)
            </h1>
            <p className="sav-sub w-full max-w-[568px]" style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1rem, 2vw, 1.15rem)", color: t.textMuted, lineHeight: 1.65, transition: "color 0.4s ease" }}>
              SAV closes this gap by deploying fully equipped mobile healthcare units, guaranteeing that everyone has access to essential medical care
            </p>
          </div>
          <div className="sav-img sav-float w-full max-w-[900px]">
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl" style={{ aspectRatio: "16/10" }}>
              <img className="w-full h-full object-cover" src="/sav/ai van.png" alt="SAV hero"
                style={{ filter: dark ? "brightness(0.85)" : "none", transition: "filter 0.4s ease" }} />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.25) 0%, transparent 60%)" }} />
            </div>
          </div>
        </div>

        {/* ── MISSION & VISION ── */}
        <div className="w-full max-w-[1200px] px-4 sm:px-6 md:px-10 pt-20 pb-10 flex flex-col gap-8"
          style={{ borderTop: `1px solid ${t.border}`, marginTop: "3rem", transition: "border-color 0.4s ease" }}>

          <Fade dir="up">
            <div className="flex flex-col gap-3">
              <h2 style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(2rem, 5vw, 3.75rem)", fontWeight: 400, lineHeight: 1.2, color: t.text, transition: "color 0.4s ease" }}>
                Our Mission &amp; Vision
              </h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: t.textMuted, transition: "color 0.4s ease" }}>
                Creating impact through education and compassionate care
              </p>
            </div>
          </Fade>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <Fade delay={0} dir="up" className="sav-stat-card pr-4 md:pr-8 py-10 flex flex-col gap-5"
              style={{ borderTop: `1px solid ${t.border}` } as React.CSSProperties}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: t.iconBg }}>
                <svg width="18" height="18" fill="none" stroke="#92400e" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div className="flex flex-col gap-5">
                <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1.7rem, 3vw, 2.25rem)", lineHeight: 1.25, color: t.text, transition: "color 0.4s ease" }}>Mission</div>
                <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1rem, 1.8vw, 1.1rem)", color: t.textMuted, lineHeight: 1.65, transition: "color 0.4s ease" }}>
                  To deliver accessible, affordable, and high-quality healthcare to underserved communities through mobile units and outreach programs
                </div>
              </div>
            </Fade>

            <Fade delay={0.1} dir="up" className="sav-stat-card py-10 md:pl-8 flex flex-col gap-5"
              style={{ borderTop: `1px solid ${t.border}` } as React.CSSProperties}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: t.iconBg }}>
                <svg width="18" height="18" fill="none" stroke="#92400e" strokeWidth="1.8" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="3"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/>
                </svg>
              </div>
              <div className="flex flex-col gap-5">
                <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1.7rem, 3vw, 2.25rem)", lineHeight: 1.25, color: t.text, transition: "color 0.4s ease" }}>Vision</div>
                <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1rem, 1.8vw, 1.1rem)", color: t.textMuted, lineHeight: 1.65, transition: "color 0.4s ease" }}>
                  A self-sufficient healthcare ecosystem where no one is deprived of timely medical care due to financial or geographic barriers
                </div>
              </div>
            </Fade>
          </div>
        </div>

        {/* ── SAVING LIVES + IMAGE ── */}
        <div className="w-full max-w-[1200px] px-4 sm:px-6 md:px-10 pb-14 flex flex-col lg:flex-row gap-10 items-center pt-14"
          style={{ borderTop: `1px solid ${t.border}`, transition: "border-color 0.4s ease" }}>

          <Fade dir="right" className="flex-1 flex flex-col gap-8">
            <div className="flex flex-col gap-10">
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 3vw, 1.9rem)", fontWeight: 500, color: t.text, maxWidth: 384, transition: "color 0.4s ease" }}>
                Saving Lives, One Donation at a Time
              </div>
              <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1rem, 1.8vw, 1.1rem)", color: t.textMuted, maxWidth: 510, transition: "color 0.4s ease" }}>
                SAV was founded with the vision of equitable healthcare access for rural communities
              </div>
            </div>
            <div style={{ borderTop: `1px solid ${t.border}`, paddingTop: "1.25rem", transition: "border-color 0.4s ease" }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", lineHeight: 1.8, color: t.text, transition: "color 0.4s ease" }}>
                The lack of medical infrastructure in these regions often turns minor illnesses into life-threatening conditions. SAV's mobile units bring healthcare directly to the people, reducing dependency on distant hospitals and improving survival rates.
              </p>
            </div>
          </Fade>

          <Fade dir="left" delay={0.1} className="flex-1 flex justify-center">
            <img className="sav-img-hover rounded-[24px] object-cover shadow-lg w-full"
              style={{ maxWidth: 440, aspectRatio: "4/3", filter: dark ? "brightness(0.85)" : "none", transition: "filter 0.4s ease" }}
              src="/sav/van.png" alt="SAV van" />
          </Fade>
        </div>

        {/* ── SERVICES ── */}
        <div className="w-full max-w-[1200px] px-4 sm:px-6 md:px-10 pb-10 flex flex-col gap-10">
          <Fade dir="up">
            <div className="flex flex-col gap-6">
              <h2 style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(2rem, 5vw, 3.75rem)", fontWeight: 400, lineHeight: 1.2, color: t.text, transition: "color 0.4s ease" }}>
                Services We Provide
              </h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: t.textMuted, maxWidth: 536, transition: "color 0.4s ease" }}>
                Delivering essential healthcare through mobile units, diagnostic camps, and rural health centers, bringing quality care directly to communities in need.
              </p>
            </div>
          </Fade>

          <div className="flex flex-col"
            style={{ borderBottom: `1px solid ${t.borderRow}`, transition: "border-color 0.4s ease" }}>
            {services.map((s, i) => (
              <ServiceRow key={s.title} {...s} delay={i * 0.08} dark={dark} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}