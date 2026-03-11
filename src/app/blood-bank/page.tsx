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
    iconBg:    dark ? "rgba(146,64,14,0.2)"   : "rgba(146,64,14,0.08)",
  };
}

export default function BloodBankPage() {
  const { dark } = useDarkMode();
  const t = getTheme(dark);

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
        .bb-hero-title { animation: fadeUp 0.9s ease 0.1s both; }
        .bb-hero-sub   { animation: fadeUp 0.9s ease 0.28s both; }
        .bb-hero-btn   { animation: fadeUp 0.9s ease 0.42s both; }
        .bb-hero-img   { animation: fadeUp 0.9s ease 0.55s both; }
        .bb-float      { animation: float 5s ease-in-out infinite; }
        .bb-btn { transition: background 0.25s ease, transform 0.2s ease, box-shadow 0.25s ease; }
        .bb-btn:hover { background: #78350f !important; transform: translateY(-2px); box-shadow: 0 8px 20px rgba(146,64,14,0.35); }
        .bb-stat-card { position: relative; }
        .bb-stat-card::after {
          content: ''; position: absolute; bottom: 0; left: 0;
          width: 0; height: 2px; background: #92400e; transition: width 0.4s ease;
        }
        .bb-stat-card:hover::after { width: 100%; }
        .bb-img-hover { transition: transform 0.5s ease, box-shadow 0.5s ease; }
        .bb-img-hover:hover { transform: scale(1.02); box-shadow: 0 20px 48px rgba(0,0,0,0.14); }
      `}</style>

      <div style={{ background: t.bg, transition: "background 0.4s ease", width: "100%" }}
        className="px-4 md:px-10 pb-5 flex flex-col items-center overflow-hidden">

        {/* HERO */}
        <div className="w-full max-w-[1500px] pt-4 flex flex-col items-center gap-10 md:gap-20">
          <div className="self-stretch flex flex-col items-center gap-5">
            <div className="bb-hero-title self-stretch flex flex-col items-center gap-3">
              <h1 className="self-stretch text-center font-normal font-['Crimson_Text']"
                style={{ fontSize: "clamp(2rem, 6vw, 3.75rem)", lineHeight: 1.2, color: t.text, transition: "color 0.4s ease" }}>
                CurePlus Blood Bank
              </h1>
              <p className="bb-hero-sub w-full max-w-sm text-center font-normal font-['Crimson_Text'] leading-relaxed"
                style={{ fontSize: "clamp(1rem, 2vw, 1.15rem)", color: t.textMuted, transition: "color 0.4s ease" }}>
                Saving lives is its own reward, but at CurePlus, we like to thank our donors with something special.
              </p>
            </div>
            <button className="bb-btn bb-hero-btn px-5 py-3.5 rounded-full inline-flex items-center gap-1.5" style={{ background: "#92400e" }}>
              <span className="text-white text-sm font-bold font-['DM_Sans'] leading-5">Learn More</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" />
            </button>
          </div>
          <div className="bb-hero-img bb-float w-full max-w-[900px]">
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl" style={{ aspectRatio: "16/10" }}>
              <img className="w-full h-full object-cover" src="/blood-bank/blood.png" alt="Blood bank hero" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.2) 0%, transparent 60%)" }} />
            </div>
          </div>
        </div>

        {/* MISSION & VISION */}
        <div className="w-full max-w-[1200px] py-10 flex flex-col">
          <div className="self-stretch pt-14 pb-10 flex flex-col gap-8"
            style={{ borderTop: `1px solid ${t.border}`, transition: "border-color 0.4s ease" }}>
            <Fade dir="up">
              <div className="flex flex-col gap-3">
                <h2 className="font-normal font-['Crimson_Text']"
                  style={{ fontSize: "clamp(2rem, 5vw, 3.75rem)", lineHeight: 1.2, color: t.text, transition: "color 0.4s ease" }}>
                  Our Mission &amp; Vision
                </h2>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: t.textMuted, transition: "color 0.4s ease" }}>
                  Creating impact through education and compassionate care
                </p>
              </div>
            </Fade>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              <Fade delay={0} dir="up" className="bb-stat-card pr-4 md:pr-8 py-10 flex flex-col gap-5"
                style={{ borderTop: `1px solid ${t.border}` } as React.CSSProperties}>
                <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: t.iconBg }}>
                  <svg width="18" height="18" fill="none" stroke="#92400e" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <div className="flex flex-col gap-4">
                  <h3 className="font-normal font-['Crimson_Text']"
                    style={{ fontSize: "clamp(1.7rem, 3vw, 2.25rem)", lineHeight: 1.25, color: t.text, transition: "color 0.4s ease" }}>Mission</h3>
                  <p className="font-normal font-['Crimson_Text'] leading-relaxed"
                    style={{ fontSize: "clamp(1rem, 1.8vw, 1.1rem)", color: t.textMuted, transition: "color 0.4s ease" }}>
                    To build a strong and self-sustaining community of 30,000 voluntary blood donors across the district by 2026, ensuring a consistent and timely supply of safe blood for emergency care and ongoing medical treatments.
                  </p>
                </div>
              </Fade>

              <Fade delay={0.1} dir="up" className="bb-stat-card py-10 md:pl-8 md:pr-4 flex flex-col gap-5"
                style={{ borderTop: `1px solid ${t.border}` } as React.CSSProperties}>
                <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: t.iconBg }}>
                  <svg width="18" height="18" fill="none" stroke="#92400e" strokeWidth="1.8" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="3"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/>
                  </svg>
                </div>
                <div className="flex flex-col gap-4">
                  <h3 className="font-normal font-['Crimson_Text']"
                    style={{ fontSize: "clamp(1.7rem, 3vw, 2.25rem)", lineHeight: 1.25, color: t.text, transition: "color 0.4s ease" }}>Vision</h3>
                  <p className="font-normal font-['Crimson_Text'] leading-relaxed"
                    style={{ fontSize: "clamp(1rem, 1.8vw, 1.1rem)", color: t.textMuted, transition: "color 0.4s ease" }}>
                    To create a sustainable and compassionate blood donation ecosystem that empowers individuals to save lives, while nurturing a culture of voluntary giving, unity, and care within the community.
                  </p>
                </div>
              </Fade>
            </div>
          </div>

          {/* SAVING LIVES */}
          <div className="w-full pb-16 flex flex-col lg:flex-row gap-10 items-center pt-14"
            style={{ borderTop: `1px solid ${t.border}`, transition: "border-color 0.4s ease" }}>
            <Fade dir="right" className="flex-1 flex flex-col gap-8">
              <div className="flex flex-col gap-6">
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 3vw, 1.9rem)", fontWeight: 500, color: t.text, transition: "color 0.4s ease" }}>
                  Saving Lives, One Donation at a Time
                </h2>
                <p className="font-normal font-['Crimson_Text'] leading-relaxed"
                  style={{ fontSize: "clamp(1rem, 1.8vw, 1.1rem)", color: t.textMuted, transition: "color 0.4s ease" }}>
                  Donate today, as every drop makes a difference!
                </p>
              </div>
              <div style={{ borderTop: `1px solid ${t.border}`, paddingTop: "1.5rem", transition: "border-color 0.4s ease" }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", lineHeight: 1.8, color: t.text, transition: "color 0.4s ease" }}>
                  CurePlus Blood Bank, by Dr. M.D. Sachidananda Murthy Memorial Educational Trust, ensures safe and timely blood access across Karnataka. Headquartered in Mysuru with a 2,000+ unit capacity, we serve CurePlus Hospitals and rural areas through mobile units and storage centers, bringing life-saving support closer to those in need.
                </p>
              </div>
            </Fade>
            <Fade dir="left" delay={0.1} className="flex-1 flex justify-center">
              <img className="bb-img-hover rounded-[24px] object-cover shadow-lg w-full"
                style={{ maxWidth: 420, aspectRatio: "4/3", filter: dark ? "brightness(0.85)" : "none", transition: "filter 0.4s ease" }}
                src="/blood-bank/A.png" alt="Donation visual" />
            </Fade>
          </div>

          {/* ABOUT */}
          <div className="w-full pb-20 flex flex-col lg:flex-row gap-10 items-start pt-14"
            style={{ borderTop: `1px solid ${t.border}`, transition: "border-color 0.4s ease" }}>
            <Fade dir="right" className="flex-1 flex justify-center order-2 lg:order-1">
              <img className="bb-img-hover rounded-[24px] object-cover shadow-lg w-full"
                style={{ maxWidth: 500, aspectRatio: "4/3", filter: dark ? "brightness(0.85)" : "none", transition: "filter 0.4s ease" }}
                src="/blood-bank/ai van.png" alt="About visual" />
            </Fade>
            <Fade dir="left" delay={0.1} className="flex-1 flex flex-col gap-8 order-1 lg:order-2">
              <div className="flex flex-col gap-5">
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 3vw, 1.9rem)", fontWeight: 500, color: t.text, transition: "color 0.4s ease" }}>
                  About Us
                </h2>
                <p className="font-normal font-['Crimson_Text'] leading-relaxed"
                  style={{ fontSize: "clamp(1rem, 1.8vw, 1.1rem)", color: t.textMuted, transition: "color 0.4s ease" }}>
                  CurePlus Blood Bank ensures safe, timely, and accessible blood services across Karnataka — connecting donors, hospitals, and communities to save lives.
                </p>
              </div>
              <div style={{ borderTop: `1px solid ${t.border}`, paddingTop: "1.25rem", transition: "border-color 0.4s ease" }}>
                <p className="font-normal font-['Crimson_Text'] leading-relaxed"
                  style={{ fontSize: "clamp(1rem, 1.8vw, 1.1rem)", color: t.text, transition: "color 0.4s ease" }}>
                  Welcome to CurePlus Blood Bank, an initiative by Dr. M. D. Sachidananda Murthy Memorial Educational Trust, dedicated to saving lives through an advanced blood storage and distribution network. Based in Mysuru with a 2,000-unit capacity, we support CurePlus Hospitals and rural areas across Karnataka. Through our Sudhanand Arogya Vahini mobile labs and storage centers, we ensure safe, timely, and accessible blood services for even the most remote regions. Working with donors, hospitals, and organizations, CurePlus bridges the gap between those who can give and those in need.
                </p>
              </div>
            </Fade>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}