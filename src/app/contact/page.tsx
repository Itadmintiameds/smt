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
function Fade({ children, delay = 0, dir = "up", className = "" }: {
  children: ReactNode; delay?: number; dir?: FadeDir; className?: string;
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
    }}>{children}</div>
  );
}

function getTheme(dark: boolean) {
  return {
    bg:           dark ? "#0f0a07" : "#ffffff",
    text:         dark ? "#f0e8df" : "#0a0604",
    textMuted:    dark ? "#9a8070" : "#737373",
    border:       dark ? "rgba(255,255,255,0.08)" : "#e5e7eb",
    formBg:       dark ? "rgba(255,255,255,0.03)" : "#ffffff",
    formBorder:   dark ? "rgba(255,255,255,0.08)" : "#e5e7eb",
    inputBorder:  dark ? "rgba(255,255,255,0.2)"  : "#78716c",
    inputActive:  "#92400e",
    labelColor:   dark ? "rgba(240,232,223,0.5)"  : "#78716c",
    inputColor:   dark ? "#f0e8df" : "#0a0604",
  };
}

// ── Contact info item ─────────────────────────────────────────────────
function ContactItem({ icon, title, sub, value, href }: {
  icon: ReactNode; title: string; sub: string; value: string; href?: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: "rgba(255,255,255,0.12)" }}>
          {icon}
        </div>
        <div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", fontWeight: 600, color: "rgba(255,255,255,0.95)" }}>{title}</div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "rgba(255,255,255,0.5)" }}>{sub}</div>
        </div>
      </div>
      {href ? (
        <a href={href} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", fontWeight: 500, color: "white", textDecoration: "underline", textDecorationColor: "rgba(255,255,255,0.35)", paddingLeft: "3rem" }}>
          {value}
        </a>
      ) : (
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 500, color: "rgba(255,255,255,0.85)", lineHeight: 1.6, paddingLeft: "3rem" }}>
          {value}
        </p>
      )}
    </div>
  );
}

export default function ContactPage() {
  const { dark } = useDarkMode();
  const t = getTheme(dark);
  const [focused, setFocused] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const iStyle = (field: string): React.CSSProperties => ({
    width: "100%",
    padding: "10px 8px",
    borderBottom: `1.5px solid ${focused === field ? t.inputActive : t.inputBorder}`,
    outline: "none",
    background: "transparent",
    color: t.inputColor,
    fontFamily: "'Inter', sans-serif",
    fontSize: "1rem",
    fontWeight: 500,
    transition: "border-color 0.3s ease, color 0.4s ease",
  });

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
        .ct-title { animation: fadeUp 0.9s ease 0.1s both; }
        .ct-sub   { animation: fadeUp 0.9s ease 0.28s both; }
        .ct-img   { animation: fadeUp 0.9s ease 0.5s both; }
        .ct-float { animation: float 5s ease-in-out infinite; }
        .ct-btn { transition: background 0.25s ease, transform 0.2s ease, box-shadow 0.25s ease; }
        .ct-btn:hover { background: #78350f !important; transform: translateY(-2px); box-shadow: 0 8px 20px rgba(146,64,14,0.35); }
        .ct-contact-item { transition: transform 0.3s ease; }
        .ct-contact-item:hover { transform: translateX(4px); }
      `}</style>

      <div style={{ background: t.bg, transition: "background 0.4s ease", width: "100%" }}
        className="pb-28 flex flex-col items-center overflow-hidden">

        {/* ── HERO ── */}
        <div className="w-full max-w-[1500px] px-4 sm:px-6 md:px-10 pt-6 flex flex-col items-center gap-12 md:gap-28">

          <div className="ct-title self-stretch flex flex-col items-center gap-6">
            <div className="self-stretch flex flex-col items-center gap-4">
              <h1 style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(2rem, 6vw, 3.75rem)", lineHeight: 1.2, fontWeight: 400, color: t.text, transition: "color 0.4s ease", textAlign: "center" }}>
                Reach Out to SMT
              </h1>
              <p className="ct-sub w-full max-w-[384px] text-center" style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1rem, 2vw, 1.15rem)", color: t.textMuted, lineHeight: 1.65, transition: "color 0.4s ease" }}>
                Have questions, ideas, or want to support our mission? Reach out and let's make a difference together!
              </p>
            </div>
          </div>

          <div className="ct-img ct-float self-stretch flex justify-center">
            <div className="w-full max-w-[907px] rounded-3xl overflow-hidden shadow-2xl border-2"
              style={{ aspectRatio: "16/11", borderColor: dark ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.5)" }}>
              <img className="w-full h-full object-cover"
                style={{ filter: dark ? "brightness(0.82)" : "none", transition: "filter 0.4s ease" }}
                src="/contact/call.png" alt="Contact hero" />
            </div>
          </div>
        </div>

        {/* ── FORM + CONTACT CARD ── */}
        <div className="w-full max-w-[1200px] px-4 sm:px-6 md:px-10 pt-16 flex flex-col lg:flex-row gap-8 items-stretch">

          {/* Form */}
          <Fade dir="right" className="flex-1">
            <div className="h-full rounded-3xl px-6 md:px-10 py-8 flex flex-col gap-6"
              style={{ background: t.formBg, border: `1px solid ${t.formBorder}`, transition: "background 0.4s ease, border-color 0.4s ease" }}>

              <h2 style={{ fontFamily: "'Crimson Text', serif", fontSize: "clamp(1.4rem, 3vw, 2rem)", color: t.text, transition: "color 0.4s ease" }}>
                Send us a message
              </h2>

              {submitted ? (
                <div className="flex-1 flex flex-col items-center justify-center gap-4 py-16">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: "rgba(146,64,14,0.12)" }}>
                    <svg width="28" height="28" fill="none" stroke="#92400e" strokeWidth="2.5" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <p style={{ fontFamily: "'Crimson Text', serif", fontSize: "1.2rem", color: t.text, textAlign: "center", transition: "color 0.4s ease" }}>
                    Message sent! We'll get back to you within 48 hours.
                  </p>
                </div>
              ) : (
                <form className="flex-1 flex flex-col justify-center gap-6"
                  onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>

                  {[
                    { id: "name",  label: "Your Name",     type: "text",  ph: "Your name"          },
                    { id: "email", label: "Email ID",       type: "email", ph: "you@company.com"    },
                    { id: "phone", label: "Phone number",   type: "tel",   ph: "Enter phone number" },
                  ].map(({ id, label, type, ph }) => (
                    <label key={id} className="flex flex-col gap-2">
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 500, color: t.labelColor, transition: "color 0.4s ease" }}>
                        {label}
                      </span>
                      <input type={type} placeholder={ph} style={iStyle(id)}
                        onFocus={() => setFocused(id)} onBlur={() => setFocused(null)} />
                    </label>
                  ))}

                  <label className="flex flex-col gap-2">
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 500, color: t.labelColor, transition: "color 0.4s ease" }}>
                      Message
                    </span>
                    <textarea placeholder="Write your message here" rows={5}
                      style={{ ...iStyle("msg"), resize: "none" }}
                      onFocus={() => setFocused("msg")} onBlur={() => setFocused(null)} />
                  </label>

                  <button type="submit" className="ct-btn w-full px-5 py-3.5 rounded-full text-white text-sm font-bold font-['DM_Sans']"
                    style={{ background: "#92400e" }}>
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </Fade>

          {/* Contact card */}
          <Fade dir="left" delay={0.15} className="flex-1 lg:max-w-[440px]">
            <div className="h-full rounded-3xl px-6 md:px-10 py-10 md:py-20 flex flex-col justify-center gap-8 md:gap-10 overflow-hidden"
              style={{ background: dark ? "linear-gradient(135deg, #2d1508 0%, #1a0c05 100%)" : "#92400e", transition: "background 0.4s ease" }}>

              <div className="ct-contact-item">
                <ContactItem
                  icon={<svg width="20" height="20" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>}
                  title="Mail us" sub="Mail us your query - we'll reply within 48 hours"
                  value="info@tiameds.ai" href="mailto:info@tiameds.ai"
                />
              </div>

              <div className="ct-contact-item">
                <ContactItem
                  icon={<svg width="20" height="20" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.12 3.18 2 2 0 012.11 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l.46-.46a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>}
                  title="Call us" sub="Call our team Mon-Sat from 9am to 7pm"
                  value="+91 821 428 0152" href="tel:+918214280152"
                />
              </div>

              <div className="ct-contact-item">
                <ContactItem
                  icon={<svg width="20" height="20" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>}
                  title="Visit us" sub="Visit our office Mon-Sat from 9am to 8pm"
                  value="Sy. No. 59, 2nd Floor, Dakshina Murthy Towers, Devanooru, Rajeevnagara 2nd Stage, Udayagiri, Mysore 570019."
                />
              </div>
            </div>
          </Fade>
        </div>
      </div>
      <Footer />
    </>
  );
}