"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import { useDarkMode } from "@/components/Header";
import Footer from "@/components/Footer";

// ── Hooks ─────────────────────────────────────────────────────────────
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

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const { ref, inView } = useInView(0.4);
  useEffect(() => {
    if (!inView) return;
    const step = to / (1800 / 16); let cur = 0;
    const t = setInterval(() => {
      cur = Math.min(cur + step, to); setVal(Math.floor(cur));
      if (cur >= to) clearInterval(t);
    }, 16);
    return () => clearInterval(t);
  }, [inView, to]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

type FadeDir = "up" | "left" | "right" | "none";
function Fade({ children, delay = 0, dir = "up", className = "", style }: {
  children: ReactNode; delay?: number; dir?: FadeDir;
  className?: string; style?: React.CSSProperties;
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

// ── Theme ─────────────────────────────────────────────────────────────
function getTheme(dark: boolean) {
  return {
    bg:           dark ? "#0f0a07" : "#ffffff",
    text:         dark ? "#f0e8df" : "#0a0604",
    textMuted:    dark ? "#9a8070" : "#6b7280",
    border:       dark ? "rgba(255,255,255,0.08)" : "#e5e7eb",
    cardBg:       dark ? "#1c1008" : "#ffffff",
    cardShadow:   dark ? "0 6px 20px rgba(0,0,0,0.5)" : "0px 6px 12px rgba(0,0,0,0.06)",
    cardOutline:  dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
  };
}

// ── Trustee card ──────────────────────────────────────────────────────
function TrusteeCard({ name, role, img, delay, dark }: {
  name: string; role: string; img: string; delay: number; dark: boolean;
}) {
  const t = getTheme(dark);
  const [hov, setHov] = useState(false);
  return (
    <Fade delay={delay} dir="up">
      <div
        className="w-72 sm:w-80 rounded-2xl overflow-hidden flex flex-col"
        style={{
          background: t.cardBg,
          boxShadow: hov
            ? (dark ? "0 20px 48px rgba(0,0,0,0.7)" : "0 16px 40px rgba(0,0,0,0.12)")
            : t.cardShadow,
          outline: `1px solid ${t.cardOutline}`,
          transform: hov ? "translateY(-6px)" : "translateY(0)",
          transition: "transform 0.35s ease, box-shadow 0.35s ease, background 0.4s ease",
        }}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
      >
        <div className="w-full overflow-hidden" style={{ height: 220 }}>
          <img
            src={img} alt={name}
            className="w-full h-full object-cover"
            style={{ transform: hov ? "scale(1.05)" : "scale(1)", transition: "transform 0.5s ease" }}
          />
        </div>
        <div className="p-6 flex flex-col items-center gap-1">
          <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "1.2rem", color: t.text, transition: "color 0.4s ease" }}>{name}</div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: t.textMuted, transition: "color 0.4s ease" }}>{role}</div>
        </div>
      </div>
    </Fade>
  );
}

// ── Page ──────────────────────────────────────────────────────────────
export default function HomePage() {
  const { dark } = useDarkMode();
  const t = getTheme(dark);

  const row1 = [
    { name: "Dr. Sini Arjun",        role: "Pathologist",         img: "/home/sini.png"    },
    { name: "Dr. Arjun Sachidanand", role: "Orthopaedic Surgeon", img: "/home/arjun.png"   },
    { name: "Mr. Diwakar M. N.",     role: "Field Operations",    img: "/home/diwakar.png" },
  ];
  const row2 = [
    { name: "Mr. Devadas",           role: "Volunteer",           img: "/home/devdas.png"  },
    { name: "Ms. Akshata Ganesh",    role: "Teacher & Scholar",   img: "/home/akshata.png" },
    { name: "Mr. Abhinandan S. Rao", role: "Project Manager",     img: "/home/abhi.png"    },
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
        .home-title { animation: fadeUp 0.9s ease 0.1s both; }
        .home-img   { animation: fadeUp 0.9s ease 0.4s both; }
        .home-float { animation: float 5s ease-in-out infinite; }

        .home-btn-primary {
          background: #92400e;
          transition: background 0.25s ease, transform 0.2s ease, box-shadow 0.25s ease;
        }
        .home-btn-primary:hover {
          background: #78350f !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(146,64,14,0.35);
        }
        .home-btn-primary:active { transform: translateY(0); }

        .home-stat-card { position: relative; }
        .home-stat-card::after {
          content: ''; position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: #92400e;
          transition: width 0.4s ease;
        }
        .home-stat-card:hover::after { width: 100%; }
      `}</style>

      <div style={{ background: t.bg, transition: "background 0.4s ease", width: "100%" }}
        className="flex flex-col items-center overflow-hidden">

        {/* ── HERO ── */}
        <div className="w-full max-w-[1500px] px-4 sm:px-6 md:px-10 pt-10 pb-6 flex flex-col items-center gap-8 md:gap-16">
          <h1 className="home-title w-full max-w-[800px] text-center font-normal font-['Crimson_Text']"
            style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", lineHeight: 1.25, color: t.text, transition: "color 0.4s ease" }}>
            <span className="block">Dr. M. D. Sachidananda Murthy</span>
            <span className="block">Memorial Educational Trust</span>
          </h1>

          <div className="home-img home-float w-full max-w-[900px]">
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl" style={{ aspectRatio: "16/10" }}>
              <img className="w-full h-full object-cover" src="/home/hands.png" alt="Hero" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.18) 0%, transparent 60%)" }} />
            </div>
          </div>
        </div>

        {/* ── STATS + ABOUT ── */}
        <div className="w-full max-w-[1200px] px-4 sm:px-6 md:px-10 py-10 flex flex-col items-center">

          {/* Heading + stats */}
          <div className="self-stretch pt-14 pb-10 flex flex-col gap-8"
            style={{ borderTop: `1px solid ${t.border}`, transition: "border-color 0.4s ease" }}>

            <Fade dir="up">
              <div className="flex flex-col gap-4">
                <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", lineHeight: 1.25, color: t.text, transition: "color 0.4s ease" }}>
                  Touching Lives, Reaching Every Corner
                </div>
                <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1rem, 1.8vw, 1.1rem)", color: t.textMuted, lineHeight: 1.6, transition: "color 0.4s ease" }}>
                  Bringing essential care, support, and hope to communities far and wide
                </div>
              </div>
            </Fade>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0">
              {[
                { icon: "/home/cable.png", stat: <><Counter to={600000} suffix="+" /> Lives Touched</>, desc: "We ensure that every individual receives the care they deserve, regardless of their background.", delay: 0 },
                { icon: "/home/acc.png",   stat: <><Counter to={10}     suffix="+" /> Districts Covered</>, desc: "Bringing hope and support to even the most remote villages, ensuring no one is left behind.", delay: 0.1 },
                { icon: "/home/acc.png",   stat: <><Counter to={780}    suffix="+" /> Villages Covered</>, desc: "We've reached over 780 villages, bringing vital services to communities far and wide.", delay: 0.2 },
              ].map((s, i) => (
                <Fade key={i} delay={s.delay} dir="up"
                  className="home-stat-card pr-4 py-8 flex flex-col gap-5"
                  style={{ borderTop: `1px solid ${t.border}` }}>
                  <img src={s.icon} alt="" className="w-5 h-5 object-contain"
                    style={{ filter: dark ? "invert(1) opacity(0.6)" : "none", transition: "filter 0.4s ease" }} />
                  <div className="flex flex-col gap-3">
                    <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1.4rem, 3vw, 1.9rem)", lineHeight: 1.3, color: t.text, transition: "color 0.4s ease" }}>
                      {s.stat}
                    </div>
                    <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "1rem", color: t.textMuted, lineHeight: 1.65, transition: "color 0.4s ease" }}>
                      {s.desc}
                    </div>
                  </div>
                </Fade>
              ))}
            </div>
          </div>

          {/* About */}
          <div className="w-full pb-10 flex flex-col lg:flex-row gap-0"
            style={{ borderTop: `1px solid ${t.border}`, transition: "border-color 0.4s ease" }}>

            <Fade dir="right" className="flex-1 pt-12 pb-10 lg:pr-10 flex flex-col gap-8">
              <div className="flex flex-col gap-6">
                <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: 1.15, color: t.text, transition: "color 0.4s ease" }}>
                  About SMT
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: t.textMuted, lineHeight: 1.7, maxWidth: 510, transition: "color 0.4s ease" }}>
                  From nurturing young learners to bringing healthcare to the remotest communities, SMT Trust is transforming lives across Karnataka.
                </div>
              </div>
              <div style={{ borderTop: `1px solid ${t.border}`, paddingTop: "1.5rem", transition: "border-color 0.4s ease" }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: t.text, lineHeight: 1.8, transition: "color 0.4s ease" }}>
                  Established in March 2013, the Dr. M. D. Sachidananda Murthy Memorial Educational Trust was founded with a dual mission: to educate and to heal. Under the leadership of Dr. Arjun Sachidanand (Founder Trustee) and Mr. Diwakar M. N. (Treasurer), the Trust began its work in the education sector and soon expanded into healthcare.
                  <br /><br />
                  Over the years, the Trust has run a pre-school in Mysore called Bright Champs and provided free education for over 60 students, whilst organizing numerous charitable initiatives. One of its key projects is the Sudhanand Arogya Vahini, a mobile health initiative developed in response to COVID-19.
                  <br /><br />
                  The Trust has now embarked on another, potentially life-saving project — the CurePlus Blood Bank — with capacity to store 2,000 units of blood for regions across Mysore, Chamajanagara, Hassan, Mandya, Kodagu and more.
                </div>
              </div>
            </Fade>

            <Fade dir="left" delay={0.1} className="flex-1 lg:max-w-[480px] pt-6 lg:pt-12 pb-10 flex items-start justify-center">
              <img
                className="w-full rounded-[24px] object-cover shadow-lg"
                style={{
                  maxHeight: 680,
                  filter: dark ? "brightness(0.88)" : "none",
                  transition: "filter 0.4s ease",
                }}
                src="/home/logo2.png" alt="About SMT"
              />
            </Fade>
          </div>

          {/* Get Involved */}
          <Fade dir="up" className="w-full pb-20">
            <div
              className="w-full px-6 sm:px-10 md:px-14 py-12 md:py-16 rounded-[24px] flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8 overflow-hidden"
              style={{
                backgroundImage: "url('/home/shake.jpg')",
                backgroundSize: "cover", backgroundPosition: "center",
                backgroundColor: dark ? "rgba(0,0,0,0.55)" : "rgba(0,0,0,0.3)",
                backgroundBlendMode: "darken",
              }}
            >
              <div className="flex flex-col gap-4 max-w-xl">
                <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1.6rem, 4vw, 2.4rem)", lineHeight: 1.25, color: "white" }}>
                  Get Involved
                </div>
                <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1rem, 1.8vw, 1.1rem)", lineHeight: 1.65, color: "rgba(255,255,255,0.9)", maxWidth: 380 }}>
                  Join us as a volunteer or partner. Your time, funds, or expertise helps bring quality healthcare to more people.
                </div>
              </div>
              <button className="home-btn-primary flex-shrink-0 px-6 py-3.5 rounded-full inline-flex items-center gap-2 text-white text-sm font-bold font-['DM_Sans']">
                Contact Us
                <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" />
              </button>
            </div>
          </Fade>

          {/* Donate */}
          <div className="w-full pb-20 flex flex-col md:flex-row gap-8 items-center pt-10"
            style={{ borderTop: `1px solid ${t.border}`, transition: "border-color 0.4s ease" }}>
            <Fade dir="right" className="flex-1 w-full">
              <img
                className="w-full rounded-[24px] object-cover shadow-md"
                style={{ maxHeight: 500, filter: dark ? "brightness(0.85)" : "none", transition: "filter 0.4s ease" }}
                src="/home/donate.png" alt="Donate"
              />
            </Fade>
            <Fade dir="left" delay={0.15} className="flex-1 flex flex-col gap-8 md:gap-10">
              <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1.1rem, 2.5vw, 1.6rem)", lineHeight: 1.7, color: t.text, transition: "color 0.4s ease" }}>
                "Every contribution you make helps us bring essential healthcare, education, and support to communities that need it most. By donating today, you are not just giving funds — you are giving hope, improving lives, and creating a brighter future for countless families."
              </div>
              <div className="flex flex-col gap-3">
                <button className="home-btn-primary self-start px-6 py-3.5 rounded-full inline-flex items-center gap-2 text-white text-sm font-bold font-['DM_Sans']">
                  Donate Now <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" />
                </button>
                <div style={{ fontFamily: "'Crimson Text', serif", fontSize: "1rem", color: t.text, transition: "color 0.4s ease" }}>Every Donation Brings Hope</div>
              </div>
            </Fade>
          </div>
        </div>

        {/* ── TRUSTEES ── */}
        <div className="w-full pb-20 flex flex-col items-center gap-10 px-4 sm:px-6 md:px-10">
          <Fade dir="up">
            <div className="text-center font-normal font-['Crimson_Text']"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", lineHeight: 1.3, color: t.text, transition: "color 0.4s ease" }}>
              Meet Our Trustees
            </div>
          </Fade>
          <div className="w-full max-w-[1200px] flex flex-wrap justify-center gap-6">
            {row1.map((p, i) => <TrusteeCard key={p.name} {...p} delay={i * 0.1} dark={dark} />)}
          </div>
          <div className="w-full max-w-[1200px] flex flex-wrap justify-center gap-6">
            {row2.map((p, i) => <TrusteeCard key={p.name} {...p} delay={i * 0.1} dark={dark} />)}
          </div>
        </div>

      </div>
      <Footer />
    </>
  );
}