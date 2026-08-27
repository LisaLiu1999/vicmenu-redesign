"use client";

import { useState, useEffect, useRef, type CSSProperties } from "react";

const logoImg = "/assets/new_logo_4x.png";
const posImg = "/assets/VIC-POS-Machine-HiRes-4K.png";
const laptopImg = "/assets/ChatGPT_Image_Aug_18__2026__04_32_27_PM.png";
const iphoneImg = "/assets/Asset_1_4x.png";
const featureCardsImg = "/assets/VIC_Menu_Feature_Cards_v2__bold___2_.png";
const banhmiLogo = "/assets/image-15.png";
const banhmiPhoto = "/assets/image-16.png";
const iconContactUs = "/assets/c_4x.png";
const iconQA = "/assets/q_4x.png";
const iconBell = "/assets/2_4x.png";
const iconHeart = "/assets/3_4x.png";
const iconChart = "/assets/4_4x.png";
const iconMenu = "/assets/5_4x.png";
const iconQR = "/assets/6_4x.png";
const iconClock = "/assets/7_4x.png";
const iconLoyalty = "/assets/8_4x.png";
const iconInsights = "/assets/9_4x.png";
const iconSelfOrder = "/assets/10_4x.png";
const iconMenuStudio = "/assets/11_4x-1.png";
const heroWords = ["faster.", "effortlessly.", "smarter."];

// ─── Scroll reveal ────────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .handline");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("revealed"); }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// ─── Counter animation ────────────────────────────────────────────────────────
function useCounter(target: number, duration = 1600, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCounter(value, 1800, started);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true); }, { threshold: 0.5 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl lg:text-5xl font-bold mb-1" style={{ color: "#1B3A52" }}>
        {count.toLocaleString()}<span style={{ color: "#E8836E" }}>{suffix}</span>
      </div>
      <div className="text-sm font-medium" style={{ color: "#8A9BA8" }}>{label}</div>
    </div>
  );
}

// ─── Floating Revenue Card (hero overlay) ────────────────────────────────────
function FloatingRevenueCard() {
  const [revenue, setRevenue] = useState(8247);
  const [showNotif, setShowNotif] = useState(false);
  const [notification, setNotification] = useState("Table 9 — New order!");
  useEffect(() => {
    const iv = setInterval(() => setRevenue((v) => v + Math.floor(Math.random() * 18 + 6)), 1800);
    return () => clearInterval(iv);
  }, []);
  useEffect(() => {
    const notifs = ["Table 9 — New order!", "Table 4 — Ready to serve", "Table 12 — Bill requested"];
    let i = 0;
    const iv = setInterval(() => {
      setNotification(notifs[i % notifs.length]);
      setShowNotif(true);
      setTimeout(() => setShowNotif(false), 2800);
      i++;
    }, 4500);
    return () => clearInterval(iv);
  }, []);
  const bars = [62, 78, 55, 88, 71, 84, 100];
  return (
    <div className="rounded-2xl p-4 shadow-2xl"
      style={{ background: "rgba(10,25,41,0.93)", backdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,0.1)", minWidth: "230px" }}>
      <div className="flex items-center justify-between mb-2.5">
        <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "9px", fontWeight: 700, letterSpacing: "0.1em" }}>TODAY'S REVENUE</span>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#6fcf97" }} />
          <span style={{ color: "#6fcf97", fontSize: "9px", fontWeight: 700 }}>LIVE</span>
        </div>
      </div>
      <div className="flex items-end gap-2 mb-1">
        <span className="font-bold text-white" style={{ fontSize: "24px", lineHeight: 1 }}>${revenue.toLocaleString()}</span>
        <span className="mb-0.5 font-semibold" style={{ color: "#6fcf97", fontSize: "11px" }}>↑ 14.2%</span>
      </div>
      <p style={{ color: "rgba(255,255,255,0.28)", fontSize: "9px", marginBottom: "10px" }}>vs yesterday</p>
      <div className="flex items-end gap-1 mb-3" style={{ height: "32px" }}>
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-sm transition-all duration-700"
            style={{ height: `${h}%`, background: i === bars.length - 1 ? "#E8836E" : "rgba(232,131,110,0.28)" }} />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {[["243", "Orders"], ["$33.98", "Avg Check"], ["18/22", "Tables"]].map(([val, lbl]) => (
          <div key={lbl} className="text-center py-1.5 rounded-xl" style={{ background: "rgba(255,255,255,0.06)" }}>
            <div className="font-bold text-white" style={{ fontSize: "10px" }}>{val}</div>
            <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "8px" }}>{lbl}</div>
          </div>
        ))}
      </div>
      {showNotif && (
        <div className="animate-notif flex items-center gap-2 mt-2.5 rounded-xl px-2.5 py-2"
          style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.09)" }}>
          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 animate-pulse" style={{ background: "#E8836E" }} />
          <span style={{ color: "#fff", fontSize: "9px", fontWeight: 500 }}>{notification}</span>
        </div>
      )}
    </div>
  );
}

// ─── Hotspot dot (interactive label on POS image) ─────────────────────────────
function HotspotDot({ label, desc, dir }: { label: string; desc: string; dir: "left" | "right" | "down" }) {
  const [active, setActive] = useState(false);
  const calloutPos = dir === "right"
    ? { left: "22px", top: "-16px" }
    : dir === "left"
    ? { right: "22px", top: "-16px" }
    : { left: "-90px", top: "22px" };
  return (
    <div className="relative" style={{ transform: "translate(-50%, -50%)" }}>
      <button
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onClick={() => setActive((v) => !v)}
        className="relative w-7 h-7 flex items-center justify-center focus:outline-none">
        <span className="absolute inset-0 rounded-full hotspot-ping" style={{ background: "#E8836E" }} />
        <span className="relative w-4 h-4 rounded-full border-2 border-white shadow-lg flex-shrink-0"
          style={{ background: "#E8836E" }} />
      </button>
      {active && (
        <div className="absolute z-50 animate-notif rounded-xl px-3 py-2.5 shadow-2xl"
          style={{
            background: "rgba(10,25,41,0.96)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.12)",
            whiteSpace: "nowrap",
            ...calloutPos,
          }}>
          <div className="font-semibold text-white" style={{ fontSize: "12px" }}>{label}</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "10px", marginTop: "2px" }}>{desc}</div>
        </div>
      )}
    </div>
  );
}

// ─── Decorative SVG ring ──────────────────────────────────────────────────────
function DecorRing({ size, opacity = 0.12 }: { size: number; opacity?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ opacity }}>
      <circle cx="50" cy="50" r="48" stroke="#E8836E" strokeWidth="0.6" fill="none" strokeDasharray="6 3" />
      <circle cx="50" cy="50" r="38" stroke="rgba(255,255,255,0.6)" strokeWidth="0.4" fill="none" />
      <circle cx="50" cy="50" r="28" stroke="#E8836E" strokeWidth="0.6" fill="none" strokeDasharray="3 6" />
      <circle cx="50" cy="50" r="4" fill="#E8836E" fillOpacity="0.5" />
    </svg>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
// ─── Announcement bar ─────────────────────────────────────────────────────────
function AnnouncementBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-9 flex items-center justify-center gap-2 px-4 text-center"
      style={{ background: "#15354B", color: "rgba(255,255,255,0.9)", fontSize: "12px" }}>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" className="flex-shrink-0">
        <path d="M3 8.2v3.6h2.2l6.1 3V5.2l-6.1 3H3Z" fill="#F0A08E" stroke="#F0A08E" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M14.2 7.3c1.1 1.4 1.1 4 0 5.4M16.2 5.5c1.8 2.3 1.8 6.7 0 9" stroke="#8FE3B3" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <span className="font-bold" style={{ color: "#8FE3B3" }}>New:</span>
      <span className="font-medium">Free restaurant website + direct ordering with VIC Menu.</span>
      <a href="#features" className="hidden sm:inline font-semibold transition-opacity hover:opacity-70" style={{ color: "#F0A08E" }}>
        See what’s included →
      </a>
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const linkColor = "#4F6878";
  const linkHoverColor = "#1B3A52";

  return (
    <header className="fixed left-0 right-0 z-50 px-4 transition-all duration-300" style={{ top: "36px", paddingTop: scrolled ? "8px" : "14px" }}>
      <div className="site-nav-shell max-w-6xl mx-auto rounded-[24px] px-5 sm:px-6 flex items-center justify-between transition-all duration-300" style={{ height: "66px", background: "rgba(255,255,255,0.94)", backdropFilter: "blur(18px)", border: "1px solid rgba(27,58,82,0.08)", boxShadow: scrolled ? "0 14px 38px rgba(27,58,82,0.14)" : "0 10px 28px rgba(27,58,82,0.09)" }}>
        <img src={logoImg} alt="VIC menu" className="h-8 w-auto" />
        <nav className="hidden md:flex items-center gap-7">
          {[["Product", "#product"], ["Features", "#features"], ["Pricing", "#pricing"], ["Customers", "#customers"]].map(([item, href]) => (
            <a key={item} href={href} className="text-sm font-medium transition-colors" style={{ color: linkColor }} onMouseEnter={(e) => (e.currentTarget.style.color = linkHoverColor)} onMouseLeave={(e) => (e.currentTarget.style.color = linkColor)}>{item}</a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <a href="#" className="text-sm font-medium px-4 py-2 transition-colors" style={{ color: linkColor }}>Sign in</a>
          <a href="#demo" className="text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:-translate-y-0.5 active:translate-y-0" style={{ background: "#E8836E", color: "#fff", boxShadow: "0 6px 18px rgba(232,131,110,0.28)" }}>Get a Demo</a>
        </div>
        <button className="md:hidden p-2" style={{ color: "#1B3A52" }} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          <div className="w-5 flex flex-col gap-1.5">
            <span className={`block h-0.5 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} style={{ background: "#1B3A52" }} />
            <span className={`block h-0.5 transition-all ${menuOpen ? "opacity-0" : ""}`} style={{ background: "#1B3A52" }} />
            <span className={`block h-0.5 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} style={{ background: "#1B3A52" }} />
          </div>
        </button>
        {menuOpen && (
          <div className="absolute left-4 right-4 top-[82px] md:hidden rounded-2xl px-5 pb-5 pt-2" style={{ background: "#fff", border: "1px solid rgba(27,58,82,0.09)", boxShadow: "0 18px 42px rgba(27,58,82,0.16)" }}>
            {[["Product", "#product"], ["Features", "#features"], ["Pricing", "#pricing"], ["Customers", "#customers"]].map(([item, href]) => (
              <a key={item} href={href} className="block py-3 text-sm font-medium border-b" style={{ color: "#4F6878", borderColor: "rgba(27,58,82,0.08)" }} onClick={() => setMenuOpen(false)}>{item}</a>
            ))}
            <a href="#demo" className="mt-4 block text-center py-3 rounded-full text-sm font-semibold" style={{ background: "#E8836E", color: "#fff" }}>Get a Demo</a>
          </div>
        )}
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [typedWord, setTypedWord] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setTypedWord(heroWords[0]);
      return;
    }

    const word = heroWords[wordIndex];
    const complete = typedWord === word;
    const empty = typedWord.length === 0;
    const delay = complete && !deleting ? 1450 : empty && deleting ? 260 : deleting ? 42 : 78;

    const timer = window.setTimeout(() => {
      if (complete && !deleting) {
        setDeleting(true);
        return;
      }
      if (empty && deleting) {
        setDeleting(false);
        setWordIndex((current) => (current + 1) % heroWords.length);
        return;
      }
      setTypedWord(deleting ? word.slice(0, typedWord.length - 1) : word.slice(0, typedWord.length + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, typedWord, wordIndex]);

  return (
    <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-24" style={{ background: "#FBF6F0" }}>
      <div className="absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full pointer-events-none" style={{ background: "#F7D9D0", opacity: 0.72 }} />
      <div className="absolute -bottom-56 -left-36 w-[470px] h-[470px] rounded-full pointer-events-none" style={{ border: "84px solid rgba(232,131,110,0.1)" }} />
      <div className="absolute inset-0 pointer-events-none opacity-[0.035]" style={{ backgroundImage: "radial-gradient(#1B3A52 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-[0.88fr_1.12fr] items-center gap-10 lg:gap-4 min-h-[630px]">
          <div className="relative z-20 max-w-xl py-10">
            <p className="animate-fade-up mb-5" style={{ fontFamily: "Caveat, cursive", fontSize: "25px", color: "#C85D47", transform: "rotate(-1deg)", width: "max-content" }}>
              calm tools for busy restaurants
            </p>

            <h1 className="animate-fade-up delay-100 font-bold leading-[0.96] mb-7" style={{ color: "#1B3A52", letterSpacing: "-0.05em", fontSize: "clamp(48px, 6.2vw, 82px)" }}>
              Run your restaurant
              <span className="hero-type-line block mt-2" style={{ color: "#D96852", fontFamily: "Lora, serif", fontStyle: "italic", fontWeight: 500 }}>
                {typedWord}<span className="type-caret" aria-hidden="true">|</span>
              </span>
            </h1>

            <p className="animate-fade-up delay-200 text-base sm:text-lg leading-relaxed mb-8 max-w-lg" style={{ color: "#5A7484" }}>
              VIC Menu brings POS, direct ordering, team tools, and guest feedback into one clear flow — built for the pace of a real restaurant.
            </p>

            <div className="animate-fade-up delay-300 flex flex-wrap gap-3 mb-7">
              <a href="#demo" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white text-sm transition-transform hover:-translate-y-0.5 active:translate-y-0" style={{ background: "#E8836E", boxShadow: "0 12px 28px rgba(232,131,110,0.25)" }}>
                Book a free demo
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
              <a href="#product" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm transition-colors hover:bg-white" style={{ color: "#1B3A52", border: "1px solid rgba(27,58,82,0.18)", background: "rgba(255,255,255,0.42)" }}>
                See it in action ↓
              </a>
            </div>

            <div className="animate-fade-up delay-400 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium" style={{ color: "#718998" }}>
              <span>✓ Free onboarding</span><span>✓ Local Calgary support</span>
            </div>
            <p className="animate-fade-up delay-500 mt-7" style={{ fontFamily: "Caveat, cursive", fontSize: "24px", color: "#C85D47", transform: "rotate(-2deg)", width: "max-content" }}>
              made for the rush, not the office →
            </p>
          </div>

          <div className="relative min-h-[410px] sm:min-h-[500px] lg:min-h-[590px] flex items-center justify-center lg:justify-end">
            <div className="absolute w-[82%] aspect-square rounded-[42%_58%_62%_38%/52%_44%_56%_48%]" style={{ background: "#F3CFC5", right: "-1%", top: "8%", transform: "rotate(-5deg)" }} />
            <div className="absolute w-[64%] h-[68%] rounded-[38px]" style={{ background: "rgba(255,255,255,0.55)", border: "1px solid rgba(255,255,255,0.78)", right: "8%", top: "17%", transform: "rotate(4deg)" }} />
            <div className="absolute right-[2%] top-[8%] hidden sm:flex items-center gap-2 rounded-full px-3 py-2 z-20" style={{ background: "#fff", boxShadow: "0 12px 30px rgba(27,58,82,0.12)" }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#49B887" }} />
              <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#1B3A52" }}>Live service</span>
            </div>
            <img src={posImg} alt="VIC Menu restaurant POS terminal" className="relative z-10 w-[116%] lg:w-[132%] max-w-none lg:-mr-[18%]" style={{ filter: "drop-shadow(0 38px 36px rgba(27,58,82,0.23))" }} />
            <div className="hero-message-card hero-message-order" aria-hidden="true">
              <span className="hero-message-icon">✓</span>
              <span><strong>New order received</strong><small>Table 7 · $48 · sent to kitchen</small></span>
            </div>
            <div className="hero-message-card hero-message-team" aria-hidden="true">
              <img className="hero-message-avatar" src="https://randomuser.me/api/portraits/women/44.jpg" alt="Maya Chen" />
              <span><strong>Maya is clocked in</strong><small>Front of house · 6:00 PM</small></span>
            </div>
            <div className="absolute bottom-[0%] left-[0%] z-20 hidden sm:block animate-fade-up delay-500"><FloatingRevenueCard /></div>
          </div>
        </div>

        <div className="relative z-20 grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-2xl" style={{ background: "rgba(255,255,255,0.8)", border: "1px solid rgba(27,58,82,0.08)", boxShadow: "0 16px 44px rgba(27,58,82,0.07)" }}>
          {["Restaurant POS", "Direct ordering", "Team tools", "Guest feedback"].map((item, index) => (
            <div key={item} className="px-5 py-4 flex items-center gap-3 border-r last:border-r-0" style={{ borderColor: "rgba(27,58,82,0.08)" }}>
              <span className="text-[10px] font-bold" style={{ color: "#E8836E" }}>0{index + 1}</span>
              <span className="text-xs font-semibold" style={{ color: "#496779" }}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Marquee logo strip ───────────────────────────────────────────────────────
function LogoStrip() {
  const brands = ["The Ivy Group", "Soho House", "Nobu Restaurants", "Fig & Olive", "Catch NYC", "Bavel LA", "Tartine Bakery", "Momofuku", "Cactus Club", "Joey Restaurants"];
  const doubled = [...brands, ...brands];
  return (
    <section className="py-14 overflow-hidden" style={{ background: "#F9F7F4" }}>
      <p className="reveal text-center text-xs font-semibold uppercase tracking-widest mb-8" style={{ color: "#8A9BA8" }}>
        Powering restaurants guests love
      </p>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #F9F7F4, transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #F9F7F4, transparent)" }} />
        <div className="marquee-track">
          {doubled.map((brand, i) => (
            <span key={`${brand}-${i}`} className="text-sm font-semibold mx-10 cursor-default whitespace-nowrap transition-colors hover:text-navy"
              style={{ color: "#ccc5be" }}>{brand}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Stats bar ────────────────────────────────────────────────────────────────
function StatsBar() {
  return (
    <section className="py-20" style={{ background: "#fff" }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
          <StatCounter value={2400} suffix="+" label="Restaurants live" />
          <StatCounter value={48} suffix="" label="Countries served" />
          <StatCounter value={12} suffix="M+" label="Orders per month" />
          <StatCounter value={99} suffix=".9%" label="Uptime SLA" />
        </div>
      </div>
    </section>
  );
}

// ─── Bento Grid (rich animated stat cards) ────────────────────────────────────
function BentoGrid() {
  const [orders, setOrders] = useState(243);
  const [rev, setRev] = useState(8247);
  useEffect(() => {
    const iv = setInterval(() => {
      setOrders((c) => c + Math.floor(Math.random() * 2));
      setRev((v) => v + Math.floor(Math.random() * 22 + 8));
    }, 2200);
    return () => clearInterval(iv);
  }, []);

  const W = 260, H = 72;
  const sparkData = [34, 52, 41, 68, 54, 76, 63, 88, 73, 97];
  const pts = sparkData.map((v, i) => `${(i / (sparkData.length - 1)) * W},${H - (v / 100) * H}`);
  const line = `M ${pts.join(" L ")}`;
  const area = `M 0,${H} L ${pts.join(" L ")} L ${W},${H} Z`;

  const uptimeBars = Array.from({ length: 30 }, (_, i) => i === 11 ? "warn" : "ok");

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "#F9F7F4" }}>
      {/* Decorative blob */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(232,131,110,0.07), transparent 70%)", filter: "blur(50px)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <h2 className="reveal text-4xl lg:text-5xl font-bold" style={{ color: "#1B3A52", letterSpacing: "-0.025em" }}>
            Numbers that{" "}
            <span className="handline" style={{ fontFamily: "Lora, serif", fontStyle: "italic" }}>speak for themselves.</span>
          </h2>
        </div>

        {/* Bento grid — 3-col, revenue card spans 2 rows */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Revenue — spans 2 rows */}
          <div className="reveal card-hover rounded-3xl p-8 md:row-span-2 flex flex-col justify-between relative overflow-hidden"
            style={{ background: "#1B3A52", minHeight: "360px" }}>
            <div className="absolute top-0 right-0 w-40 h-40 opacity-[0.04]"
              style={{ backgroundImage: "radial-gradient(circle, #fff 1.5px, transparent 1.5px)", backgroundSize: "12px 12px" }} />
            <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full opacity-10"
              style={{ background: "radial-gradient(circle, #E8836E, transparent 70%)" }} />
            <div className="relative">
              <div className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "rgba(255,255,255,0.35)" }}>Daily Revenue</div>
              <div className="text-5xl font-bold text-white mb-2">${rev.toLocaleString()}</div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold" style={{ color: "#6fcf97" }}>↑ 14.2%</span>
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>vs yesterday</span>
              </div>
            </div>
            <div className="relative mt-6">
              <svg viewBox={`0 0 ${W} ${H + 4}`} className="w-full mb-4" style={{ height: "70px" }}>
                <defs>
                  <linearGradient id="bGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E8836E" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#E8836E" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={area} fill="url(#bGrad)" />
                <path d={line} stroke="#E8836E" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx={W} cy={H - (97 / 100) * H} r="4.5" fill="#E8836E" />
              </svg>
              <div className="grid grid-cols-3 gap-2">
                {[["243", "Orders"], ["$33.98", "Avg Check"], ["18/22", "Tables"]].map(([v, l]) => (
                  <div key={l} className="rounded-2xl px-3 py-2.5 text-center" style={{ background: "rgba(255,255,255,0.07)" }}>
                    <div className="font-bold text-white text-sm">{v}</div>
                    <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "9px" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order speed */}
          <div className="reveal delay-100 card-hover rounded-3xl p-8 relative overflow-hidden"
            style={{ background: "#E8836E" }}>
            <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full opacity-20" style={{ background: "#fff" }} />
            <div className="absolute -left-4 bottom-0 w-20 h-20 rounded-full opacity-10" style={{ background: "#fff" }} />
            <div className="relative">
              <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "rgba(255,255,255,0.65)" }}>Avg Order Time</div>
              <div className="text-5xl font-bold text-white mb-1">30<span className="text-2xl ml-1">sec</span></div>
              <div className="text-sm mb-5" style={{ color: "rgba(255,255,255,0.72)" }}>to take a full table order</div>
              <div className="flex gap-1.5">
                {[85, 100, 72, 91, 78].map((w, i) => (
                  <div key={i} className="h-2 rounded-full flex-1" style={{ background: "rgba(255,255,255,0.25)" }}>
                    <div className="h-full rounded-full" style={{ width: `${w}%`, background: "#fff" }} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live orders */}
          <div className="reveal delay-200 card-hover rounded-3xl p-8 relative overflow-hidden"
            style={{ background: "#fff", border: "1px solid rgba(27,58,82,0.08)" }}>
            <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full opacity-[0.04]"
              style={{ background: "#E8836E" }} />
            <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#8A9BA8" }}>Orders Today</div>
            <div className="flex items-end gap-3 mb-2">
              <div className="text-5xl font-bold" style={{ color: "#1B3A52" }}>{orders}</div>
              <div className="mb-1.5 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full animate-pulse inline-block" style={{ background: "#E8836E" }} />
                <span className="text-xs font-semibold" style={{ color: "#E8836E" }}>live</span>
              </div>
            </div>
            <div className="text-sm" style={{ color: "#8A9BA8" }}>and counting this shift</div>
          </div>

          {/* Uptime */}
          <div className="reveal delay-100 card-hover rounded-3xl p-8"
            style={{ background: "#fff", border: "1px solid rgba(27,58,82,0.08)" }}>
            <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#8A9BA8" }}>Uptime SLA</div>
            <div className="text-5xl font-bold mb-4" style={{ color: "#1B3A52" }}>99.9<span className="text-2xl" style={{ color: "#E8836E" }}>%</span></div>
            <div className="flex gap-0.5 mb-2">
              {uptimeBars.map((s, i) => (
                <div key={i} className="flex-1 rounded-sm" style={{ height: "20px", background: s === "warn" ? "rgba(254,188,46,0.85)" : "#6fcf97" }} />
              ))}
            </div>
            <div className="text-xs" style={{ color: "#8A9BA8" }}>Last 30 days · 1 scheduled maintenance</div>
          </div>

          {/* Guest rating */}
          <div className="reveal delay-200 card-hover rounded-3xl p-8"
            style={{ background: "#fff", border: "1px solid rgba(27,58,82,0.08)" }}>
            <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#8A9BA8" }}>Guest Rating</div>
            <div className="flex items-baseline gap-2 mb-3">
              <div className="text-5xl font-bold" style={{ color: "#1B3A52" }}>4.9</div>
              <div style={{ color: "#8A9BA8", fontSize: "18px" }}>/ 5</div>
            </div>
            <div className="flex gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="22" height="22" viewBox="0 0 14 14" fill="#E8836E">
                  <path d="M7 1l1.8 3.6L13 5.3l-3 2.9.7 4.1L7 10.3l-3.7 2 .7-4.1-3-2.9 4.2-.7L7 1z" />
                </svg>
              ))}
            </div>
            <div style={{ color: "#8A9BA8", fontSize: "12px" }}>1,200+ verified reviews</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Interactive Product Tour ─────────────────────────────────────────────────
function OrderFlowMockup() {
  const menuItems = [
    { name: "Grilled Salmon", price: 32 },
    { name: "Ribeye Steak", price: 48 },
    { name: "Caesar Salad", price: 16 },
    { name: "Burrata", price: 19 },
    { name: "Tiramisu", price: 12 },
    { name: "Cheesecake", price: 11 },
  ];
  const [selected, setSelected] = useState<string[]>([]);
  const [fired, setFired] = useState(false);

  const toggle = (name: string) =>
    setSelected((prev) => prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]);

  const fire = () => {
    setFired(true);
    setTimeout(() => { setFired(false); setSelected([]); }, 1800);
  };

  const total = selected.reduce((sum, n) => sum + (menuItems.find((m) => m.name === n)?.price ?? 0), 0);

  return (
    <div className="tour-mockup-shell tour-pos-mockup overflow-hidden" style={{ background: "#102C3F" }}>
      <div className="flex items-center justify-between px-5 py-4" style={{ background: "#244D64" }}>
        <div>
          <span className="block text-white text-base font-semibold">Table 7 · Alex</span>
          <span className="block mt-0.5 text-[11px]" style={{ color: "rgba(255,255,255,0.48)" }}>Dinner service · 2 guests</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#6fcf97" }} />
          <span style={{ color: "#6fcf97", fontSize: "12px", fontWeight: 600 }}>Open table</span>
        </div>
      </div>
      <div className="flex tour-order-body">
        <div className="flex-1 p-4 sm:p-5 content-start">
          <div className="tour-table-overview mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="tour-section-label">FLOOR · DINNER SERVICE</span>
              <span className="tour-section-meta">8 tables · 23 guests</span>
            </div>
            <div className="tour-table-grid">
              {["Open", "Seated", "Ready", "Open", "Seated", "Open", "Ready", "Seated"].map((status, index) => (
                <div key={index} className={`tour-table-tile ${status.toLowerCase()}`}>
                  <strong>{index + 1}</strong>
                  <small>{status}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {["All menu", "Mains", "Dessert"].map((category, index) => (
              <span key={category} className="rounded-full px-3 py-1.5 font-semibold" style={{ background: index === 0 ? "#E8836E" : "rgba(255,255,255,0.06)", color: index === 0 ? "#fff" : "rgba(255,255,255,0.58)", fontSize: "11px" }}>{category}</span>
            ))}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {menuItems.map((item) => {
              const on = selected.includes(item.name);
              return (
                <button key={item.name} onClick={() => toggle(item.name)} className="tour-menu-item rounded-xl p-3.5 text-left"
                  style={{ background: on ? "rgba(232,131,110,0.2)" : "rgba(255,255,255,0.075)", border: `1px solid ${on ? "#E8836E" : "rgba(255,255,255,0.12)"}`, transform: on ? "scale(0.97)" : "scale(1)" }}>
                  <div style={{ color: on ? "#F0A08E" : "#fff", fontSize: "13px", fontWeight: 600, lineHeight: 1.25 }}>{item.name}</div>
                  <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "12px", marginTop: "6px" }}>${item.price}</div>
                  {on && <span className="tour-item-check">✓</span>}
                </button>
              );
            })}
          </div>
        </div>
        <div className="tour-order-summary flex flex-col p-4" style={{ background: "rgba(255,255,255,0.035)", borderLeft: "1px solid rgba(255,255,255,0.12)" }}>
          <div className="flex items-center justify-between mb-4 gap-2">
            <span style={{ color: "rgba(255,255,255,0.42)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em" }}>ORDER</span>
            <span className="rounded-full px-2 py-1" style={{ color: "#F0A08E", background: "rgba(232,131,110,0.12)", fontSize: "10px", fontWeight: 700 }}>{selected.length} items</span>
          </div>
          <div className="flex-1 space-y-2.5">
            {selected.length === 0 && <p className="leading-relaxed" style={{ color: "rgba(255,255,255,0.28)", fontSize: "12px" }}>Tap a menu item to start this order.</p>}
            {selected.map((name) => {
              const price = menuItems.find((m) => m.name === name)?.price ?? 0;
              return (
                <div key={name} className="flex items-center justify-between gap-2 animate-fade-in">
                  <span className="truncate" style={{ color: "#fff", fontSize: "12px" }}>{name}</span>
                  <span className="flex-shrink-0" style={{ color: "#F0A08E", fontSize: "12px", fontWeight: 600 }}>${price}</span>
                </div>
              );
            })}
          </div>
          {selected.length > 0 && (
            <div className="mt-3 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex justify-between mb-3">
                <span style={{ color: "rgba(255,255,255,0.48)", fontSize: "12px" }}>Total</span>
                <span style={{ color: "#fff", fontSize: "16px", fontWeight: 700 }}>${total}</span>
              </div>
              <button onClick={fire} className="w-full py-2.5 rounded-xl text-white font-bold transition-all active:scale-95" style={{ background: fired ? "#6fcf97" : "#E8836E", fontSize: "12px", letterSpacing: "0.04em", boxShadow: fired ? "0 0 0 6px rgba(111,207,151,0.12)" : "none" }}>
                {fired ? "FIRED! ✓" : "FIRE →"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function GuestInsightsMockup() {
  const guests = [
    { name: "Alex Morgan", initials: "AM", visits: 18, average: "$46", favourite: "Grilled Salmon", note: "No shellfish", rating: "5.0" },
    { name: "Maya Chen", initials: "MC", visits: 9, average: "$32", favourite: "Caesar Salad", note: "Prefers window seat", rating: "4.8" },
    { name: "Jordan Lee", initials: "JL", visits: 26, average: "$58", favourite: "Ribeye Steak", note: "Birthday in July", rating: "4.9" },
  ];
  const [activeGuest, setActiveGuest] = useState(0);
  const guest = guests[activeGuest];

  return (
    <div className="tour-mockup-shell tour-guests-mockup overflow-hidden" style={{ background: "#102C3F" }}>
      <div className="flex items-center justify-between px-5 py-4" style={{ background: "#244D64" }}>
        <div>
          <span className="block text-white text-base font-semibold">Guest Insights</span>
          <span className="block mt-0.5 text-[11px]" style={{ color: "rgba(255,255,255,0.48)" }}>Returning guests · live profiles</span>
        </div>
        <span className="rounded-full px-3 py-1.5" style={{ background: "rgba(111,207,151,0.12)", color: "#6fcf97", fontSize: "11px", fontWeight: 700 }}>● Synced</span>
      </div>
      <div className="grid sm:grid-cols-[0.72fr_1.28fr] tour-guest-body">
        <div className="p-3 sm:p-4 space-y-2" style={{ borderRight: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="px-1 mb-3" style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em" }}>RECENT GUESTS</div>
          {guests.map((item, index) => (
            <button key={item.name} onClick={() => setActiveGuest(index)} className="guest-list-button" style={{ background: activeGuest === index ? "rgba(232,131,110,0.16)" : "transparent", borderColor: activeGuest === index ? "rgba(232,131,110,0.48)" : "transparent" }}>
              <span className="guest-avatar">{item.initials}</span>
              <span><strong>{item.name}</strong><small>{item.visits} visits</small></span>
            </button>
          ))}
        </div>
        <div key={guest.name} className="p-5 sm:p-6 animate-fade-up">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <span className="block text-xl font-bold text-white">{guest.name}</span>
              <span className="block mt-1" style={{ color: "rgba(255,255,255,0.45)", fontSize: "12px" }}>Returning guest · last visit 4 days ago</span>
            </div>
            <span className="rounded-lg px-2.5 py-1.5" style={{ background: "rgba(232,131,110,0.13)", color: "#F0A08E", fontSize: "12px", fontWeight: 700 }}>★ {guest.rating}</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 mb-5">
            {[{ value: guest.visits, label: "Visits" }, { value: guest.average, label: "Avg. check" }, { value: "VIP", label: "Segment" }].map((stat) => (
              <div key={stat.label} className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.045)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <strong className="block text-white text-base">{stat.value}</strong>
                <small style={{ color: "rgba(255,255,255,0.4)", fontSize: "10px" }}>{stat.label}</small>
              </div>
            ))}
          </div>
          <div className="rounded-xl p-4 mb-3" style={{ background: "rgba(255,255,255,0.045)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <span className="block mb-1" style={{ color: "rgba(255,255,255,0.38)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em" }}>FAVOURITE ORDER</span>
            <strong className="text-white text-sm">{guest.favourite}</strong>
          </div>
          <div className="flex items-center gap-2 rounded-xl px-4 py-3" style={{ background: "rgba(111,207,151,0.09)", color: "#8BE2AF", fontSize: "12px" }}>
            <span>✓</span><span>{guest.note}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsMockup() {
  const [hoveredHour, setHoveredHour] = useState<number | null>(null);
  const hourlySales = [
    { time: "11am", value: 620 },
    { time: "12pm", value: 980 },
    { time: "1pm", value: 760 },
    { time: "2pm", value: 1120 },
    { time: "3pm", value: 890 },
    { time: "4pm", value: 1260 },
    { time: "5pm", value: 1480 },
  ];
  const maxSales = Math.max(...hourlySales.map((item) => item.value));
  const activeHour = hoveredHour ?? hourlySales.length - 1;
  const dishes = [
    { name: "Grilled Salmon", orders: 42, sales: "$1,344" },
    { name: "Ribeye Steak", orders: 27, sales: "$1,296" },
    { name: "Caesar Salad", orders: 31, sales: "$496" },
  ];

  return (
    <div className="tour-mockup-shell analytics-clean-shell overflow-hidden" style={{ background: "#fff", border: "1px solid rgba(27,58,82,0.1)" }}>
      <div className="flex items-center justify-between px-5 py-3.5" style={{ background: "#FBFCFA", borderBottom: "1px solid rgba(27,58,82,0.07)" }}>
        <div><span className="block text-base font-semibold" style={{ color: "#1B3A52" }}>Today’s performance</span><span className="block mt-0.5 text-[11px]" style={{ color: "#83949E" }}>Calgary · live sales</span></div>
        <span className="flex items-center gap-1.5 rounded-full px-3 py-1.5" style={{ color: "#2C7A58", background: "#EAF5EF", fontSize: "11px", fontWeight: 700 }}><span className="w-1.5 h-1.5 rounded-full" style={{ background: "#49B887" }} />Live</span>
      </div>
      <div className="p-4 sm:p-5" style={{ minHeight: "352px" }}>
        <div className="grid grid-cols-3 gap-2.5 mb-3">
          {[
            { label: "Revenue", value: "$12,840", detail: "+14.2%", accent: true },
            { label: "Orders", value: "243", detail: "+18 today" },
            { label: "Avg. check", value: "$52.84", detail: "+$4.10" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl px-3 py-2.5" style={{ background: stat.accent ? "#FCEDE8" : "#F5F8F7", border: `1px solid ${stat.accent ? "rgba(232,131,110,0.2)" : "rgba(27,58,82,0.06)"}` }}>
              <small className="block" style={{ color: "#7C909C", fontSize: "9px", fontWeight: 700 }}>{stat.label}</small>
              <strong className="block mt-1" style={{ color: "#1B3A52", fontSize: "clamp(15px,2vw,21px)", lineHeight: 1.05 }}>{stat.value}</strong>
              <span className="block mt-1" style={{ color: stat.accent ? "#C85D47" : "#2C7A58", fontSize: "8px", fontWeight: 700 }}>{stat.detail}</span>
            </div>
          ))}
        </div>
        <div className="rounded-xl px-3 pt-3 pb-2 mb-3" style={{ background: "#F7FAF8", border: "1px solid rgba(27,58,82,0.07)" }}>
          <div className="flex items-center justify-between mb-2">
            <div><strong style={{ color: "#1B3A52", fontSize: "11px" }}>Sales by hour</strong><small className="block mt-0.5" style={{ color: "#8A9BA8", fontSize: "8px" }}>Tap a bar for detail</small></div>
            <div className="text-right"><strong className="block" style={{ color: "#1B3A52", fontSize: "12px" }}>${hourlySales[activeHour].value.toLocaleString()}</strong><small style={{ color: "#8A9BA8", fontSize: "8px" }}>{hourlySales[activeHour].time}</small></div>
          </div>
          <div className="analytics-bars flex items-end gap-2" style={{ height: "84px" }}>
            {hourlySales.map((item, index) => {
              const active = activeHour === index;
              return (
                <button key={item.time} type="button" className="analytics-bar-column flex-1 h-full flex flex-col justify-end items-center gap-1" onMouseEnter={() => setHoveredHour(index)} onMouseLeave={() => setHoveredHour(null)} onFocus={() => setHoveredHour(index)} onBlur={() => setHoveredHour(null)} aria-label={`${item.time}: $${item.value.toLocaleString()} in sales`}>
                  <span className="analytics-bar-fill w-full rounded-t-md" style={{ height: `${Math.max(22, (item.value / maxSales) * 100)}%`, background: active ? "#E8836E" : "#C9DBD2" }} />
                  <small style={{ color: active ? "#1B3A52" : "#8A9BA8", fontSize: "7px", fontWeight: active ? 700 : 500 }}>{item.time}</small>
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex items-center justify-between mb-2">
          <strong style={{ color: "#1B3A52", fontSize: "11px" }}>Top dishes</strong>
          <small style={{ color: "#8A9BA8", fontSize: "8px" }}>Orders · net sales</small>
        </div>
        <div className="space-y-1.5">
          {dishes.map((dish, index) => (
            <div key={dish.name} className="grid grid-cols-[24px_1fr_auto_auto] items-center gap-2 rounded-lg px-2.5 py-1.5" style={{ background: index === 0 ? "#FCEDE8" : "#F7F8F6" }}>
              <span className="w-5 h-5 rounded-md grid place-items-center" style={{ color: index === 0 ? "#C85D47" : "#647B88", background: "#fff", fontSize: "8px", fontWeight: 800 }}>0{index + 1}</span>
              <strong className="truncate" style={{ color: "#1B3A52", fontSize: "9px" }}>{dish.name}</strong>
              <span style={{ color: "#718998", fontSize: "8px" }}>{dish.orders} orders</span>
              <strong style={{ color: "#1B3A52", fontSize: "9px" }}>{dish.sales}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

type TourTab = "orders" | "kitchen" | "analytics";

const tourTabs: { id: TourTab; num: string; label: string; tag: string; hint: string; desc: string }[] = [
  { id: "orders", num: "01", label: "Run service", tag: "Restaurant POS", hint: "← Tap menu items to build an order, then fire it to the kitchen", desc: "Keep counter, table, takeout, and kitchen workflows connected in one clear system your team can learn quickly." },
  { id: "kitchen", num: "02", label: "Know your guests", tag: "Guest Insights", hint: "← Tap a guest to open their live profile", desc: "Give every visit more context. See returning guests, favourite orders, preferences, and feedback without searching through separate tools." },
  { id: "analytics", num: "03", label: "Grow direct", tag: "Analytics", hint: "← Hover the chart & bars to explore your data", desc: "Every metric in one place. Know your top movers the moment service starts and grow revenue without third-party fees." },
];

const tourAccentColors: Record<TourTab, string> = {
  orders: "#1B3A52",
  kitchen: "#C85D47",
  analytics: "#2C5F4A",
};

const tourAccentSurfaces: Record<TourTab, string> = {
  orders: "#E6EEF2",
  kitchen: "#F7DDD5",
  analytics: "#E3EEE7",
};

function ProductTour() {
  const [activeTab, setActiveTab] = useState<TourTab>("orders");
  const [visible, setVisible] = useState(true);
  const switchTab = (tab: TourTab) => {
    if (tab === activeTab) return;
    setVisible(false);
    setTimeout(() => { setActiveTab(tab); setVisible(true); }, 200);
  };
  const active = tourTabs.find((t) => t.id === activeTab)!;
  const accent = tourAccentColors[activeTab];
  const surface = tourAccentSurfaces[activeTab];
  const activity = {
    orders: { title: "Item added", detail: "Ready to fire to the kitchen" },
    kitchen: { title: "Guest recognized", detail: "18 visits · favourite saved" },
    analytics: { title: "Revenue updated", detail: "+14.2% vs yesterday" },
  }[activeTab];

  const bullets: Record<TourTab, string[]> = {
    orders: ["Visual menu and fast order entry", "Dine-in, takeout, and pickup together", "Live kitchen status at a glance"],
    kitchen: ["Live visit history and preferences", "Favourite orders at a glance", "Feedback connected to each guest"],
    analytics: ["Hourly sales trends at a glance", "Top dish and dead item reports", "Server performance breakdowns"],
  };

  return (
    <section id="product" className="py-24" style={{ background: "#F1F6F7" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-10">
          <div className="reveal text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#E8836E" }}>See it in action</div>
          <h2 className="reveal text-4xl lg:text-5xl font-bold mb-3" style={{ color: "#1B3A52", letterSpacing: "-0.025em" }}>
            Three moments.{" "}
            <span style={{ fontFamily: "Lora, serif", fontStyle: "italic", color: "#E8836E" }}>One smoother operation.</span>
          </h2>
        </div>

        <div className="tour-tabs reveal grid sm:grid-cols-3 gap-2 mb-5" role="tablist" aria-label="Three restaurant moments">
          {tourTabs.map((tab) => {
            const on = activeTab === tab.id;
            return (
              <button key={tab.id} type="button" role="tab" aria-selected={on} aria-controls="three-moments-panel" onClick={() => switchTab(tab.id)} className={`tour-tab-button ${on ? "is-active" : ""}`} style={{ "--tour-accent": on ? tourAccentColors[tab.id] : "#8A9BA8" } as CSSProperties}>
                <span className="tour-tab-number">{tab.num}</span>
                <span><strong>{tab.label}</strong><small>{tab.tag}</small></span>
                <svg width="16" height="16" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            );
          })}
        </div>

        <div id="three-moments-panel" role="tabpanel" className="tour-panel-shell reveal rounded-[28px] lg:rounded-[34px] overflow-hidden">
          <div className={`tour-panel-motion grid lg:grid-cols-[1.12fr_0.88fr] ${visible ? "is-visible" : ""}`}>
            <div className="tour-visual-surface relative flex items-end justify-center overflow-hidden min-h-[500px] lg:min-h-[540px]" style={{ background: surface, padding: "54px 36px 0" }}>
              <div className="absolute inset-0 opacity-[0.075]" style={{
                backgroundImage: `radial-gradient(circle, ${accent} 1px, transparent 1px)`,
                backgroundSize: "24px 24px",
              }} />
              <div className="relative z-10 w-full">
                {activeTab === "orders" && <OrderFlowMockup />}
                {activeTab === "kitchen" && <GuestInsightsMockup />}
                {activeTab === "analytics" && <AnalyticsMockup />}
              </div>
              <div key={activeTab} className="tour-activity-bubble">
                <span className="activity-status-dot" style={{ background: activeTab === "analytics" ? "#49B887" : "#E8836E" }} />
                <span><strong>{activity.title}</strong><small>{activity.detail}</small></span>
              </div>
              <DemoCursor key={`tour-${activeTab}`} className={`tour-auto-cursor tour-cursor-${activeTab}`} />
            </div>

            <div className="flex flex-col justify-center p-9 sm:p-11 lg:p-14" style={{ background: "#FFFEFC" }}>
              <div className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: accent, opacity: 0.78 }}>{active.tag}</div>
              <h3 className="font-bold mb-5 leading-tight" style={{ color: "#1B3A52", fontSize: "clamp(30px,3vw,40px)", letterSpacing: "-0.03em" }}>
                {activeTab === "orders" && "Every order moving in the right direction."}
                {activeTab === "kitchen" && "Recognize the guest, not just the order."}
                {activeTab === "analytics" && "Data that drives real decisions."}
              </h3>
              <p className="text-base leading-relaxed mb-8" style={{ color: "#5a7a90" }}>{active.desc}</p>
              <ul className="space-y-4 mb-9">
                {bullets[activeTab].map((b) => (
                  <li key={b} className="flex items-center gap-3 text-[15px] font-medium" style={{ color: "#1B3A52" }}>
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: `${accent}18` }}>
                      <svg width="10" height="10" viewBox="0 0 9 9" fill="none"><path d="M1.5 4.5l2 2L7.5 2" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                    {b}
                  </li>
                ))}
              </ul>
              <div style={{ fontFamily: "Caveat, cursive", color: "#B26A5B", fontSize: "23px" }}>{active.hint}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Online Ordering animation widget ────────────────────────────────────────
function OnlineOrderingWidget() {
  const [orderCount, setOrderCount] = useState(14);
  const [newOrder, setNewOrder] = useState<string | null>(null);
  const orders = ["Grilled Salmon · Table 3", "Banh Mi Set · Pickup", "Ribeye · Online"];

  useEffect(() => {
    let i = 0;
    const show = () => {
      setNewOrder(orders[i % orders.length]);
      setOrderCount((c) => c + 1);
      setTimeout(() => setNewOrder(null), 2800);
      i++;
    };
    show();
    const iv = setInterval(show, 3500);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="relative rounded-2xl overflow-hidden" style={{ minHeight: "240px", background: "rgba(27,58,82,0.03)", padding: "16px" }}>
      <img src={laptopImg} alt="Online ordering website" className="w-full object-contain transition-transform duration-500"
        style={{ maxHeight: "200px", objectPosition: "top", filter: "drop-shadow(0 12px 28px rgba(27,58,82,0.15))" }} />
      {/* Live order notification */}
      {newOrder && (
        <div className="absolute top-4 left-1/2 animate-notif rounded-xl px-3 py-2.5 shadow-xl flex items-center gap-2.5"
          style={{ background: "#1B3A52", maxWidth: "220px", transform: "translateX(-50%)" }}>
          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 animate-pulse" style={{ background: "#6fcf97" }} />
          <div>
            <div style={{ color: "#fff", fontSize: "10px", fontWeight: 600 }}>New direct order!</div>
            <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "9px" }}>{newOrder}</div>
          </div>
        </div>
      )}
      {/* Order counter */}
      <div className="absolute bottom-4 right-4 rounded-xl px-3 py-2"
        style={{ background: "#fff", boxShadow: "0 4px 16px rgba(27,58,82,0.12)", border: "1px solid rgba(27,58,82,0.06)" }}>
        <div className="font-bold" style={{ color: "#E8836E", fontSize: "18px", lineHeight: 1 }}>{orderCount}</div>
        <div style={{ color: "#8A9BA8", fontSize: "9px" }}>orders today · 0% fee</div>
      </div>
    </div>
  );
}

// ─── Restaurant Websites animation widget ─────────────────────────────────────
function WebsiteWidget() {
  const [visitors, setVisitors] = useState(38);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const iv = setInterval(() => {
      setVisitors((v) => v + Math.floor(Math.random() * 3 + 1));
      setPulse(true);
      setTimeout(() => setPulse(false), 600);
    }, 3200);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="relative rounded-2xl overflow-hidden" style={{ minHeight: "240px", background: "rgba(27,58,82,0.03)", padding: "16px" }}>
      <img src={featureCardsImg} alt="Restaurant website" className="w-full object-contain transition-transform duration-500"
        style={{ maxHeight: "200px", objectPosition: "top", filter: "drop-shadow(0 12px 28px rgba(200,93,71,0.15))" }} />
      {/* Live visitor counter */}
      <div className="absolute top-4 right-4 rounded-xl px-3 py-2 flex items-center gap-2"
        style={{ background: "#fff", boxShadow: "0 4px 16px rgba(27,58,82,0.12)", border: "1px solid rgba(27,58,82,0.06)", transition: "transform 0.3s ease", transform: pulse ? "scale(1.06)" : "scale(1)" }}>
        <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#E8836E" }} />
        <div>
          <div className="font-bold" style={{ color: "#1B3A52", fontSize: "14px", lineHeight: 1 }}>{visitors}</div>
          <div style={{ color: "#8A9BA8", fontSize: "9px" }}>live visitors</div>
        </div>
      </div>
      {/* "Live" badge */}
      <div className="absolute bottom-4 left-4 rounded-full px-3 py-1 flex items-center gap-1.5"
        style={{ background: "#C85D47", color: "#fff" }}>
        <div className="w-1.5 h-1.5 rounded-full animate-pulse bg-white" />
        <span style={{ fontSize: "10px", fontWeight: 700 }}>LIVE MENU</span>
      </div>
    </div>
  );
}

// ─── Guest Feedback animation widget ─────────────────────────────────────────
function GuestFeedbackWidget() {
  const reviewPool = [
    { name: "Sarah M.", text: "Best pho in the city, fast ordering!", stars: 5 },
    { name: "James K.", text: "Loved the QR ordering — so quick.", stars: 5 },
    { name: "Linda T.", text: "Incredible experience, will be back.", stars: 5 },
    { name: "Alex R.", text: "Staff was amazing, food came fast.", stars: 5 },
  ];
  const [visible, setVisible] = useState<typeof reviewPool[0] | null>(null);
  const [idx, setIdx] = useState(0);
  const [rating, setRating] = useState(0);
  const [targetRating] = useState(4.9);

  useEffect(() => {
    const counter = setInterval(() => {
      setRating((r) => Math.min(r + 0.1, targetRating));
    }, 80);
    return () => clearInterval(counter);
  }, []);

  useEffect(() => {
    const show = () => {
      setVisible(reviewPool[idx % reviewPool.length]);
      setTimeout(() => setVisible(null), 3200);
      setIdx((i) => i + 1);
    };
    show();
    const iv = setInterval(show, 4500);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="relative rounded-2xl overflow-hidden flex flex-col items-center justify-center"
      style={{ minHeight: "240px", background: "rgba(27,58,82,0.04)", padding: "24px 24px 0" }}>
      <img src={iphoneImg} alt="Customer feedback app on iPhone" className="w-full object-contain"
        style={{ maxHeight: "200px", filter: "drop-shadow(0 12px 32px rgba(27,58,82,0.18))" }} />
      {/* Animated review notification */}
      {visible && (
        <div className="absolute top-4 left-1/2 animate-notif rounded-2xl px-4 py-3 shadow-xl flex items-start gap-3"
          style={{ background: "#fff", border: "1px solid rgba(27,58,82,0.08)", maxWidth: "220px", transform: "translateX(-50%)" }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xs text-white"
            style={{ background: "#1B3A52" }}>{visible.name[0]}</div>
          <div>
            <div className="flex gap-0.5 mb-0.5">
              {[...Array(visible.stars)].map((_, i) => (
                <svg key={i} width="10" height="10" viewBox="0 0 14 14" fill="#F5A623">
                  <path d="M7 1l1.8 3.6L13 5.3l-3 2.9.7 4.1L7 10.3l-3.7 2 .7-4.1-3-2.9 4.2-.7L7 1z" />
                </svg>
              ))}
            </div>
            <div className="font-semibold" style={{ color: "#1B3A52", fontSize: "10px" }}>{visible.name}</div>
            <div style={{ color: "#8A9BA8", fontSize: "9px" }}>{visible.text}</div>
          </div>
        </div>
      )}
      {/* Rating pill */}
      <div className="absolute bottom-4 right-4 rounded-xl px-3 py-2 flex items-center gap-1.5"
        style={{ background: "#fff", boxShadow: "0 4px 16px rgba(27,58,82,0.12)", border: "1px solid rgba(27,58,82,0.06)" }}>
        <svg width="12" height="12" viewBox="0 0 14 14" fill="#F5A623">
          <path d="M7 1l1.8 3.6L13 5.3l-3 2.9.7 4.1L7 10.3l-3.7 2 .7-4.1-3-2.9 4.2-.7L7 1z" />
        </svg>
        <span className="font-bold text-xs" style={{ color: "#1B3A52" }}>{rating.toFixed(1)}</span>
        <span style={{ color: "#8A9BA8", fontSize: "9px" }}>Google</span>
      </div>
    </div>
  );
}

function DemoCursor({ className = "" }: { className?: string }) {
  return (
    <div className={`demo-cursor ${className}`} aria-hidden="true">
      <svg width="29" height="32" viewBox="0 0 29 32" fill="none">
        <path d="M10.4 3.8c0-1.6 1.2-2.8 2.7-2.8s2.7 1.2 2.7 2.8v8.1-1.6c0-1.5 1.2-2.7 2.7-2.7s2.7 1.2 2.7 2.7v2.1-1c0-1.4 1.1-2.5 2.5-2.5s2.5 1.1 2.5 2.5v8.4c0 6.2-4.3 10.6-10.4 10.6h-1.4c-3.8 0-6.3-1.3-8.5-4.2L2.4 21c-.9-1.3-.6-3 .7-3.9 1.2-.8 2.8-.6 3.7.5l3.6 4.2v-18Z" fill="#fff" stroke="#1B3A52" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.8 11.9v3.3M21.2 12.4v3.2" stroke="#1B3A52" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      <span className="demo-cursor-click" />
    </div>
  );
}

function ProductActivityBubble({ product }: { product: string }) {
  if (product === "feedback") {
    return (
      <div className="product-activity-bubble product-activity-feedback">
        <div className="product-activity-stars">★★★★★</div>
        <strong>Review ready for Google</strong>
        <small>Guest feedback captured first</small>
      </div>
    );
  }
  if (product === "website") {
    return (
      <div className="product-activity-bubble product-activity-website">
        <span className="activity-status-dot" />
        <span><strong>Menu published</strong><small>Website updated instantly</small></span>
      </div>
    );
  }
  return (
    <div className="product-activity-bubble product-activity-ordering">
      <span className="activity-check">✓</span>
      <span><strong>New direct order · $48</strong><small>Sent to VIC Menu POS</small></span>
    </div>
  );
}

// ─── Platform Showcase ────────────────────────────────────────────────────────
function PlatformShowcase() {
  const cards = [
    {
      id: "ordering",
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.4"/><path d="M6 7h6M6 10h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
      ),
      tag: "Online Ordering",
      headline: "Your menu, beautifully online.",
      body: "Guests order directly from your branded page — no third-party commissions, no middleman. Integrated with your POS in real time.",
      stat: "0%", statLabel: "commission fees",
      color: "#E8836E",
      surface: "#F8DED6",
      image: laptopImg,
      imageClass: "platform-laptop",
      features: [
        { title: "Direct orders arrive instantly", detail: "New orders appear without re-keying." },
        { title: "Menu stays in sync", detail: "Pricing and availability update with the POS." },
        { title: "Keep more of every order", detail: "Guests order from your own branded channel." },
      ],
    },
    {
      id: "feedback",
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2l1.5 4H15l-3.5 2.5 1.3 4L9 10l-3.8 2.5 1.3-4L3 6h4.5L9 2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>
      ),
      tag: "Guest Feedback",
      headline: "Turn every visit into a review.",
      body: "Auto-triggered feedback after each table close. 5-star experiences push to Google. Low scores go directly to you before they go anywhere else.",
      stat: "4.9★", statLabel: "avg Google rating",
      color: "#1B3A52",
      surface: "#E7EFF3",
      image: iphoneImg,
      imageClass: "platform-phone",
      features: [
        { title: "Collect feedback first", detail: "Guests share their experience right after the visit." },
        { title: "Guide happy guests onward", detail: "5-star experiences can continue to Google." },
        { title: "Keep context private", detail: "Lower ratings stay with your team for follow-up." },
      ],
    },
    {
      id: "website",
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.4"/><path d="M5 13l3-4 2.5 2 3-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
      ),
      tag: "Restaurant Websites",
      headline: "Live in a day. Looks incredible.",
      body: "Launch a stunning restaurant website in minutes. Fully responsive, SEO-ready, and connected to your live menu — no developer needed.",
      stat: "< 1 day", statLabel: "to go live",
      color: "#2C5F4A",
      surface: "#E7EFEA",
      image: featureCardsImg,
      imageClass: "platform-website",
      features: [
        { title: "Launch on every screen", detail: "A responsive site for phone, tablet, and desktop." },
        { title: "Update the menu once", detail: "Website menu changes follow the live menu." },
        { title: "Keep your brand in front", detail: "Guests discover, browse, and order from you." },
      ],
    },
  ];

  const [activeProduct, setActiveProduct] = useState(0);
  const [productVisible, setProductVisible] = useState(true);
  const [activityPulse, setActivityPulse] = useState(0);
  const [activityOpen, setActivityOpen] = useState(false);
  const activityTimer = useRef<number | null>(null);
  const card = cards[activeProduct];

  const showActivity = () => {
    if (activityTimer.current !== null) window.clearTimeout(activityTimer.current);
    setActivityPulse((current) => current + 1);
    setActivityOpen(true);
    activityTimer.current = window.setTimeout(() => setActivityOpen(false), 2100);
  };

  useEffect(() => () => {
    if (activityTimer.current !== null) window.clearTimeout(activityTimer.current);
  }, []);

  const selectProduct = (index: number) => {
    if (index === activeProduct) return;
    setActivityOpen(false);
    setProductVisible(false);
    window.setTimeout(() => {
      setActiveProduct(index);
      setProductVisible(true);
    }, 180);
  };

  return (
    <section className="py-20 lg:py-24 relative" style={{ background: "#fff" }} id="platform">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-8 lg:mb-10">
          <div className="reveal text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#E8836E" }}>Complete Platform</div>
          <h2 className="reveal text-4xl lg:text-6xl font-bold mb-4" style={{ color: "#1B3A52", letterSpacing: "-0.035em" }}>
            More than a POS.{" "}
            <span style={{ fontFamily: "Lora, serif", fontStyle: "italic", color: "#E8836E" }}>Much more.</span>
          </h2>
          <p className="reveal mx-auto max-w-2xl text-base leading-relaxed" style={{ color: "#6D8493" }}>
            Choose a product, then click the mockup to see what changes during a real service.
          </p>
        </div>

        <div className="platform-product-tabs reveal grid grid-cols-1 sm:grid-cols-3 gap-2 mb-5" role="tablist" aria-label="VIC Menu products">
          {cards.map((item, index) => (
            <button key={item.id} type="button" role="tab" aria-selected={activeProduct === index} aria-controls="platform-product-view" onClick={() => selectProduct(index)}
              className={`platform-product-tab ${activeProduct === index ? "is-active" : ""}`} style={{ "--tab-color": item.color } as CSSProperties}>
              <span className="platform-product-icon">{item.icon}</span>
              <span>{item.tag}</span>
              <span className="platform-product-number">0{index + 1}</span>
            </button>
          ))}
        </div>

        <article id="platform-product-view" role="tabpanel" className="platform-explorer reveal grid lg:grid-cols-[1.08fr_0.92fr] overflow-hidden rounded-[28px] lg:rounded-[36px]" style={{ border: "1px solid rgba(27,58,82,0.09)", boxShadow: "0 24px 72px rgba(27,58,82,0.1)" }}>
          <div className="platform-visual relative overflow-hidden min-h-[400px] lg:min-h-[510px] flex items-end justify-center" style={{ background: card.surface }}>
            <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: `radial-gradient(circle, ${card.color} 1.2px, transparent 1.2px)`, backgroundSize: "24px 24px" }} />
            <div className="absolute top-6 left-6 z-20">
              <p className="platform-hint">click the mockup to explore →</p>
            </div>
            {activityOpen && <ProductActivityBubble key={`${card.id}-${activityPulse}`} product={card.id} />}

            <button type="button" onClick={showActivity} className="platform-image-button" aria-label={`Show a ${card.tag} service update`}>
              <img key={card.id} src={card.image} alt={`${card.tag} product view`} className={`platform-device ${card.imageClass} ${card.id === "feedback" ? "platform-phone-rise" : ""}`} />
            </button>
          </div>

          <div className={`platform-copy platform-panel-transition flex flex-col justify-center p-7 sm:p-9 lg:p-10 ${productVisible ? "is-visible" : ""}`} style={{ background: "#FFFEFC" }}>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-3" style={{ color: card.color }}>{card.icon}{card.tag}</div>
            <h3 className="font-bold mb-4 leading-[1.03]" style={{ color: "#1B3A52", fontSize: "clamp(30px,3.2vw,44px)", letterSpacing: "-0.04em" }}>{card.headline}</h3>
            <p className="text-sm sm:text-base leading-relaxed mb-5 max-w-lg" style={{ color: "#5A7484" }}>{card.body}</p>

            <div className="platform-feature-list mb-6" aria-label={`${card.tag} highlights`}>
              {card.features.map((item, index) => (
                <div key={item.title} className="platform-feature-row">
                  <span className="platform-feature-index">0{index + 1}</span>
                  <span><strong>{item.title}</strong><small>{item.detail}</small></span>
                  <span className="platform-feature-check" style={{ color: card.color }}>✓</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <div className="px-4 py-2.5" style={{ background: `${card.color}0D`, borderLeft: `3px solid ${card.color}` }}>
                <div className="font-bold" style={{ color: card.color, fontSize: "22px" }}>{card.stat}</div>
                <div style={{ color: "#8A9BA8", fontSize: "10px" }}>{card.statLabel}</div>
              </div>
              <a href="#demo" className="text-sm font-semibold flex items-center gap-1.5 hover:gap-2.5 transition-all" style={{ color: card.color }}>
                Explore {card.tag}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

// ─── Expandable feature cards ─────────────────────────────────────────────────
// ─── NFC Staff Clock-in interactive mockup ────────────────────────────────────
function NFCClockWidget() {
  const [staff, setStaff] = useState([
    { initial: "A", name: "Alex", role: "Front", status: "Clocked in" },
    { initial: "M", name: "Maya", role: "Kitchen", status: "Clocked in" },
    { initial: "C", name: "Chris", role: "Manager", status: "Clocked in" },
    { initial: "J", name: "Jordan", role: "Server", status: "Not clocked in" },
  ]);
  const [tapping, setTapping] = useState(false);
  const [justClocked, setJustClocked] = useState<string | null>(null);
  const [eventText, setEventText] = useState<string | null>(null);

  const updateStatus = (name: string, status: string) => {
    setStaff((current) => current.map((person) => person.name === name ? { ...person, status } : person));
  };

  useEffect(() => {
    const timers = [
      window.setTimeout(() => { setTapping(true); setEventText("Jordan tapped an NFC card"); }, 650),
      window.setTimeout(() => {
        setTapping(false);
        updateStatus("Jordan", "Clocked in");
        setJustClocked("Jordan");
        setEventText("Jordan clocked in · 6:02 PM");
      }, 1400),
      window.setTimeout(() => { setTapping(true); setJustClocked(null); }, 3400),
      window.setTimeout(() => {
        setTapping(false);
        updateStatus("Alex", "Clocked out");
        setJustClocked("Alex");
        setEventText("Alex clocked out · 10:14 PM");
      }, 4100),
      window.setTimeout(() => { setJustClocked(null); setEventText(null); }, 6100),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const handleTap = () => {
    const jordan = staff.find((person) => person.name === "Jordan");
    const nextStatus = jordan?.status === "Clocked in" ? "Clocked out" : "Clocked in";
    setTapping(true);
    window.setTimeout(() => {
      setTapping(false);
      updateStatus("Jordan", nextStatus);
      setJustClocked("Jordan");
      setEventText(`Jordan ${nextStatus.toLowerCase()} · just now`);
      window.setTimeout(() => { setJustClocked(null); setEventText(null); }, 2200);
    }, 720);
  };

  const statusColor = (s: string) =>
    s === "Clocked in" ? "#27AE60" : s === "Clocked out" ? "#C85D47" : "#8A9BA8";
  const jordanIsIn = staff.find((person) => person.name === "Jordan")?.status === "Clocked in";

  return (
    <div className="rounded-2xl overflow-hidden shadow-lg" style={{ background: "#fff", border: "1px solid rgba(27,58,82,0.08)" }}>
      {/* Window chrome */}
      <div className="flex items-center gap-1.5 px-4 py-3" style={{ background: "#F9F7F4", borderBottom: "1px solid rgba(27,58,82,0.06)" }}>
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#ff5f57" }} />
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#febc2e" }} />
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#28c840" }} />
        <span className="ml-2 text-xs font-medium" style={{ color: "#8A9BA8" }}>Today’s team</span>
        <span className="ml-auto flex items-center gap-1.5" style={{ color: "#2C8B62", fontSize: "9px", fontWeight: 700 }}><span className="w-1.5 h-1.5 rounded-full" style={{ background: "#49B887" }} />LIVE</span>
      </div>
      {/* Staff list */}
      <div className="px-4 pt-3 pb-2 space-y-2">
        {staff.map((s, i) => (
          <div key={i} className="flex items-center justify-between py-2 rounded-xl px-2"
            style={{ background: s.name === justClocked ? "rgba(39,174,96,0.07)" : "transparent", transition: "background 0.4s ease" }}>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                style={{ background: "#1B3A52" }}>{s.initial}</div>
              <div>
                <div className="text-sm font-semibold" style={{ color: "#1B3A52" }}>{s.name} · {s.role}</div>
              </div>
            </div>
            <span className="text-xs font-semibold" style={{ color: statusColor(s.status) }}>{s.status}</span>
          </div>
        ))}
      </div>
      {eventText && (
        <div className="nfc-event-toast mx-4 mb-2 flex items-center gap-2 rounded-xl px-3 py-2" aria-live="polite">
          <span className="w-2 h-2 rounded-full" style={{ background: justClocked ? "#49B887" : "#E8836E" }} />
          <span style={{ color: "#426071", fontSize: "10px", fontWeight: 700 }}>{eventText}</span>
        </div>
      )}
      {/* Tap to clock in or out */}
      <div className="mx-4 mb-4">
        <button onClick={handleTap}
          className="nfc-tap-button w-full rounded-xl flex items-center justify-center gap-3 transition-all"
          style={{
            border: "1.5px dashed rgba(27,58,82,0.2)",
            padding: "12px",
            background: tapping ? "rgba(39,174,96,0.06)" : "transparent",
            cursor: "pointer",
            transform: tapping ? "scale(0.98)" : "scale(1)",
          }}>
          <span className={`nfc-demo-card ${tapping ? "is-tapping" : ""}`}><span>VIC</span></span>
          <span className="nfc-waves" aria-hidden="true">)))</span>
          <span className="text-sm font-semibold" style={{ color: tapping ? "#27AE60" : "#1B3A52" }}>
            {tapping ? "Reading card…" : `Tap to clock ${jordanIsIn ? "out" : "in"}`}
          </span>
        </button>
      </div>
    </div>
  );
}

// ─── Self-Order QR widget ─────────────────────────────────────────────────────
function SelfOrderWidget() {
  const items = [
    { name: "Grilled Salmon", price: "$32", visual: "dish" },
    { name: "Crisp Garden Salad", price: "$16", visual: "salad" },
    { name: "Sparkling Water", price: "$4", visual: "water" },
  ];
  const [cart, setCart] = useState<number[]>([]);
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const scanTimer = window.setTimeout(() => setScanning(true), 500);
    const loadTimer = window.setTimeout(() => setScanned(true), 1500);
    return () => { window.clearTimeout(scanTimer); window.clearTimeout(loadTimer); };
  }, []);

  useEffect(() => {
    if (!scanned) return;
    const first = window.setTimeout(() => setCart([0]), 650);
    const second = window.setTimeout(() => setCart([0, 1]), 1450);
    const sent = window.setTimeout(() => setSubmitted(true), 2600);
    return () => { window.clearTimeout(first); window.clearTimeout(second); window.clearTimeout(sent); };
  }, [scanned]);

  const toggle = (i: number) => {
    setSubmitted(false);
    setCart((c) => c.includes(i) ? c.filter((x) => x !== i) : [...c, i]);
  };

  const total = cart.reduce((s, i) => s + parseInt(items[i].price.replace("$", "")), 0);

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "#fff", border: "1px solid rgba(27,58,82,0.1)", boxShadow: "0 12px 32px rgba(27,58,82,0.1)" }}>
      {/* QR scan header */}
      <div className="flex items-center justify-between px-4 py-3" style={{ background: "#F7F5F1", borderBottom: "1px solid rgba(27,58,82,0.07)" }}>
        <div className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="1" y="1" width="4" height="4" rx="0.8" stroke="#1B3A52" strokeWidth="1.1"/>
            <rect x="2" y="2" width="2" height="2" fill="#1B3A52"/>
            <rect x="9" y="1" width="4" height="4" rx="0.8" stroke="#1B3A52" strokeWidth="1.1"/>
            <rect x="10" y="2" width="2" height="2" fill="#1B3A52"/>
            <rect x="1" y="9" width="4" height="4" rx="0.8" stroke="#1B3A52" strokeWidth="1.1"/>
            <rect x="2" y="10" width="2" height="2" fill="#1B3A52"/>
            <path d="M9 9h2M11 9v2M13 9v2M9 13h4" stroke="#1B3A52" strokeWidth="1.1" strokeLinecap="round"/>
          </svg>
          <span style={{ color: "#1B3A52", fontSize: "10px", fontWeight: 700 }}>Table 5 · QR Scan</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: scanned ? "#6fcf97" : "#E8836E" }} />
          <span style={{ fontSize: "9px", color: "#718998" }}>{scanned ? "Menu loaded" : scanning ? "Scanning…" : "Ready"}</span>
        </div>
      </div>

      {/* Menu items */}
      <div className="p-3 space-y-2">
        {items.map((item, i) => (
          <div key={item.name} onClick={() => scanned && toggle(i)}
            className="flex items-center justify-between rounded-xl px-3 py-2.5 transition-all"
            style={{
              background: cart.includes(i) ? "#FCEDEA" : "#F8F6F3",
              border: cart.includes(i) ? "1px solid rgba(232,131,110,0.38)" : "1px solid rgba(27,58,82,0.07)",
              cursor: scanned ? "pointer" : "default",
              opacity: scanned ? 1 : 0.45,
            }}>
            <div className="flex items-center gap-2">
              {item.visual === "dish" ? (
                <span className="selforder-food-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <ellipse cx="11" cy="12.5" rx="7.5" ry="4.5" fill="#F4D5C4" stroke="#C77B61" strokeWidth="1.1" />
                    <path d="M6.5 11.8c1.7-2.4 4.4-3.1 7.8-1.7l1.2.5" stroke="#B65F4D" strokeWidth="1.2" strokeLinecap="round" />
                    <path d="M8.2 14.1c1.5.3 3.1.1 4.7-.6" stroke="#E8836E" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                </span>
              ) : item.visual === "salad" ? (
                <span className="selforder-food-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <path d="M3.5 11.5h15c-.5 4-3.3 6-7.5 6s-7-2-7.5-6Z" fill="#8FC38D" />
                    <path d="M3.5 11.5h15c-.5 4-3.3 6-7.5 6s-7-2-7.5-6Z" stroke="#4F8B67" strokeWidth="1.1" />
                    <path d="M8 10c-.3-2 1-3.8 2.7-4.3M12.5 10c.1-2.5 1.7-4.2 3.5-4.7" stroke="#4F8B67" strokeWidth="1.1" strokeLinecap="round" />
                  </svg>
                </span>
              ) : (
                <span className="selforder-food-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <path d="M7 4.5h8l-.7 12.2a1.5 1.5 0 0 1-1.5 1.3H9.2a1.5 1.5 0 0 1-1.5-1.3L7 4.5Z" fill="#D8EEF0" stroke="#5C9BA2" strokeWidth="1.1" />
                    <path d="M6.5 4.5h9M9 2.7h4" stroke="#5C9BA2" strokeWidth="1.1" strokeLinecap="round" />
                  </svg>
                </span>
              )}
              <div>
                <div style={{ color: "#1B3A52", fontSize: "11px", fontWeight: 700 }}>{item.name}</div>
                <div style={{ color: "#718998", fontSize: "9px" }}>{item.price}</div>
              </div>
            </div>
            <div className="w-5 h-5 rounded-full flex items-center justify-center transition-all"
              style={{ background: cart.includes(i) ? "#E8836E" : "#fff", border: cart.includes(i) ? "none" : "1px solid rgba(27,58,82,0.18)" }}>
              {cart.includes(i) && <svg width="9" height="9" viewBox="0 0 9 9" fill="none"><path d="M1.5 4.5l2 2L7.5 2" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>}
            </div>
          </div>
        ))}
      </div>

      {/* Cart footer */}
      {cart.length > 0 && (
        <div className="px-3 pb-3">
          <button type="button" onClick={() => setSubmitted(true)} className="w-full rounded-xl px-3 py-2.5 flex items-center justify-between animate-notif transition-all active:scale-[0.98]" style={{ background: submitted ? "#49B887" : "#E8836E" }}>
            <span style={{ color: "#fff", fontSize: "11px", fontWeight: 600 }}>{submitted ? "✓ Order sent to kitchen" : `${cart.length} item${cart.length > 1 ? "s" : ""} · Send to kitchen`}</span>
            <span style={{ color: "rgba(255,255,255,0.9)", fontSize: "12px", fontWeight: 700 }}>${total}</span>
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Menu Studio editor mockup widget ────────────────────────────────────────
function MenuStudioWidget() {
  const dishes = [
    { name: "Grilled Salmon", price: "$32", desc: "Pan-seared salmon, roasted garlic mash, lemon-caper butter." },
    { name: "Truffle Risotto", price: "$24", desc: "Creamy arborio rice, wild mushrooms, parmesan, fresh herbs." },
    { name: "Ribeye Steak", price: "$48", desc: "10 oz ribeye, seasonal vegetables, peppercorn jus." },
  ];
  const [activeDish, setActiveDish] = useState(0);
  const [status, setStatus] = useState<"editing" | "saved" | "published">("editing");

  const selectDish = (idx: number) => {
    setActiveDish(idx);
    setStatus("editing");
  };

  useEffect(() => {
    const saveTimer = window.setTimeout(() => setStatus("saved"), 900);
    const publishTimer = window.setTimeout(() => setStatus("published"), 1900);
    return () => { window.clearTimeout(saveTimer); window.clearTimeout(publishTimer); };
  }, [activeDish]);

  const publish = () => {
    setStatus("saved");
    window.setTimeout(() => setStatus("published"), 500);
  };

  const dish = dishes[activeDish];

  return (
    <div className="mt-5 rounded-2xl overflow-hidden" style={{ background: "#fff", border: "1px solid rgba(27,58,82,0.09)", boxShadow: "0 12px 30px rgba(8,28,43,0.18)" }}>
      <div className="flex items-center justify-between px-4 py-3" style={{ background: "#F7F5F1", borderBottom: "1px solid rgba(27,58,82,0.07)" }}>
        <span className="font-bold" style={{ color: "#1B3A52", fontSize: "11px", letterSpacing: "0.05em" }}>MENU STUDIO</span>
        <span className="flex items-center gap-1.5" style={{ color: status === "published" ? "#2C8B62" : "#8A9BA8", fontSize: "10px", fontWeight: 700 }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: status === "published" ? "#49B887" : "#E8836E" }} />
          {status === "editing" ? "Editing" : status === "saved" ? "Saved" : "Live"}
        </span>
      </div>
      <div className="flex border-b" style={{ borderColor: "rgba(27,58,82,0.07)" }}>
        {dishes.map((d, i) => (
          <button key={d.name} onClick={() => selectDish(i)} className="flex-1 py-2.5 text-center text-xs font-semibold transition-all cursor-pointer" style={{ background: activeDish === i ? "#fff" : "#F7F5F1", color: activeDish === i ? "#1B3A52" : "#8A9BA8", borderBottom: activeDish === i ? "2px solid #E8836E" : "2px solid transparent" }}>
            {d.name.split(" ")[0]}
          </button>
        ))}
      </div>
      <div key={dish.name} className="p-4 animate-fade-up">
        <div className="grid grid-cols-[1fr_72px] gap-3 mb-3">
          <label><span className="menu-editor-label">Dish name</span><span className="menu-editor-field">{dish.name}</span></label>
          <label><span className="menu-editor-label">Price</span><span className="menu-editor-field">{dish.price}</span></label>
        </div>
        <label className="block mb-3"><span className="menu-editor-label">Menu description</span><span className="menu-editor-field min-h-[56px] leading-relaxed">{dish.desc}</span></label>
        <div className="flex items-center justify-between rounded-xl px-3 py-2.5" style={{ background: "#F7F5F1" }}>
          <span style={{ color: "#5A7484", fontSize: "11px", fontWeight: 600 }}>Available online + POS</span>
          <span className="relative w-9 h-5 rounded-full" style={{ background: "#49B887" }}><span className="absolute w-3.5 h-3.5 rounded-full bg-white right-[3px] top-[3px] shadow" /></span>
        </div>
      </div>
      <div className="px-3 pb-3">
        <button onClick={publish} className="w-full rounded-xl py-2 text-xs font-semibold cursor-pointer transition-all active:scale-[0.98]" style={{ background: status === "published" ? "#E8F5ED" : "#E8836E", color: status === "published" ? "#2C8B62" : "#fff", border: "1px solid transparent" }}>
          {status === "published" ? "✓ Published to every menu" : "Publish changes"}
        </button>
      </div>
    </div>
  );
}

const featureCardIcons: Record<string, React.ReactNode> = {
  clockin:  <img src={iconClock}      alt="" className="w-11 h-11 object-contain" />,
  pos:      <img src={iconMenu}       alt="" className="w-11 h-11 object-contain" />,
  selforder:<img src={iconSelfOrder}  alt="" className="w-11 h-11 object-contain" />,
  menu:     <img src={iconMenuStudio} alt="" className="w-11 h-11 object-contain" />,
  insights: <img src={iconInsights}   alt="" className="w-11 h-11 object-contain" />,
  notifs:   <img src={iconBell}       alt="" className="w-11 h-11 object-contain" />,
  loyalty:  <img src={iconLoyalty}    alt="" className="w-11 h-11 object-contain" />,
};

const featureCardData = [
  {
    id: "clockin",
    num: "01",
    badgeBg: "#1B3A52",
    cardBg: "#fff",
    title: "Staff clock-in",
    short: "Simple NFC time tracking that keeps shift records organized.",
    bullets: ["Tap-to-clock with NFC card or phone", "Real-time team status board", "Overtime & break alerts", "Auto shift summaries", "No app download needed"],
    widget: true,
  },
  {
    id: "selforder",
    num: "02",
    badgeBg: "#E8836E",
    cardBg: "#FDF1EE",
    title: "Self-ordering",
    short: "Let guests browse and order with less waiting and fewer bottlenecks.",
    bullets: ["QR code table ordering", "Real-time sync with your POS", "Guests customise modifiers themselves", "Reduces front-of-house pressure", "↑ 28% average check increase"],
    widget: "selforder",
  },
  {
    id: "menu",
    num: "03",
    badgeBg: "#1B3A52",
    cardBg: "#EFF5F3",
    title: "Menu Studio",
    short: "Update dishes, prices, and availability from one clean editor.",
    bullets: ["Edit descriptions and pricing", "Photo upload and crop tool", "Seasonal menu templates", "Multi-language support", "Publish instantly to POS + online"],
    widget: "menu",
  },
  {
    id: "insights",
    num: "04",
    badgeBg: "#E8836E",
    cardBg: "#EFF5F3",
    title: "Predictive insights",
    short: "Spot patterns earlier and make clearer decisions every shift.",
    bullets: ["Hourly sales trend charts", "Top dish and dead-item reports", "Server performance breakdowns", "Food cost tracking", "↑ 22% food cost savings"],
  },
  {
    id: "notifs",
    num: "05",
    badgeBg: "#1B3A52",
    cardBg: "#fff",
    title: "Smart notifications",
    short: "See what needs attention before it slows down your service.",
    bullets: ["Low stock alerts", "Table wait time warnings", "Unusual order pattern flags", "Kitchen bottleneck notices", "Instant push to your phone"],
  },
  {
    id: "loyalty",
    num: "06",
    badgeBg: "#E8836E",
    cardBg: "#FDF1EE",
    title: "Guest loyalty",
    short: "Give regulars a reason to return and order more.",
    bullets: ["Points-based rewards program", "Stamp cards and birthday perks", "Auto-triggered loyalty messages", "Connected to guest feedback", "↑ 34% repeat visit rate"],
  },
];

function FeatureCards() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="features" className="py-24" style={{ background: "#FBF3ED" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-14">
          <div className="reveal text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#E8836E" }}>
            Everything the floor needs
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2 className="reveal text-4xl lg:text-5xl font-bold leading-tight" style={{ color: "#1B3A52", letterSpacing: "-0.025em" }}>
              Small tools that make a{" "}
              <span style={{ fontFamily: "Lora, serif", fontStyle: "italic", color: "#E8836E" }}>big shift.</span>
            </h2>
            <p className="reveal text-base max-w-sm lg:text-right" style={{ color: "#5a7a90" }}>
              Each feature solves a real restaurant moment — and works better because {"it's"} connected to the rest.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {featureCardData.map((card) => {
            const isOpen = openId === card.id;
            return (
              <div
                key={card.id}
                className="reveal rounded-3xl p-7 cursor-pointer"
                style={{
                  background: isOpen ? "#fff" : card.cardBg,
                  border: isOpen ? `1px solid ${card.badgeBg}4D` : "1px solid rgba(27,58,82,0.07)",
                  transition: "background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease, transform 0.2s ease",
                  boxShadow: isOpen ? "0 20px 56px rgba(27,58,82,0.11)" : "none",
                  cursor: "pointer",
                }}
                onClick={() => setOpenId(isOpen ? null : card.id)}
              >
                {/* Header row */}
                <div className="flex items-start justify-between mb-6">
                  <div className="w-10 h-10 flex items-center justify-center">
                    {featureCardIcons[card.id]}
                  </div>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: isOpen ? card.badgeBg : "rgba(27,58,82,0.2)", opacity: isOpen ? 0.7 : 1 }}
                  >
                    {card.num}
                  </span>
                </div>

                {/* Title + desc */}
                <h3
                  className="font-bold mb-2"
                  style={{
                    color: "#1B3A52",
                    fontSize: "20px",
                    lineHeight: 1.25,
                    transition: "color 0.3s ease",
                  }}
                >
                  {card.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#718998", transition: "color 0.3s ease" }}
                >
                  {card.short}
                </p>

                {/* Expandable content */}
                <div
                  style={{
                    maxHeight: isOpen ? "440px" : "0px",
                    overflow: "hidden",
                    opacity: isOpen ? 1 : 0,
                    transition: "max-height 0.45s cubic-bezier(0.4,0,0.2,1), opacity 0.35s ease",
                  }}
                >
                  {(card as typeof card & { widget?: string | boolean }).widget === true && isOpen ? (
                    <div className="mt-5" onClick={(event) => event.stopPropagation()}><NFCClockWidget /></div>
                  ) : (card as typeof card & { widget?: string | boolean }).widget === "menu" && isOpen ? (
                    <div onClick={(event) => event.stopPropagation()}><MenuStudioWidget /></div>
                  ) : (card as typeof card & { widget?: string | boolean }).widget === "selforder" && isOpen ? (
                    <div className="mt-5" onClick={(event) => event.stopPropagation()}><SelfOrderWidget /></div>
                  ) : (
                    <ul className="mt-5 space-y-2.5">
                      {card.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-2.5 text-sm" style={{ color: "#4F6878" }}>
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0">
                            <path d="M2.5 7l3 3 6-6" stroke="#E8836E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Arrow button */}
                <div className="mt-5 flex justify-end">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                    style={{ background: isOpen ? "#E8836E" : "rgba(232,131,110,0.15)" }}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M4 10L10 4M10 4H5M10 4v5" stroke={isOpen ? "#fff" : "#E8836E"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Handwritten break ────────────────────────────────────────────────────────
function HandwrittenBreak({ text }: { text: string }) {
  return (
    <div className="reveal py-12 flex items-center justify-center gap-6" style={{ background: "#FBF3ED" }}>
      <div className="flex-1 h-px max-w-xs" style={{ background: "rgba(27,58,82,0.08)" }} />
      <span style={{ fontFamily: "Caveat, cursive", fontSize: "26px", color: "#C85D47" }}>{text}</span>
      <div className="flex-1 h-px max-w-xs" style={{ background: "rgba(27,58,82,0.08)" }} />
    </div>
  );
}

// ─── Animated Dashboard (VIC Menu side) ──────────────────────────────────────
function AnimatedDashboard() {
  const [started, setStarted] = useState(false);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [selectedBar, setSelectedBar] = useState<number | null>(0);
  const [autoMode, setAutoMode] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const bars = [
    { label: "Orders", h: 52, value: "142", detail: "+18% vs last week", note: "All channels synced" },
    { label: "Team", h: 72, value: "8 staff", detail: "All clocked in", note: "Team status updated" },
    { label: "Guests", h: 65, value: "312", detail: "2.4 visits / month", note: "Guest profile opened" },
    { label: "Insights", h: 85, value: "94%", detail: "Forecast accuracy", note: "Forecast ready" },
    { label: "Revenue", h: 78, value: "$8,247", detail: "↑ 14.2% today", note: "Revenue detail opened" },
  ];
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true); }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!started || !autoMode) return;
    let index = 0;
    const timer = window.setInterval(() => {
      index = (index + 1) % bars.length;
      setSelectedBar(index);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [started, autoMode, bars.length]);
  const activeBar = selectedBar !== null ? selectedBar : hoveredBar;
  const chooseBar = (index: number) => {
    setAutoMode(false);
    setSelectedBar(index);
  };
  return (
    <div ref={ref} className="vic-dashboard-card rounded-2xl overflow-hidden mt-8 relative" style={{ background: "#fff", border: "1px solid rgba(27,58,82,0.1)", boxShadow: "0 16px 38px rgba(27,58,82,0.1)" }}>
      <div className="flex items-center gap-3 px-4 py-3" style={{ borderBottom: "1px solid rgba(27,58,82,0.07)", background: "#FBFAF8" }}>
        <img src={logoImg} alt="VIC menu" className="h-5 w-auto" />
        <div className="text-xs font-bold uppercase tracking-widest ml-2" style={{ color: "#8496A1" }}>TODAY’S OVERVIEW</div>
        <span className="ml-auto flex items-center gap-1.5" style={{ color: "#2C8B62", fontSize: "9px", fontWeight: 700 }}><span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#49B887" }} />LIVE</span>
      </div>
      <div className="px-4 pt-3 pb-4">
        <div className="flex items-baseline gap-2 mb-3" style={{ minHeight: "36px" }}>
          {activeBar !== null ? (
            <>
              <span className="font-bold" style={{ color: "#1B3A52", fontSize: "20px" }}>{bars[activeBar].value}</span>
              <span style={{ color: "#D96852", fontSize: "12px", fontWeight: 700 }}>{bars[activeBar].label}</span>
              <span style={{ color: "#81939E", fontSize: "11px" }}>{bars[activeBar].detail}</span>
            </>
          ) : (
            <span className="font-bold" style={{ color: "#1B3A52", fontSize: "14px" }}>Everything is connected</span>
          )}
        </div>
        <div className="flex items-end gap-2 relative rounded-xl px-2 pt-2" style={{ height: "92px", background: "#F5F8F9" }}>
          {bars.map((b, i) => {
            const isActive = activeBar === i;
            return (
              <div key={b.label} className="flex-1 flex flex-col items-center gap-1 relative cursor-pointer"
                onMouseEnter={() => setHoveredBar(i)}
                onMouseLeave={() => setHoveredBar(null)}
                onClick={() => chooseBar(i)}>
                <div className="w-full rounded-t-md"
                  style={{
                    height: started ? `${isActive ? Math.min(b.h + 12, 100) : b.h}%` : "0%",
                    background: isActive ? "#E8836E" : "#D7E5EA",
                    transition: `height 0.4s cubic-bezier(0.34,1.12,0.64,1) ${i * 0.07}s, background 0.15s ease, box-shadow 0.15s ease`,
                    opacity: started ? 1 : 0,
                    minHeight: "4px",
                    boxShadow: isActive ? "0 7px 18px rgba(232,131,110,0.26)" : "none",
                    transform: isActive ? "scaleX(1.08)" : "scaleX(1)",
                  }} />
              </div>
            );
          })}
        </div>
        <div className="flex gap-2 mt-1.5">
          {bars.map((b, i) => (
            <div key={b.label} className="flex-1 text-center transition-colors cursor-pointer"
              onClick={() => chooseBar(i)}
              style={{ color: activeBar === i ? "#1B3A52" : "#98A7AF", fontSize: "8px", fontWeight: activeBar === i ? 700 : 500 }}>
              {b.label}
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl px-3 py-2 flex items-center justify-between" style={{ background: "#FCEDEA", border: "1px solid rgba(232,131,110,0.18)" }}>
          <span style={{ color: "#557080", fontSize: "10px" }}>{activeBar !== null ? bars[activeBar].note : "Click any metric for live detail"}</span>
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#E8836E" }} />
        </div>
      </div>
    </div>
  );
}

// ─── Before / After ───────────────────────────────────────────────────────────
function BeforeAfter() {
  return (
    <section className="py-16 lg:py-24 relative overflow-hidden" style={{ background: "#FBF3ED" }}>
      <div className="comparison-shell max-w-[1480px] mx-auto mx-4 sm:mx-6 lg:mx-auto px-5 sm:px-10 lg:px-16 py-14 lg:py-20 rounded-[34px] lg:rounded-[48px]" style={{ background: "#fff", boxShadow: "0 24px 70px rgba(27,58,82,0.08)" }}>

        {/* Section header */}
        <div className="text-center mb-12">
          <div className="reveal text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#E8836E" }}>The difference</div>
          <h2 className="reveal text-4xl lg:text-5xl font-bold leading-tight" style={{ color: "#1B3A52", letterSpacing: "-0.025em" }}>
            Before VIC Menu.{" "}
            <span style={{ fontFamily: "Lora, serif", fontStyle: "italic", color: "#E8836E" }}>After.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4 items-stretch">

          {/* Old way — light panel */}
          <div className="rounded-3xl flex flex-col overflow-hidden" style={{ background: "#FAF6F1", border: "1px solid rgba(27,58,82,0.06)" }}>
            <div className="px-9 pt-9 pb-6">
              <span style={{ fontFamily: "Caveat, cursive", fontSize: "26px", color: "#C85D47" }}>The old way</span>
              <h3 className="font-bold mt-1 mb-5 leading-tight" style={{ color: "#1B3A52", fontSize: "clamp(24px,3.5vw,34px)", letterSpacing: "-0.02em" }}>
                Disconnected tools,<br />less clarity.
              </h3>
              <ul className="space-y-3">
                {[
                  "Orders live in different places",
                  "Staff needs manual check-ins",
                  "Reports emailed after close",
                  "No single source of truth",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(200,93,71,0.12)" }}>
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1.5 1.5l5 5M6.5 1.5l-5 5" stroke="#C85D47" strokeWidth="1.5" strokeLinecap="round" /></svg>
                    </div>
                    <span className="text-sm" style={{ color: "#5a7a90" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Chaotic mockup */}
            <div className="mt-auto px-6 pb-7">
              <div className="old-chaos-panel rounded-2xl p-4 relative overflow-hidden" style={{ background: "#F2ECE5" }}>
                {/* Fake spreadsheet rows */}
                <div className="flex flex-col gap-1.5 mb-3">
                  {[["Mon", "Tue", "Wed", "Thu", "Fri"], ["9–5", "OFF", "10–6", "9–5", "OFF"], ["9–5", "10–6", "9–5", "10–6", "9–5"]].map((row, ri) => (
                    <div key={ri} className="flex gap-1.5">
                      {row.map((cell, ci) => (
                        <div key={ci} className="flex-1 rounded text-center py-1" style={{
                          background: ri === 0 ? "rgba(27,58,82,0.08)" : "#fff",
                          fontSize: "8px", fontWeight: ri === 0 ? 700 : 400,
                          color: ri === 0 ? "#1B3A52" : "#8A9BA8",
                          border: "1px solid rgba(27,58,82,0.06)"
                        }}>{cell}</div>
                      ))}
                    </div>
                  ))}
                </div>
                {/* Floating notification cards */}
                <div className="old-chaos-email rounded-xl p-2.5 shadow-md flex items-center gap-2.5 mb-2" style={{ background: "#fff" }}>
                  <div className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0" style={{ background: "#E8836E" }}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="white"><rect x="1" y="2" width="8" height="6" rx="1" /><path d="M3 4.5h4M3 6h2" stroke="#E8836E" strokeWidth="0.7" strokeLinecap="round" /></svg>
                  </div>
                  <div>
                    <div className="text-xs font-semibold" style={{ color: "#1B3A52" }}>New email from Jennifer</div>
                    <div style={{ color: "#8A9BA8", fontSize: "9px" }}>See the attached Receipt</div>
                  </div>
                </div>
                <div className="flex gap-2 items-center">
                  <div className="flex-1 rounded-lg px-2.5 py-1.5 text-xs" style={{ background: "#fff", color: "#8A9BA8", border: "1px solid rgba(27,58,82,0.08)" }}>
                    Availability_02...
                  </div>
                  <div className="old-chaos-reminder rounded-lg px-3 py-1.5 text-xs font-bold" style={{ background: "#C85D47", color: "#fff" }}>
                    Don't forget Table 15!
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* With VIC Menu — calm, connected panel */}
          <div className="reveal-right rounded-3xl flex flex-col overflow-hidden" style={{ background: "#1B3A52", border: "1px solid #1B3A52", boxShadow: "0 18px 44px rgba(27,58,82,0.16)" }}>
            <div className="px-9 pt-9 pb-6">
              <span style={{ fontFamily: "Caveat, cursive", fontSize: "26px", color: "#F0A08E" }}>With VIC Menu</span>
              <h3 className="font-bold mt-1 mb-5 leading-tight" style={{ color: "#fff", fontSize: "clamp(24px,3.5vw,34px)", letterSpacing: "-0.02em" }}>
                Connected system,<br />clearer next steps.
              </h3>
              <ul className="space-y-3">
                {[
                  "Dine-in and online sales in one view",
                  "Team clock-ins tracked automatically",
                  "Live data, no manual reports",
                  "One login for every location",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(232,131,110,0.22)" }}>
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1.5 4l2 2L6.5 2" stroke="#F0A08E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                    <span className="text-sm" style={{ color: "rgba(255,255,255,0.78)" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto px-6 pb-7 relative vic-dashboard-demo">
              <AnimatedDashboard />
              <DemoCursor className="dashboard-auto-cursor" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// ─── IG Carousel ─────────────────────────────────────────────────────────────
type IGSlide = {
  handle: string;
  location: string;
  avatar: string | null;
  avatarInitial: string;
  photo: string;
  photoAlt: string;
  likes: string;
  caption: string;
};

function IGCarousel({ slides, onSlideChange }: { slides: IGSlide[]; onSlideChange?: (i: number) => void }) {
  const [idx, setIdx] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const [dragStart, setDragStart] = useState<number | null>(null);

  const goTo = (next: number, dir: "left" | "right") => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setIdx(next);
      onSlideChange?.(next);
      setAnimating(false);
    }, 340);
  };

  const prev = () => goTo((idx - 1 + slides.length) % slides.length, "right");
  const next = () => goTo((idx + 1) % slides.length, "left");

  const onPointerDown = (e: React.PointerEvent) => setDragStart(e.clientX);
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStart === null) return;
    const dx = e.clientX - dragStart;
    setDragStart(null);
    if (Math.abs(dx) > 40) dx < 0 ? next() : prev();
  };

  const s = slides[idx];
  const translateX = animating ? (direction === "left" ? "-100%" : "100%") : "0%";

  return (
    <div style={{ transform: "rotate(-1.5deg)" }}>
      <div className="rounded-2xl overflow-hidden shadow-2xl" style={{ background: "#fff", border: "1px solid rgba(27,58,82,0.08)", userSelect: "none" }}>
        {/* IG header */}
        <div className="flex items-center gap-2.5 px-4 py-3" style={{ borderBottom: "1px solid rgba(27,58,82,0.06)" }}>
          {s.avatar ? (
            <img src={s.avatar} alt={s.handle} className="w-8 h-8 rounded-full object-contain" style={{ background: "#f5f5f5", padding: "2px" }} />
          ) : (
            <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #E8836E, #C85D47)" }}>{s.avatarInitial}</div>
          )}
          <div>
            <div className="text-xs font-bold" style={{ color: "#1B3A52" }}>{s.handle}</div>
            <div className="text-xs" style={{ color: "#8A9BA8" }}>{s.location}</div>
          </div>
          <svg className="ml-auto" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="4" r="1.2" fill="#8A9BA8" />
            <circle cx="8" cy="8" r="1.2" fill="#8A9BA8" />
            <circle cx="8" cy="12" r="1.2" fill="#8A9BA8" />
          </svg>
        </div>
        {/* Photo with swipe */}
        <div style={{ aspectRatio: "1/1", overflow: "hidden", position: "relative", cursor: "grab" }}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}>
          <img src={s.photo} alt={s.photoAlt} className="w-full h-full object-cover"
            style={{
              transform: `translateX(${translateX})`,
              transition: animating ? "transform 0.34s cubic-bezier(0.4,0,0.2,1)" : "none",
            }} />
          {/* Swipe arrows */}
          {slides.length > 1 && (
            <>
              <button onClick={prev}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center transition-opacity hover:opacity-100 opacity-60 cursor-pointer"
                style={{ background: "rgba(255,255,255,0.9)", boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M8 2L4 6l4 4" stroke="#1B3A52" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button onClick={next}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center transition-opacity hover:opacity-100 opacity-60 cursor-pointer"
                style={{ background: "rgba(255,255,255,0.9)", boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 2l4 4-4 4" stroke="#1B3A52" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </>
          )}
          {/* Slide dots */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {slides.map((_, i) => (
              <button key={i} onClick={() => goTo(i, i > idx ? "left" : "right")}
                className="rounded-full transition-all cursor-pointer"
                style={{ width: i === idx ? "16px" : "6px", height: "6px", background: i === idx ? "#fff" : "rgba(255,255,255,0.55)" }} />
            ))}
          </div>
        </div>
        {/* IG footer */}
        <div className="px-4 py-3">
          <div className="flex items-center gap-4 mb-2">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M11 19s-7-4.8-7-9.5A4.5 4.5 0 0111 6.2a4.5 4.5 0 017 3.3C18 14.2 11 19 11 19z" fill="#E8836E" /></svg>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M3 5h16v11a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" stroke="#1B3A52" strokeWidth="1.4" />
              <path d="M7 9h8M7 12h5" stroke="#1B3A52" strokeWidth="1.4" strokeLinecap="round" /></svg>
            <svg className="ml-auto" width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M19 3L10 12M19 3H13M19 3V9" stroke="#1B3A52" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 5H5a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4" stroke="#1B3A52" strokeWidth="1.4" strokeLinecap="round" /></svg>
          </div>
          <div className="text-xs font-bold mb-0.5" style={{ color: "#1B3A52" }}>{s.likes} likes</div>
          <div className="text-xs" style={{ color: "#8A9BA8" }}>
            <span className="font-semibold" style={{ color: "#1B3A52" }}>{s.handle}</span> {s.caption}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────


const allTestimonials = [
  { quote: "VIC menu cut our order errors by half in the first month. The kitchen staff actually love the KDS — they asked us not to switch back.", name: "Maria Santos", role: "Owner, Fogão Brasileiro · Calgary", initials: "MS", rating: 5 },
  { quote: "Switching was painless. Their team had us live in a single afternoon. The interface is genuinely intuitive — my staff needed zero training.", name: "Alicia Moreno", role: "General Manager, Terraza Restaurant", initials: "AM", rating: 5 },
  { quote: "VIC Menu made our ordering so smooth — customers love scanning the QR. Revenue went up and we stopped chasing paper.", name: "BánhMì SUB", role: "Owner · Calgary, AB", initials: "BM", rating: 5 },
];

function Testimonials() {
  const [active, setActive] = useState(0);
  const igSlides: IGSlide[] = [
    {
      handle: "banhmisub.ca",
      location: "Calgary, AB · Vietnamese",
      avatar: banhmiLogo,
      avatarInitial: "B",
      photo: banhmiPhoto,
      photoAlt: "BánhMì SUB fresh bread",
      likes: "892",
      caption: "Fresh bánh mì every day — powered by VIC Menu 🥖",
    },
    {
      handle: "vicmenu.ca",
      location: "Calgary, AB",
      avatar: null,
      avatarInitial: "V",
      photo: "https://images.unsplash.com/photo-1622021142947-da7dedc7c39a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&w=600&h=600&auto=format",
      photoAlt: "Chef preparing food in a modern restaurant kitchen",
      likes: "1,240",
      caption: "Real operators, real results ✓",
    },
  ];
  return (
    <section id="customers" className="py-24 overflow-hidden relative" style={{ background: "#F8EAE5" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative hidden lg:block reveal-left">
            {/* Instagram-style carousel frame */}
            <IGCarousel slides={igSlides} onSlideChange={(i) => setActive(i === 0 ? 2 : 0)} />
            {/* Rating card */}
            <div className="absolute -right-8 -bottom-4 rounded-2xl p-5 shadow-xl"
              style={{ background: "#fff", maxWidth: "180px", border: "1px solid rgba(27,58,82,0.06)", transform: "rotate(2deg)" }}>
              <div className="flex gap-0.5 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#E8836E"><path d="M7 1l1.8 3.6L13 5.3l-3 2.9.7 4.1L7 10.3l-3.7 2 .7-4.1-3-2.9 4.2-.7L7 1z" /></svg>
                ))}
              </div>
              <p className="font-bold text-sm" style={{ color: "#1B3A52" }}>4.9 / 5 stars</p>
              <p className="text-xs mt-0.5" style={{ color: "#8A9BA8" }}>1,200+ reviews</p>
            </div>
          </div>
          <div className="reveal-right">
            <div className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#E8836E" }}>What operators say</div>
            <h2 className="text-4xl font-bold mb-10 leading-tight" style={{ color: "#1B3A52", letterSpacing: "-0.02em" }}>
              Loved by the people{" "}
              <span className="handline" style={{ fontFamily: "Lora, serif", fontStyle: "italic", color: "#C85D47" }}>who run restaurants.</span>
            </h2>
            <div key={active} className="relative overflow-hidden rounded-3xl mb-6 animate-fade-up"
              style={{ background: "#fff", border: "1px solid rgba(27,58,82,0.08)", boxShadow: "0 4px 24px rgba(27,58,82,0.06)" }}>
              <div className="p-8">
                <div className="flex gap-0.5 mb-5">
                  {[...Array(allTestimonials[active].rating)].map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 14 14" fill="#E8836E"><path d="M7 1l1.8 3.6L13 5.3l-3 2.9.7 4.1L7 10.3l-3.7 2 .7-4.1-3-2.9 4.2-.7L7 1z" /></svg>
                  ))}
                </div>
                <p className="text-xl leading-relaxed mb-6" style={{ color: "#1B3A52", fontFamily: "Lora, serif", fontStyle: "italic" }}>
                  "{allTestimonials[active].quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0" style={{ background: "#1B3A52" }}>
                    {allTestimonials[active].initials}
                  </div>
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "#1B3A52" }}>{allTestimonials[active].name}</div>
                    <div className="text-xs" style={{ color: "#8A9BA8" }}>{allTestimonials[active].role}</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                {allTestimonials.map((_, i) => (
                  <button key={i} onClick={() => setActive(i)} className="rounded-full transition-all duration-400 cursor-pointer"
                    style={{ width: active === i ? "28px" : "8px", height: "8px", background: active === i ? "#E8836E" : "rgba(27,58,82,0.15)" }} />
                ))}
              </div>
              <div className="flex gap-2 ml-4">
                {([-1, 1] as const).map((d) => (
                  <button key={d} onClick={() => setActive(Math.max(0, Math.min(allTestimonials.length - 1, active + d)))}
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
                    style={{ background: "#fff", border: "1px solid rgba(27,58,82,0.12)", color: "#1B3A52" }}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d={d === -1 ? "M9 2L4 7l5 5" : "M5 2l5 5-5 5"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────────────
const plans = [
  { name: "Starter", price: 79, desc: "Perfect for a single-location café or quick service.", highlighted: false, features: ["1 POS terminal", "Table management (up to 20 tables)", "Basic analytics", "Email & chat support", "Menu management", "Online ordering"] },
  { name: "Growth", price: 159, desc: "For full-service restaurants that want every edge.", highlighted: true, features: ["3 POS terminals", "Kitchen display system", "Advanced analytics dashboard", "Staff scheduling & clock-ins", "Inventory tracking", "Priority phone support", "Loyalty & gift cards"] },
  { name: "Enterprise", price: 0, desc: "Multi-location groups with dedicated onboarding.", highlighted: false, features: ["Unlimited terminals", "Multi-location dashboard", "Custom integrations & API", "Dedicated customer success", "99.9% SLA uptime guarantee", "White-glove onboarding", "Custom reporting"] },
];

function Pricing() {
  const [annual, setAnnual] = useState(true);
  return (
    <section id="pricing" className="py-24" style={{ background: "#EAF2F4" }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="mb-12">
          <div className="reveal text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#E8836E" }}>Pricing</div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="reveal text-4xl lg:text-5xl font-bold leading-tight" style={{ color: "#1B3A52", letterSpacing: "-0.025em" }}>
              Pick the plan that fits{" "}
              <span style={{ fontFamily: "Lora, serif", fontStyle: "italic", color: "#E8836E" }}>your restaurant.</span>
            </h2>
            <div className="reveal flex items-center gap-3 flex-shrink-0">
              <span className="text-sm font-medium" style={{ color: annual ? "#8A9BA8" : "#1B3A52" }}>Monthly</span>
              <button onClick={() => setAnnual(!annual)} className="relative w-11 h-6 rounded-full transition-colors cursor-pointer flex-shrink-0"
                style={{ background: annual ? "#E8836E" : "rgba(27,58,82,0.15)" }}>
                <span className="absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all"
                  style={{ left: annual ? "calc(100% - 20px)" : "4px" }} />
              </button>
              <span className="text-sm font-medium" style={{ color: annual ? "#1B3A52" : "#8A9BA8" }}>
                Annual <span style={{ color: "#E8836E" }}>— save 20%</span>
              </span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {plans.map((plan, i) => (
            <div key={plan.name}
              className={`reveal card-hover rounded-2xl p-7 flex flex-col delay-${(i + 1) * 100}`}
              style={plan.highlighted
                ? { background: "#1B3A52", border: "2px solid #1B3A52" }
                : { background: "#fff", border: "1.5px solid rgba(27,58,82,0.08)" }}>
              {plan.highlighted && (
                <div className="mb-4 self-start" style={{ fontFamily: "Caveat, cursive", color: "#E8836E", fontSize: "21px" }}>
                  ← most popular
                </div>
              )}
              <div className="mb-5">
                <h3 className="text-xl font-bold mb-1" style={{ color: plan.highlighted ? "#fff" : "#1B3A52" }}>{plan.name}</h3>
                <p className="text-sm leading-relaxed" style={{ color: plan.highlighted ? "rgba(255,255,255,0.5)" : "#8A9BA8" }}>{plan.desc}</p>
              </div>
              <div className="mb-7 pb-6" style={{ borderBottom: `1px solid ${plan.highlighted ? "rgba(255,255,255,0.1)" : "rgba(27,58,82,0.07)"}` }}>
                {plan.price === 0 ? (
                  <>
                    <div className="text-3xl font-bold mb-0.5" style={{ color: plan.highlighted ? "#fff" : "#1B3A52" }}>Let's talk</div>
                    <div className="text-xs" style={{ color: plan.highlighted ? "rgba(255,255,255,0.4)" : "#8A9BA8" }}>Custom pricing for your group</div>
                  </>
                ) : (
                  <>
                    <div className="flex items-baseline gap-1.5 mb-0.5">
                      <span className="text-3xl font-bold" style={{ color: plan.highlighted ? "#fff" : "#1B3A52" }}>
                        ${annual ? Math.round(plan.price * 0.8) : plan.price}
                      </span>
                      <span className="text-sm" style={{ color: plan.highlighted ? "rgba(255,255,255,0.4)" : "#8A9BA8" }}>/ month</span>
                    </div>
                    {annual && <div className="text-xs" style={{ color: "#E8836E" }}>Billed annually · saves ${Math.round(plan.price * 0.2 * 12)}/yr</div>}
                  </>
                )}
              </div>
              <ul className="space-y-2.5 mb-7 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <span className="mt-0.5 flex-shrink-0 font-bold" style={{ color: "#E8836E" }}>✓</span>
                    <span style={{ color: plan.highlighted ? "rgba(255,255,255,0.75)" : "#5a7a90" }}>{f}</span>
                  </li>
                ))}
              </ul>
              <a href="#demo" className="block text-center py-3 rounded-xl font-semibold text-sm transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                style={plan.highlighted
                  ? { background: "#E8836E", color: "#fff" }
                  : { background: "#F9F7F4", color: "#1B3A52", border: "1.5px solid rgba(27,58,82,0.12)" }}>
                {plan.price === 0 ? "Get in touch" : "Book a demo"}
              </a>
            </div>
          ))}
        </div>
        <p className="reveal text-center text-sm mt-8" style={{ color: "#8A9BA8" }}>
          All plans include free onboarding and local support. No contracts, cancel anytime.
        </p>
      </div>
    </section>
  );
}

// ─── Contact Us ───────────────────────────────────────────────────────────────
function CTA() {
  const [form, setForm] = useState({ name: "", email: "", restaurant: "", message: "" });
  const [sent, setSent] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <section id="demo" className="py-24" style={{ background: "#fff" }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Left — copy + illustration */}
          <div className="reveal">
            <img src={iconContactUs} alt="Contact us" className="w-28 h-auto mb-6" />
            <h2 className="font-bold leading-tight mb-4" style={{ color: "#1B3A52", fontSize: "clamp(30px,4.5vw,48px)", letterSpacing: "-0.025em" }}>
              Say hello —<br />
              <span style={{ fontFamily: "Lora, serif", fontStyle: "italic", color: "#E8836E" }}>{"we're real people."}</span>
            </h2>
            <p className="text-base leading-relaxed mb-8" style={{ color: "#5a7a90" }}>
              Drop us a message and someone from our team will get back to you the same day. No sales scripts, just a genuine conversation about your restaurant.
            </p>
            <div className="space-y-4 mb-8">
              {[
                {
                  icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 1.5C6.1 1.5 3.75 3.85 3.75 6.75c0 4.22 5.25 9.75 5.25 9.75s5.25-5.53 5.25-9.75C14.25 3.85 11.9 1.5 9 1.5z" stroke="#E8836E" strokeWidth="1.4" strokeLinejoin="round"/><circle cx="9" cy="6.75" r="1.75" stroke="#E8836E" strokeWidth="1.3"/></svg>,
                  content: <span className="text-sm" style={{ color: "#5a7a90" }}>Calgary, AB · Canada</span>,
                },
                {
                  icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 3.75C3 3.75 3.75 2 5.5 2c.6 0 1.2.55 1.8 1.7S8.5 5.6 7.9 6.2c-.6.6 0 1.2 1.1 2.4s1.8 1.8 2.4 1.2c.6-.6 1.8-.6 2.4 0s1.2 1.2 1.2 1.8c0 1.8-1.8 2.4-1.8 2.4C10 14 3 7 3 3.75Z" stroke="#E8836E" strokeWidth="1.4" strokeLinejoin="round"/></svg>,
                  content: <a href="tel:+14035900406" className="text-sm transition-colors hover:underline" style={{ color: "#5a7a90" }}>+1 403-590-0406</a>,
                },
                {
                  icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="10" rx="1.5" stroke="#E8836E" strokeWidth="1.4"/><path d="M2 5.5l7 5 7-5" stroke="#E8836E" strokeWidth="1.4" strokeLinejoin="round"/></svg>,
                  content: <a href="mailto:info@vicdigitalworks.com" className="text-sm transition-colors hover:underline" style={{ color: "#5a7a90" }}>info@vicdigitalworks.com</a>,
                },
              ].map(({ icon, content }, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(232,131,110,0.08)" }}>
                    {icon}
                  </div>
                  {content}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#E8836E"><path d="M7 1l1.8 3.6L13 5.3l-3 2.9.7 4.1L7 10.3l-3.7 2 .7-4.1-3-2.9 4.2-.7L7 1z" /></svg>
                ))}
              </div>
              <span className="text-sm" style={{ color: "#8A9BA8" }}>4.9 stars · 1,200+ restaurants</span>
            </div>
          </div>

          {/* Right — form */}
          <div className="reveal rounded-2xl p-8" style={{ background: "#F9F7F4", border: "1.5px solid rgba(27,58,82,0.07)" }}>
            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="text-5xl mb-4">👋</div>
                <h3 className="font-bold text-xl mb-2" style={{ color: "#1B3A52" }}>Got it — talk soon!</h3>
                <p className="text-sm" style={{ color: "#8A9BA8" }}>We usually reply within a few hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="font-bold text-lg" style={{ color: "#1B3A52" }}>Book a free walkthrough</h3>
                  <p className="text-sm mt-0.5" style={{ color: "#8A9BA8" }}>Free to set up · No lock-in · Local team</p>
                </div>
                {([
                  { key: "name", label: "Name", placeholder: "Your name", type: "text" },
                  { key: "email", label: "Email", placeholder: "your@email.com", type: "email" },
                  { key: "restaurant", label: "Restaurant", placeholder: "Name of your place", type: "text" },
                ] as const).map(({ key, label, placeholder, type }) => (
                  <div key={key}>
                    <label className="block text-xs font-semibold mb-1" style={{ color: "#1B3A52" }}>{label}</label>
                    <input
                      type={type}
                      required
                      placeholder={placeholder}
                      value={form[key]}
                      onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                      style={{ background: "#fff", border: "1.5px solid rgba(27,58,82,0.10)", color: "#1B3A52", transition: "border-color 0.2s" }}
                      onFocus={(e) => (e.target.style.borderColor = "#E8836E")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(27,58,82,0.10)")}
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: "#1B3A52" }}>Anything you want us to know?</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. busy weekends, 2 locations, just switched from Square..."
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none"
                    style={{ background: "#fff", border: "1.5px solid rgba(27,58,82,0.10)", color: "#1B3A52", transition: "border-color 0.2s" }}
                    onFocus={(e) => (e.target.style.borderColor = "#E8836E")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(27,58,82,0.10)")}
                  />
                </div>
                <button type="submit"
                  className="w-full py-3.5 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90 active:scale-95 cursor-pointer"
                  style={{ background: "#E8836E" }}>
                  Send →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: "#0d1f2d", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Logo + copyright */}
          <div className="flex items-center gap-4">
            <img src={logoImg} alt="VIC menu" className="h-7 w-auto brightness-0 invert" />
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>© 2026 VIC MENU. All rights reserved.</span>
          </div>
          {/* Nav links */}
          <div className="flex items-center gap-5">
            {["Pricing", "Contact Us", "Privacy Policy", "Terms of Use"].map((l) => (
              <a key={l} href="#" className="text-xs transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.45)" }}>{l}</a>
            ))}
          </div>
          {/* Contact + socials */}
          <div className="flex items-center gap-5">
            <a href="tel:+14035900406" className="flex items-center gap-1.5 text-xs transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.45)" }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 2.5C2 2.5 2.5 1 4 1c.5 0 1 .5 1.5 1.5S6 4 5.5 4.5c-.5.5 0 1 1 2s1.5 1.5 2 1c.5-.5 1.5-.5 2 0s1 1 1 1.5c0 1.5-1.5 2-1.5 2C7 11 1 5 2 2.5Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" /></svg>
              +1 403-590-0406
            </a>
            <a href="mailto:info@vicdigitalworks.com" className="flex items-center gap-1.5 text-xs transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.45)" }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="1" y="2.5" width="10" height="7" rx="1" stroke="currentColor" strokeWidth="1" /><path d="M1 3.5l5 3.5 5-3.5" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" /></svg>
              info@vicdigitalworks.com
            </a>
            <div className="flex items-center gap-3">
              {/* Facebook */}
              <a href="#" className="transition-opacity hover:opacity-100" style={{ color: "rgba(255,255,255,0.45)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
              </a>
              {/* Instagram */}
              <a href="#" className="transition-opacity hover:opacity-100" style={{ color: "rgba(255,255,255,0.45)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Onboarding / smoother switch ────────────────────────────────────────────
function OnboardingSection() {
  const steps = [
    { num: "01", title: "Discover", desc: "We learn your workflow and priorities." },
    { num: "02", title: "Set up", desc: "Your menu and tools are configured." },
    { num: "03", title: "Train", desc: "Your team learns with real support." },
    { num: "04", title: "Go live", desc: "Start serving with help close by.", highlight: true },
  ];
  const [visibleSteps, setVisibleSteps] = useState<boolean[]>([false, false, false, false]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        steps.forEach((_, i) => {
          setTimeout(() => setVisibleSteps((prev) => { const next = [...prev]; next[i] = true; return next; }), i * 180);
        });
        io.disconnect();
      }
    }, { threshold: 0.2 });
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="py-24" style={{ background: "#fff" }}>
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <div className="mb-14">
          <div className="reveal text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#E8836E" }}>
            A smoother switch
          </div>
          <h2 className="reveal text-4xl lg:text-5xl font-bold mb-5 leading-tight" style={{ color: "#1B3A52", letterSpacing: "-0.025em" }}>
            From first call to first order,{" "}
            <span style={{ fontFamily: "Lora, serif", fontStyle: "italic", color: "#E8836E" }}>we stay with you.</span>
          </h2>
          <p className="reveal text-lg max-w-lg" style={{ color: "#5a7a90" }}>
            Simple setup, menu support, and training shaped around how your restaurant already operates.
          </p>
        </div>

        {/* Step timeline */}
        <div ref={sectionRef} className="relative mb-12">
          {/* Animated connecting line */}
          <div className="absolute left-4 right-4 h-px hidden md:block"
            style={{ top: "20px", background: "rgba(27,58,82,0.08)" }} />
          <div className="absolute left-4 h-px hidden md:block"
            style={{
              top: "20px",
              background: "linear-gradient(90deg, #E8836E, #C85D47)",
              width: visibleSteps[3] ? "calc(100% - 32px)" : visibleSteps[2] ? "66%" : visibleSteps[1] ? "33%" : "0%",
              transition: "width 0.7s cubic-bezier(0.4,0,0.2,1)",
            }} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.num} className="relative"
                style={{
                  opacity: visibleSteps[i] ? 1 : 0,
                  transform: visibleSteps[i] ? "translateY(0)" : "translateY(20px)",
                  transition: `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`,
                }}>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold mb-4 relative z-10"
                  style={{
                    background: step.highlight ? "#E8836E" : "#fff",
                    color: step.highlight ? "#fff" : "#1B3A52",
                    border: step.highlight ? "none" : "2px solid rgba(27,58,82,0.15)",
                    boxShadow: step.highlight ? "0 6px 20px rgba(232,131,110,0.4)" : "0 2px 8px rgba(27,58,82,0.06)",
                    transform: visibleSteps[i] ? "scale(1)" : "scale(0.7)",
                    transition: `transform 0.4s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.18}s`,
                  }}
                >
                  {step.num}
                </div>
                <div className="font-semibold mb-1.5" style={{ color: step.highlight ? "#E8836E" : "#1B3A52", fontSize: "15px" }}>{step.title}</div>
                <div className="text-sm leading-relaxed" style={{ color: "#8A9BA8" }}>{step.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Calgary support card */}
        <div className="reveal flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-2xl p-6"
          style={{ background: "#EAF0F5" }}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm text-white flex-shrink-0"
              style={{ background: "#1B3A52" }}>
              YYC
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "#8A9BA8" }}>
                Support that feels close
              </div>
              <div className="font-semibold" style={{ color: "#1B3A52" }}>Calgary-based onboarding and help.</div>
            </div>
          </div>
          <a href="#demo"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all hover:scale-105"
            style={{ background: "#1B3A52", color: "#fff" }}>
            Book a demo
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "What does VIC Menu include?",
      a: "VIC Menu brings together restaurant POS, QR ordering, a website with online ordering, staff tools, guest feedback, loyalty, and business insights — all in one subscription.",
    },
    {
      q: "Can you help us move from another POS?",
      a: "Absolutely. Our onboarding team handles menu migration, hardware setup, and staff training. Most restaurants are live within a single business day.",
    },
    {
      q: "How does Smart Review work?",
      a: "After each table close, guests receive an automated feedback prompt. High ratings are directed to Google. Low scores go directly to management — before they go public.",
    },
    {
      q: "Is website and online ordering included?",
      a: "Yes. Every VIC Menu plan includes a fully branded restaurant website with integrated online ordering. No third-party commissions, no separate subscription.",
    },
  ];

  return (
    <section className="py-24" style={{ background: "#F9F7F4" }}>
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 items-start">
          <div className="lg:sticky lg:top-32">
            <img src={iconQA} alt="Q&A" className="w-24 h-auto mb-5 reveal" />
            <div className="reveal text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#E8836E" }}>
              Good questions
            </div>
            <h2 className="reveal text-4xl lg:text-5xl font-bold leading-tight" style={{ color: "#1B3A52", letterSpacing: "-0.025em" }}>
              Before you make the{" "}
              <span style={{ fontFamily: "Lora, serif", fontStyle: "italic", color: "#E8836E" }}>switch.</span>
            </h2>
          </div>

          <div className="reveal">
            {faqs.map((faq, i) => {
              const isOpen = openIdx === i;
              return (
                <div key={i} style={{ borderTop: "1px solid rgba(27,58,82,0.1)" }}>
                  <button
                    className="w-full flex items-center justify-between py-6 text-left gap-4"
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                  >
                    <span className="font-semibold text-base" style={{ color: "#1B3A52" }}>{faq.q}</span>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                      style={{
                        background: isOpen ? "#E8836E" : "rgba(232,131,110,0.12)",
                        transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 3v8M3 7h8" stroke={isOpen ? "#fff" : "#E8836E"} strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                  </button>
                  <div style={{
                    maxHeight: isOpen ? "180px" : "0px",
                    overflow: "hidden",
                    opacity: isOpen ? 1 : 0,
                    transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease",
                  }}>
                    <p className="pb-6 text-sm leading-relaxed" style={{ color: "#5a7a90" }}>{faq.a}</p>
                  </div>
                </div>
              );
            })}
            <div style={{ borderTop: "1px solid rgba(27,58,82,0.1)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
function ScrollRevealInit() { useReveal(); return null; }

function SiteIntro() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setVisible(false), reducedMotion ? 20 : 1450);
    return () => window.clearTimeout(timer);
  }, []);
  if (!visible) return null;
  return (
    <div className="site-intro" aria-hidden="true">
      <div className="site-intro-mark">
        <img src={logoImg} alt="" />
        <span className="site-intro-line" />
        <small>Restaurant service, connected.</small>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <SiteIntro />
      <ScrollRevealInit />
      <AnnouncementBar />
      <Nav />
      <Hero />
      <ProductTour />
      <PlatformShowcase />
      <FeatureCards />
      <OnboardingSection />
      <FAQ />
      <HandwrittenBreak text="And there's even more to love →" />
      <BeforeAfter />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
}
