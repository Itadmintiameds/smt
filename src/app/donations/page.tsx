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
    rowBg:     dark ? "rgba(255,255,255,0.03)" : "#ffffff",
    rowBorder: dark ? "rgba(255,255,255,0.08)" : "#e5e7eb",
    labelColor: dark ? "#f0e8df" : "#0a0604",
    valueColor: dark ? "#9a8070" : "#737373",
  };
}

// ── Bank detail block ─────────────────────────────────────────────────
interface BankField { label: string; value: string }

function BankBlock({ title, fields, delay, dark }: {
  title: string; fields: BankField[]; delay: number; dark: boolean;
}) {
  const t = getTheme(dark);
  return (
    <Fade delay={delay} dir="up" className="flex-1 min-w-[280px]">
      <div className="py-10 flex flex-col gap-10"
        style={{ borderTop: `1px solid ${t.rowBorder}`, transition: "border-color 0.4s ease" }}>
        <h3 style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 400, lineHeight: 1.3, color: t.text, transition: "color 0.4s ease" }}>
          {title}
        </h3>
        <div className="flex flex-col gap-0">
          {fields.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-1 pt-6 mt-0"
              style={{ borderTop: `1px solid ${t.rowBorder}` }}>
              <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1rem, 2vw, 1.25rem)", color: t.labelColor, transition: "color 0.4s ease" }}>
                {label}
              </div>
              <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1rem, 2vw, 1.25rem)", color: t.valueColor, transition: "color 0.4s ease" }}>
                {value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Fade>
  );
}

export default function DonationsPage() {
  const { dark } = useDarkMode();
  const t = getTheme(dark);

  const domestic: BankField[] = [
    { label: "Account Holder's Name", value: "Dr. M. D. Sachidananda Murthy Memorial Educational Trust" },
    { label: "Bank Name",             value: "State Bank of India" },
    { label: "Account Number",        value: "3496 1148 045" },
    { label: "Branch Name",           value: "SBI N R Mohalla" },
    { label: "IFSC Code",             value: "SBIN0016499" },
    { label: "MICR Code",             value: "570002016" },
    { label: "PAN",                   value: "AACTD2292H" },
    { label: "12AA REG. NO.",         value: "12AA/2018-19/A/10233" },
    { label: "80G REG. NO",           value: "80G/2018-19/A/10036" },
  ];

  const overseas: BankField[] = [
    { label: "Account Holder's Name",   value: "SAS POORNA AROGYA HEALTHCARE PVT LTD" },
    { label: "Bank Name",               value: "Axis Bank Ltd" },
    { label: "Account Number",          value: "9200 2001 3628 100" },
    { label: "Branch Name",             value: "Vijaynagar 2nd stage, Mysuru 017" },
    { label: "IFSC Code",               value: "UTIB0004404" },
    { label: "MICR Code",               value: "570211009" },
    { label: "Swift Code",              value: "AXISINBB151" },
    { label: "PAN",                     value: "AAPCS0883H" },
    { label: "Corporate Identity No.", value: "U851 00KA 2010 PTC0 5225" },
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
        .don-title { animation: fadeUp 0.9s ease 0.1s both; }
        .don-sub   { animation: fadeUp 0.9s ease 0.28s both; }
        .don-img   { animation: fadeUp 0.9s ease 0.5s both; }
        .don-float { animation: float 5s ease-in-out infinite; }
        .don-btn { transition: background 0.25s ease, transform 0.2s ease; }
        .don-btn:hover { background: #78350f !important; transform: translateY(-2px); }
      `}</style>

      <div style={{ background: t.bg, transition: "background 0.4s ease", width: "100%" }}
        className="flex flex-col items-center overflow-hidden pb-10">

        {/* ── HERO ── */}
        <div className="w-full max-w-[1500px] px-4 sm:px-6 md:px-10 pt-6 flex flex-col items-center gap-12 md:gap-28">

          <div className="don-title self-stretch flex flex-col items-center gap-6">
            <div className="self-stretch flex flex-col items-center gap-4">
              <h1 style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(2rem, 6vw, 3.75rem)", lineHeight: 1.2, fontWeight: 400, color: t.text, transition: "color 0.4s ease", textAlign: "center" }}>
                Your Donations Matter
              </h1>
              <p className="don-sub w-full max-w-[384px] text-center" style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1rem, 2vw, 1.15rem)", color: t.textMuted, lineHeight: 1.65, transition: "color 0.4s ease" }}>
                Every donation helps create a brighter future for those in need. Together, we make a difference!
              </p>
            </div>
          </div>

          <div className="don-img don-float self-stretch flex justify-center">
            <div className="w-full max-w-[907px] rounded-3xl overflow-hidden shadow-2xl border-2"
              style={{ aspectRatio: "16/11", borderColor: dark ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.5)" }}>
              <img className="w-full h-full object-cover"
                style={{ filter: dark ? "brightness(0.82)" : "none", transition: "filter 0.4s ease" }}
                src="/donations/money.png" alt="Donations hero" />
            </div>
          </div>
        </div>

        {/* ── BANK DETAILS ── */}
        <div className="w-full max-w-[1200px] px-4 sm:px-6 md:px-10 flex flex-col gap-10">

          <div className="pt-20 pb-6 flex flex-col gap-6"
            style={{ borderTop: `1px solid ${t.border}`, marginTop: "3rem", transition: "border-color 0.4s ease" }}>

            <Fade dir="up">
              <div className="flex flex-col gap-6">
                <h2 style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(2rem, 5vw, 3.75rem)", fontWeight: 400, lineHeight: 1.2, color: t.text, transition: "color 0.4s ease" }}>
                  Support Our Cause
                </h2>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: t.textMuted, transition: "color 0.4s ease" }}>
                  Make a Difference Today. Donate via Bank Transfer
                </p>
              </div>
            </Fade>

            {/* Quote banner */}
            <Fade dir="up" delay={0.1}>
              <div className="w-full rounded-[24px] px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
                style={{
                  background: dark
                    ? "linear-gradient(135deg, #2d1508 0%, #1a0c05 100%)"
                    : "linear-gradient(135deg, #fef3e8 0%, #fde8d0 100%)",
                  border: `1px solid ${dark ? "rgba(146,64,14,0.3)" : "rgba(146,64,14,0.15)"}`,
                  transition: "background 0.4s ease, border-color 0.4s ease",
                }}>
                <blockquote style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1rem, 2.5vw, 1.35rem)", fontStyle: "italic", color: t.text, lineHeight: 1.55, maxWidth: 520, transition: "color 0.4s ease" }}>
                  "Every contribution you make helps us bring essential healthcare, education, and support to communities that need it most. By donating today, you are not just giving funds — you are giving hope."
                </blockquote>
                <button
                  className="don-btn flex-shrink-0 px-6 py-3.5 rounded-full text-white text-sm font-bold font-['DM_Sans']"
                  style={{ background: "#92400e" }}>
                  Donate Now →
                </button>
              </div>
            </Fade>
          </div>

          {/* Two bank columns */}
          <div className="flex flex-col lg:flex-row gap-0 lg:gap-20 pb-20"
            style={{ borderTop: `1px solid ${t.border}`, paddingTop: "0.5rem", transition: "border-color 0.4s ease" }}>
            <BankBlock title="Bank Account Details for Donations From Within India" fields={domestic} delay={0.1} dark={dark} />
            <BankBlock title="Bank Account Details for Donations From Overseas"    fields={overseas} delay={0.2} dark={dark} />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}