import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Phone, MessageCircle, Wrench, Cog, Zap, Disc, Battery, Droplet, Gauge,
  Bike, ShieldCheck, Clock, MapPin, Mail, Star, ChevronDown, Menu, X,
  ArrowRight, Sparkles, Cpu, CircleDot, Flame, Award, Users, ThumbsUp,
  ArrowUp, Send, CheckCircle2, Lightbulb, Fuel, Filter, Settings,
} from "lucide-react";
import { HeroScene, WheelScene } from "./Scene3D";

import heroBike from "@/assets/hero-bike.jpg";
import engineImg from "@/assets/engine.jpg";
import mechanicImg from "@/assets/mechanic.jpg";
import chainImg from "@/assets/chain.jpg";
import partsImg from "@/assets/parts.jpg";
import brakeImg from "@/assets/brake.jpg";
import wheelImg from "@/assets/wheel.jpg";

export const PHONE = "9676465793";
export const TEL = "tel:+919676465793";
export const WA_BASE = "https://wa.me/919676465793";
export const WA_HELLO = `${WA_BASE}?text=${encodeURIComponent("Hello Ramesh Bike Mechanic Shop, I would like to book a bike service.")}`;
export const EMAIL = "rr115237@gmail.com";
export const ADDRESS = "Kumarapuram, Pithapuram, Kakinada District, Andhra Pradesh, India";
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Ramesh Bike Mechanic Shop, " + ADDRESS)}`;

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "parts", label: "Spare Parts" },
  { id: "brands", label: "Brands" },
  { id: "why", label: "Why Us" },
  { id: "milestones", label: "Milestones" },
  { id: "process", label: "Process" },
  { id: "gallery", label: "Gallery" },
  { id: "faq", label: "FAQ" },
  { id: "booking", label: "Booking" },
  { id: "contact", label: "Contact" },
];

/* ============================================================
   Loading Screen
============================================================ */
export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const total = 1800;
    const tick = (t: number) => {
      const p = Math.min(100, ((t - start) / total) * 100);
      setProgress(p);
      if (p < 100) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 350);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);
  const angle = (progress / 100) * 260 - 130;
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(20px)" }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
    >
      <div className="grid-lines absolute inset-0 opacity-40" aria-hidden />
      <div className="relative flex flex-col items-center gap-8 px-6 text-center">
        <div className="relative h-56 w-56">
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <defs>
              <linearGradient id="lg" x1="0" x2="1">
                <stop offset="0" stopColor="#ff8a3a" />
                <stop offset="1" stopColor="#ff2f14" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="90" stroke="#2a2a2e" strokeWidth="4" fill="none" />
            <path
              d="M 20 130 A 90 90 0 1 1 180 130"
              stroke="url(#lg)"
              strokeWidth="6"
              fill="none"
              strokeDasharray="360"
              strokeDashoffset={360 - (progress / 100) * 260}
              strokeLinecap="round"
              style={{ filter: "drop-shadow(0 0 8px rgba(255,138,58,.6))" }}
            />
            <line
              x1="100" y1="100"
              x2={100 + Math.cos((angle * Math.PI) / 180) * 70}
              y2={100 + Math.sin((angle * Math.PI) / 180) * 70}
              stroke="#ff8a3a" strokeWidth="3" strokeLinecap="round"
            />
            <circle cx="100" cy="100" r="8" fill="#ff8a3a" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="mt-24 font-display text-3xl font-bold text-primary text-glow tabular-nums">
              {Math.round(progress)}
            </div>
          </div>
        </div>
        <div>
          <div className="font-display text-2xl font-bold tracking-widest text-foreground/90">
            RAMESH BIKE MECHANIC SHOP
          </div>
          <div className="mt-2 text-xs uppercase tracking-[0.4em] text-muted-foreground">
            Engine warming up…
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ============================================================
   Navbar
============================================================ */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "backdrop-blur-xl bg-background/70 border-b border-border" : "bg-transparent"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full ember-btn">
            <Flame className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm font-bold tracking-wider">RAMESH</span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Bike Mechanic</span>
          </div>
        </a>
        <nav className="hidden xl:flex items-center gap-1">
          {NAV_ITEMS.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="rounded-md px-3 py-2 text-xs font-medium uppercase tracking-wider text-muted-foreground transition hover:text-primary hover:bg-white/5">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={TEL} aria-label="Call now" className="hidden sm:inline-flex items-center gap-2 rounded-md border border-border bg-secondary/60 px-3 py-2 text-xs font-semibold uppercase tracking-wider hover:bg-secondary transition">
            <Phone className="h-4 w-4 text-primary" /> Call
          </a>
          <a href={WA_HELLO} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md ember-btn ember-btn-hover px-3 py-2 text-xs font-semibold uppercase tracking-wider">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          <button onClick={() => setOpen(true)} aria-label="Open menu" className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-secondary/60">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] xl:hidden bg-background/95 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between px-4 py-4 border-b border-border">
              <span className="font-display text-lg tracking-widest">MENU</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col p-4">
              {NAV_ITEMS.map((n, i) => (
                <motion.a
                  key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
                  className="border-b border-border/50 py-4 font-display text-lg uppercase tracking-widest text-foreground/90 hover:text-primary"
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ============================================================
   Hero
============================================================ */
export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  return (
    <section ref={ref} id="home" className="relative min-h-screen overflow-hidden">
      {/* backdrop image */}
      <div className="absolute inset-0">
        <img src={heroBike} alt="Premium motorcycle in dark workshop" width={1920} height={1200} className="h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
        <div className="grid-lines absolute inset-0 opacity-40" aria-hidden />
      </div>
      {/* 3D scene layer */}
      <div className="absolute inset-0 opacity-90">
        <HeroScene />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-4 pt-24 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-primary"
        >
          <Sparkles className="h-3 w-3" /> 20+ Years of Trusted Excellence
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <span className="block text-glow">RAMESH BIKE</span>
          <span className="block bg-gradient-to-r from-primary via-ember to-accent bg-clip-text text-transparent">
            MECHANIC SHOP
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg"
        >
          Complete repair, maintenance and genuine spare-parts solutions for all motorcycle brands in Pithapuram. Trusted precision, forged over two decades.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a href="#booking" className="ember-btn ember-btn-hover inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold uppercase tracking-wider">
            <Wrench className="h-4 w-4" /> Book a Service
          </a>
          <a href={TEL} className="inline-flex items-center gap-2 rounded-md border border-border bg-secondary/70 px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-secondary transition">
            <Phone className="h-4 w-4 text-primary" /> Call Now
          </a>
          <a href={WA_HELLO} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-emerald-600/40 bg-emerald-600/10 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-emerald-400 hover:bg-emerald-600/20 transition">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          <a href="#services" className="inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold uppercase tracking-wider text-foreground/80 hover:text-primary transition">
            View Services <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.4em] text-muted-foreground"
        >
          <span>Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ============================================================
   Section wrapper
============================================================ */
function SectionTitle({ eyebrow, title, kicker }: { eyebrow: string; title: ReactNode; kicker?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-primary">
        {eyebrow}
      </div>
      <h2 className="font-display text-4xl font-bold uppercase leading-tight tracking-tight sm:text-5xl">
        {title}
      </h2>
      {kicker && <p className="mt-4 text-muted-foreground">{kicker}</p>}
    </div>
  );
}

/* ============================================================
   About + counters
============================================================ */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0; const start = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref} className="tabular-nums">{n}{suffix}</span>;
}

export function About() {
  const stats = [
    { icon: Award, value: 20, suffix: "+", label: "Years Experience" },
    { icon: Bike, value: 16, suffix: "+", label: "Brands Serviced" },
    { icon: Wrench, value: 30, suffix: "+", label: "Services Offered" },
    { icon: Users, value: 100, suffix: "%", label: "Customer Focus" },
  ];
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle
          eyebrow="About the Shop"
          title={<>Two Decades of <span className="text-primary text-glow">Mechanical Precision</span></>}
        />
        <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl border border-border"
          >
            <img src={mechanicImg} alt="Mechanic repairing motorcycle" width={1200} height={900} loading="lazy" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-background via-transparent to-primary/20" />
            <div className="absolute bottom-4 left-4 rounded-lg border border-border bg-background/80 px-4 py-3 backdrop-blur">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Owner</div>
              <div className="font-display text-xl font-bold">Ramesh</div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <p className="text-lg leading-relaxed text-foreground/90">
              Ramesh Bike Mechanic Shop has been serving motorcycle owners for more than 20 years. With extensive practical experience, reliable diagnosis and professional repair skills, Ramesh provides complete service solutions for motorcycles of all brands.
            </p>
            <p className="mt-4 text-muted-foreground">
              The shop focuses on genuine parts, transparent service, affordable prices and fast delivery — treating every bike as a machine of precision, not just transport.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="panel rounded-xl p-5">
                  <s.icon className="mb-3 h-6 w-6 text-primary" />
                  <div className="font-display text-3xl font-bold text-glow">
                    <Counter to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Experience Story timeline
============================================================ */
export function ExperienceTimeline() {
  const steps = [
    "Beginning of the mechanic journey",
    "Years of hands-on practical experience",
    "Learning different motorcycle engines",
    "Working with all major brands",
    "Building long-term customer trust",
    "Supplying genuine spare parts",
    "Completing 20+ years of service",
    "Adopting modern repair methods",
  ];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-5xl px-4 lg:px-8">
        <SectionTitle eyebrow="Owner Story" title={<>The <span className="text-primary text-glow">Ramesh</span> Journey</>} />
        <div className="relative mt-16">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary via-accent to-transparent md:left-1/2" />
          <div className="space-y-10">
            {steps.map((s, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: left ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
                  className={`relative flex flex-col md:flex-row ${left ? "md:justify-start" : "md:justify-end"}`}
                >
                  <div className="ml-12 md:ml-0 md:w-5/12 panel rounded-xl p-5">
                    <div className="mb-1 text-xs uppercase tracking-widest text-primary">Stage {i + 1}</div>
                    <div className="font-display text-lg">{s}</div>
                  </div>
                  <div className="absolute left-4 top-4 -translate-x-1/2 md:left-1/2">
                    <div className="h-4 w-4 rounded-full ember-btn ring-4 ring-background" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Services (with category filter)
============================================================ */
type ServiceCat = "All" | "Engine" | "Electrical" | "Brakes" | "Wheels" | "Maintenance" | "Parts";
const SERVICES: { name: string; desc: string; cat: Exclude<ServiceCat, "All">; icon: any }[] = [
  { name: "Complete Bike Servicing", desc: "Full multi-point inspection and tune-up.", cat: "Maintenance", icon: Wrench },
  { name: "Engine Repair", desc: "Diagnosis and repair of engine issues.", cat: "Engine", icon: Cog },
  { name: "Engine Overhauling", desc: "Complete strip-down and rebuild.", cat: "Engine", icon: Cog },
  { name: "Engine Tuning", desc: "Restore power, smoothness and mileage.", cat: "Engine", icon: Gauge },
  { name: "Oil Change", desc: "Genuine engine oil replacement.", cat: "Maintenance", icon: Droplet },
  { name: "Brake Repair", desc: "Full brake diagnosis and service.", cat: "Brakes", icon: Disc },
  { name: "Brake Pad Replacement", desc: "Genuine pads, expert fitment.", cat: "Brakes", icon: Disc },
  { name: "Clutch Repair", desc: "Smooth shifting restored.", cat: "Engine", icon: Settings },
  { name: "Gearbox Repair", desc: "Transmission diagnosis and fix.", cat: "Engine", icon: Cog },
  { name: "Chain & Sprocket", desc: "Cleaning, lubrication, replacement.", cat: "Maintenance", icon: CircleDot },
  { name: "Wheel Alignment", desc: "Straight tracking, safe handling.", cat: "Wheels", icon: CircleDot },
  { name: "Wheel Balancing", desc: "Smooth ride at every speed.", cat: "Wheels", icon: CircleDot },
  { name: "Tyre Replacement", desc: "New tyres for all bike models.", cat: "Wheels", icon: CircleDot },
  { name: "Puncture Repair", desc: "Fast tube and tubeless repair.", cat: "Wheels", icon: CircleDot },
  { name: "Battery Testing", desc: "Load testing and health report.", cat: "Electrical", icon: Battery },
  { name: "Battery Replacement", desc: "Genuine batteries with warranty.", cat: "Electrical", icon: Battery },
  { name: "Electrical Repair", desc: "Wiring, fuses, connectors.", cat: "Electrical", icon: Zap },
  { name: "Headlight Repair", desc: "Bulbs, housing, alignment.", cat: "Electrical", icon: Lightbulb },
  { name: "Indicator Repair", desc: "Fault finding and replacement.", cat: "Electrical", icon: Lightbulb },
  { name: "Self-Start Repair", desc: "Starter motor and relay repair.", cat: "Electrical", icon: Zap },
  { name: "Suspension Repair", desc: "Fork and rear shock service.", cat: "Maintenance", icon: Settings },
  { name: "Shock Absorber", desc: "Rebuild or replacement.", cat: "Maintenance", icon: Settings },
  { name: "Carburettor Cleaning", desc: "Ultrasonic clean and re-jet.", cat: "Engine", icon: Fuel },
  { name: "Fuel Injection Diagnosis", desc: "EFI system health check.", cat: "Engine", icon: Fuel },
  { name: "Spark Plug Replacement", desc: "Genuine plugs, correct gap.", cat: "Engine", icon: Zap },
  { name: "Air Filter Cleaning", desc: "Improve airflow and mileage.", cat: "Maintenance", icon: Filter },
  { name: "Bike Washing", desc: "Foam wash and dry.", cat: "Maintenance", icon: Droplet },
  { name: "Bike Detailing", desc: "Deep clean and polish.", cat: "Maintenance", icon: Sparkles },
  { name: "General Inspection", desc: "Head-to-tail safety check.", cat: "Maintenance", icon: ShieldCheck },
  { name: "Breakdown Assistance", desc: "Local help when you need it.", cat: "Maintenance", icon: Phone },
  { name: "Regular Maintenance", desc: "Scheduled service plans.", cat: "Maintenance", icon: Clock },
  { name: "Genuine Parts Replacement", desc: "OEM and imported parts.", cat: "Parts", icon: Cog },
];

export function Services() {
  const [cat, setCat] = useState<ServiceCat>("All");
  const cats: ServiceCat[] = ["All", "Engine", "Electrical", "Brakes", "Wheels", "Maintenance", "Parts"];
  const filtered = cat === "All" ? SERVICES : SERVICES.filter((s) => s.cat === cat);
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle
          eyebrow="Services"
          title={<>Complete <span className="text-primary text-glow">Bike Care</span> Menu</>}
          kicker="Everything your motorcycle needs — from a five-minute puncture to a full engine overhaul."
        />
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button
              key={c} onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                cat === c ? "ember-btn text-white" : "border border-border bg-secondary/60 text-muted-foreground hover:text-foreground"
              }`}
            >{c}</button>
          ))}
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: (i % 8) * 0.03 }}
              className="panel group relative overflow-hidden rounded-xl p-5 transition hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-primary/10 blur-2xl transition group-hover:bg-primary/25" />
              <div className="relative">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg metal">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold leading-tight">{s.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                <a href="#booking" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-primary hover:underline">
                  Book service <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Spare parts
============================================================ */
const PARTS = [
  "Brake pads","Clutch plates","Chains","Sprockets","Spark plugs","Air filters","Oil filters","Batteries",
  "Bulbs","Bearings","Cables","Mirrors","Indicators","Engine components","Tyres","Tubes","Suspension parts","Electrical components",
];
export function SpareParts() {
  return (
    <section id="parts" className="relative py-24 lg:py-32 bg-gradient-to-b from-transparent via-secondary/20 to-transparent">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle
          eyebrow="Spare Parts"
          title={<>Genuine Parts. <span className="text-primary text-glow">Reliable Performance.</span></>}
          kicker="Different types of genuine and imported motorcycle parts, supplied for all popular models."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-border"
          >
            <img src={partsImg} alt="Genuine motorcycle spare parts on workbench" width={1200} height={900} loading="lazy" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          </motion.div>
          <div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {PARTS.map((p, i) => (
                <motion.div
                  key={p}
                  initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.02 }}
                  className="rounded-lg border border-border bg-secondary/40 px-3 py-2 text-sm hover:border-primary/50 hover:text-primary transition"
                >
                  <CheckCircle2 className="mr-1.5 inline h-3.5 w-3.5 text-primary" /> {p}
                </motion.div>
              ))}
            </div>
            <div className="mt-6 rounded-lg border border-yellow-600/30 bg-yellow-600/5 p-4 text-sm text-yellow-200/80">
              <strong className="text-yellow-300">Note:</strong> Part availability and pricing may vary depending on the motorcycle model. Contact the shop to confirm availability.
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={TEL} className="ember-btn ember-btn-hover inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold uppercase tracking-wider">
                <Phone className="h-4 w-4" /> Enquire Parts
              </a>
              <a href={WA_HELLO} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-emerald-600/40 bg-emerald-600/10 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-emerald-400">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Brands (marquee)
============================================================ */
const BRANDS = ["Hero","Honda","TVS","Bajaj","Yamaha","Suzuki","Royal Enfield","KTM","Jawa","Yezdi","Aprilia","Vespa","Kawasaki","BMW Motorrad","Ducati","Triumph"];
export function Brands() {
  return (
    <section id="brands" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Brands Serviced" title={<>All Major <span className="text-primary text-glow">Motorcycle Brands</span></>} kicker="We service motorcycles from every major brand. Contact us for your specific model." />
      </div>
      <div className="relative mt-12 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max" style={{ animation: "marquee 40s linear infinite" }}>
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <div key={i} className="mx-4 flex h-24 min-w-[220px] items-center justify-center rounded-xl border border-border bg-secondary/40 px-8">
              <span className="font-display text-2xl font-bold uppercase tracking-widest text-foreground/80">{b}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-2xl px-4 text-center text-xs text-muted-foreground">Brand names shown for identification only. We are not an authorized dealer of any brand unless stated.</p>
    </section>
  );
}

/* ============================================================
   Why Choose Us
============================================================ */
const REASONS = [
  { icon: Award, t: "20+ Years Experience", d: "Two decades of hands-on repair." },
  { icon: Cpu, t: "Skilled Diagnosis", d: "Practical, accurate fault-finding." },
  { icon: Bike, t: "All Brands Serviced", d: "Any make, any model." },
  { icon: ShieldCheck, t: "Genuine Spare Parts", d: "OEM and quality imports." },
  { icon: Clock, t: "Fast Repair", d: "Quick turnaround, no waiting games." },
  { icon: ThumbsUp, t: "Affordable Prices", d: "Fair, transparent pricing." },
  { icon: MessageCircle, t: "Clear Communication", d: "You know before we start." },
  { icon: Wrench, t: "Reliable Workmanship", d: "Done right, first time." },
];
export function WhyUs() {
  return (
    <section id="why" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Why Choose Us" title={<>Built on <span className="text-primary text-glow">Trust & Precision</span></>} />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.t}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="panel group relative overflow-hidden rounded-xl p-6 hover:-translate-y-1 hover:border-primary/50 transition"
            >
              <r.icon className="mb-4 h-8 w-8 text-primary transition group-hover:scale-110" />
              <h3 className="font-display text-lg font-semibold">{r.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{r.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Milestones — scroll road
============================================================ */
const MILESTONES = [
  "Started the motorcycle repair journey",
  "Built strong practical experience",
  "Mastered multiple bike brands",
  "Expanded into complete repair services",
  "Began supplying genuine spare parts",
  "Earned long-term customer trust",
  "Completed 20+ years of service",
  "Continuing with modern repair solutions",
];
export function Milestones() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bikeX = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section id="milestones" ref={ref} className="relative py-24 lg:py-32 bg-gradient-to-b from-transparent via-secondary/20 to-transparent">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Milestones" title={<>A <span className="text-primary text-glow">Journey</span> in Motion</>} />
        <div className="relative mt-16">
          <div className="relative h-1 w-full rounded-full bg-secondary">
            <motion.div style={{ scaleX: scrollYProgress }} className="absolute inset-y-0 left-0 origin-left rounded-full bg-gradient-to-r from-primary to-accent" />
          </div>
          <motion.div style={{ left: bikeX }} className="absolute -top-6 -translate-x-1/2">
            <div className="ember-btn flex h-10 w-10 items-center justify-center rounded-full shadow-lg">
              <Bike className="h-5 w-5 text-white" />
            </div>
          </motion.div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="panel rounded-xl p-5"
              >
                <div className="mb-2 font-display text-3xl font-bold text-primary text-glow">0{i + 1}</div>
                <div className="text-sm text-foreground/90">{m}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Process
============================================================ */
const PROCESS = [
  "Contact the Shop","Bring or Describe the Bike","Bike Inspection","Problem Diagnosis",
  "Repair Estimate","Customer Approval","Repair & Parts Replacement","Quality Check","Bike Delivery",
];
export function Process() {
  return (
    <section id="process" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Process" title={<>How We <span className="text-primary text-glow">Work</span></>} />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS.map((p, i) => (
            <motion.div
              key={p} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="panel relative overflow-hidden rounded-xl p-6"
            >
              <div className="absolute right-4 top-4 font-display text-5xl font-bold text-primary/20">0{i + 1}</div>
              <div className="relative">
                <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-md ember-btn">
                  <Wrench className="h-5 w-5 text-white" />
                </div>
                <div className="font-display text-lg">{p}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Interactive bike diagnosis
============================================================ */
const BIKE_PARTS = [
  { id: "engine", label: "Engine", symptoms: "Rough idle, low mileage, unusual noise.", causes: "Spark plug, carb / EFI, valve clearance.", inspect: "Compression test, spark check, plug inspection." },
  { id: "brakes", label: "Brakes", symptoms: "Weak stopping, squeal, vibration.", causes: "Worn pads, warped disc, air in line.", inspect: "Pad thickness, disc runout, fluid level." },
  { id: "chain", label: "Chain", symptoms: "Slack, noise, jerky pickup.", causes: "Chain stretch, sprocket wear, dry lube.", inspect: "Chain slack, sprocket teeth, lube condition." },
  { id: "tyres", label: "Tyres", symptoms: "Uneven wear, low grip, punctures.", causes: "Pressure, misalignment, age.", inspect: "Tread depth, sidewall, alignment." },
  { id: "battery", label: "Battery", symptoms: "Weak start, dim lights, self-start failure.", causes: "Aged cell, loose terminal, charging fault.", inspect: "Voltage, load test, charging output." },
  { id: "lights", label: "Lights", symptoms: "Bulb out, flicker, no indicator.", causes: "Bulb, fuse, wiring, switch.", inspect: "Bulb continuity, fuse, wiring harness." },
  { id: "suspension", label: "Suspension", symptoms: "Bouncy ride, oil leak, bottoming out.", causes: "Fork oil, seals, spring fatigue.", inspect: "Fork sag, seal leaks, shock damping." },
  { id: "exhaust", label: "Exhaust", symptoms: "Loud noise, smoke, backfire.", causes: "Silencer damage, air-fuel mix, gasket.", inspect: "Header, silencer packing, tuning." },
];
export function InteractiveBike() {
  const [sel, setSel] = useState(BIKE_PARTS[0]);
  return (
    <section className="relative py-24 lg:py-32 bg-gradient-to-b from-transparent via-secondary/20 to-transparent">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Diagnosis Tool" title={<>Interactive <span className="text-primary text-glow">Bike Check</span></>} kicker="Select a part to see common symptoms and inspection guidance. Physical inspection is required for accurate diagnosis." />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.2fr] items-center">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-border">
            <img src={heroBike} alt="Motorcycle diagnosis diagram" width={1200} height={1200} loading="lazy" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-background/40" />
            <div className="absolute inset-0 grid grid-cols-2 gap-2 p-3 sm:grid-cols-4">
              {BIKE_PARTS.map((p) => (
                <button
                  key={p.id} onClick={() => setSel(p)}
                  className={`rounded-lg border px-2 py-1.5 text-xs font-semibold uppercase tracking-wider backdrop-blur transition ${
                    sel.id === p.id ? "border-primary bg-primary text-white" : "border-border/60 bg-background/60 hover:border-primary/70 hover:text-primary"
                  }`}
                >{p.label}</button>
              ))}
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={sel.id}
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="panel rounded-2xl p-6"
            >
              <div className="mb-2 text-xs uppercase tracking-widest text-primary">Selected</div>
              <h3 className="font-display text-3xl font-bold">{sel.label}</h3>
              <div className="mt-6 space-y-4 text-sm">
                <Row label="Common symptoms" value={sel.symptoms} />
                <Row label="Possible reasons" value={sel.causes} />
                <Row label="Recommended inspection" value={sel.inspect} />
              </div>
              <a href="#booking" className="mt-6 inline-flex items-center gap-2 rounded-md ember-btn ember-btn-hover px-4 py-2 text-sm font-semibold uppercase tracking-wider">
                Book service <ArrowRight className="h-4 w-4" />
              </a>
              <p className="mt-4 text-xs text-muted-foreground">This tool provides general guidance only.</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-1 text-foreground/90">{value}</div>
    </div>
  );
}

/* ============================================================
   Estimator
============================================================ */
export function Estimator() {
  const [bike, setBike] = useState("Commuter (100-150cc)");
  const [type, setType] = useState("General Service");
  const [repair, setRepair] = useState("Minor");
  const [parts, setParts] = useState("Not sure");
  const message = `Hello, I need a service estimate.\nBike: ${bike}\nService: ${type}\nRepair: ${repair}\nParts: ${parts}`;
  const wa = `${WA_BASE}?text=${encodeURIComponent(message)}`;
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <SectionTitle eyebrow="Price Estimate" title={<>Get a <span className="text-primary text-glow">Quick Estimate</span></>} />
        <div className="mt-10 panel rounded-2xl p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <Select label="Bike type" value={bike} onChange={setBike} options={["Commuter (100-150cc)","Premium (150-250cc)","Sports/Cruiser (250cc+)","Scooter"]} />
            <Select label="Service category" value={type} onChange={setType} options={["General Service","Engine","Electrical","Brakes","Wheels","Detailing"]} />
            <Select label="Repair type" value={repair} onChange={setRepair} options={["Minor","Moderate","Major / Overhaul"]} />
            <Select label="Spare parts required" value={parts} onChange={setParts} options={["Not sure","No","Yes — few","Yes — major parts"]} />
          </div>
          <div className="mt-6 rounded-lg border border-yellow-600/30 bg-yellow-600/5 p-4 text-sm text-yellow-200/80">
            Final pricing depends on the motorcycle model, problem condition and required spare parts. Contact the shop for an accurate estimate.
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href={wa} target="_blank" rel="noreferrer" className="ember-btn ember-btn-hover inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold uppercase tracking-wider">
              <MessageCircle className="h-4 w-4" /> Get Estimate on WhatsApp
            </a>
            <a href={TEL} className="inline-flex items-center gap-2 rounded-md border border-border bg-secondary/60 px-5 py-2.5 text-sm font-semibold uppercase tracking-wider">
              <Phone className="h-4 w-4 text-primary" /> Call Shop
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-md border border-border bg-input px-3 py-2.5 text-sm focus:border-primary focus:outline-none">
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

/* ============================================================
   Gallery
============================================================ */
const GALLERY = [
  { src: heroBike, alt: "Premium motorcycle in dark workshop", span: "row-span-2" },
  { src: engineImg, alt: "Motorcycle engine close-up", span: "" },
  { src: mechanicImg, alt: "Mechanic repairing bike", span: "" },
  { src: chainImg, alt: "Chain and sprocket close-up", span: "row-span-2" },
  { src: brakeImg, alt: "Brake disc close-up", span: "" },
  { src: wheelImg, alt: "Alloy wheel close-up", span: "" },
  { src: partsImg, alt: "Genuine spare parts", span: "col-span-2" },
];
export function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  return (
    <section id="gallery" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Gallery" title={<>Inside the <span className="text-primary text-glow">Workshop</span></>} />
        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {GALLERY.map((g, i) => (
            <motion.button
              key={i} onClick={() => setLightbox(g.src)}
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className={`group relative overflow-hidden rounded-xl border border-border ${g.span}`}
            >
              <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-transparent opacity-0 group-hover:opacity-100 transition" />
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-background/95 p-4 backdrop-blur"
          >
            <img src={lightbox} alt="Gallery preview" className="max-h-[90vh] max-w-full rounded-lg" />
            <button aria-label="Close" className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background/80">
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ============================================================
   Testimonials (marked placeholders)
============================================================ */
export function Testimonials() {
  const items = Array.from({ length: 6 }).map((_, i) => ({
    name: `Customer name ${i + 1}`,
    bike: "Bike model placeholder",
    review: "Customer review will be added here.",
    rating: 5,
  }));
  return (
    <section className="relative py-24 bg-gradient-to-b from-transparent via-secondary/20 to-transparent">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Testimonials" title={<>What Customers <span className="text-primary text-glow">Say</span></>} kicker="Placeholder cards — replace with real reviews as they come in." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="panel rounded-xl p-6">
              <div className="mb-3 flex gap-0.5">
                {[...Array(t.rating)].map((_, k) => <Star key={k} className="h-4 w-4 fill-primary text-primary" />)}
              </div>
              <p className="text-sm text-foreground/90">"{t.review}"</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full metal font-display font-bold">{t.name[0]}</div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.bike}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FAQ
============================================================ */
const FAQS = [
  ["Which bike brands do you service?", "We service all major motorcycle brands — Hero, Honda, TVS, Bajaj, Yamaha, Suzuki, Royal Enfield, KTM and more. Contact us for your specific model."],
  ["Do you provide complete engine repair?", "Yes. From tuning and carb cleaning to full engine overhauling, we handle it all."],
  ["Are genuine spare parts available?", "Yes, we supply genuine and imported parts. Availability may vary by model — please contact the shop to confirm."],
  ["Do I need to book before visiting?", "Walk-ins are welcome, but booking helps us reserve time for your bike and reduces waiting."],
  ["How long does a general service take?", "Most general services are completed the same day. Larger jobs will be estimated in advance."],
  ["Can I contact the shop through WhatsApp?", "Yes — WhatsApp us on 9676465793 anytime and we'll respond as soon as possible."],
  ["Do you repair older motorcycle models?", "Yes, older models are welcome. We have extensive experience across generations."],
  ["Do you provide electrical repairs?", "Yes — batteries, wiring, self-start, lights and indicators are all handled."],
  ["Is the final price confirmed before repair?", "Yes. We inspect first, share the estimate, and only proceed after your approval."],
  ["Where is the shop located?", "Kumarapuram, Pithapuram, Kakinada District, Andhra Pradesh."],
];
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <SectionTitle eyebrow="FAQ" title={<>Frequently <span className="text-primary text-glow">Asked</span></>} />
        <div className="mt-10 space-y-2">
          {FAQS.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q} className="panel overflow-hidden rounded-xl">
                <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left">
                  <span className="font-display text-base font-semibold">{q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-primary transition ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                      <div className="px-5 pb-5 text-sm text-muted-foreground">{a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Booking form → WhatsApp
============================================================ */
export function Booking() {
  const [f, setF] = useState({
    name: "", phone: "", whatsapp: "", brand: "", model: "", reg: "",
    service: "General Service", problem: "", date: "", time: "", pickup: "No", address: "", note: "",
  });
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState("");
  const update = (k: keyof typeof f) => (e: any) => setF({ ...f, [k]: e.target.value });

  const message = `Hello Ramesh Bike Mechanic Shop,

I would like to book a bike service.

Name: ${f.name}
Phone: ${f.phone}
WhatsApp: ${f.whatsapp || f.phone}
Bike Brand: ${f.brand}
Bike Model: ${f.model}
Registration Number: ${f.reg}
Required Service: ${f.service}
Problem: ${f.problem}
Preferred Date: ${f.date}
Preferred Time: ${f.time}
Pickup Required: ${f.pickup}
Address: ${f.address}
Note: ${f.note}`;

  const validate = () => {
    if (!f.name.trim()) return "Please enter your name.";
    if (!/^\+?\d[\d\s-]{7,}$/.test(f.phone.trim())) return "Please enter a valid phone number.";
    if (!f.brand.trim() || !f.model.trim()) return "Please enter bike brand and model.";
    if (!f.problem.trim()) return "Please describe the issue briefly.";
    return "";
  };
  const onPreview = (e: any) => { e.preventDefault(); const err = validate(); setError(err); if (!err) setPreview(true); };
  const wa = `${WA_BASE}?text=${encodeURIComponent(message)}`;

  return (
    <section id="booking" className="relative py-24 lg:py-32 bg-gradient-to-b from-transparent via-secondary/20 to-transparent">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <SectionTitle eyebrow="Booking" title={<>Book Your <span className="text-primary text-glow">Service</span></>} kicker="Fill in your details — we'll open WhatsApp with a formatted booking message." />
        <form onSubmit={onPreview} className="mt-10 panel rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Full Name *" value={f.name} onChange={update("name")} placeholder="Your name" />
            <Input label="Phone *" value={f.phone} onChange={update("phone")} placeholder="Mobile number" type="tel" />
            <Input label="WhatsApp Number" value={f.whatsapp} onChange={update("whatsapp")} placeholder="If different" type="tel" />
            <Input label="Bike Brand *" value={f.brand} onChange={update("brand")} placeholder="e.g. Honda" />
            <Input label="Bike Model *" value={f.model} onChange={update("model")} placeholder="e.g. Shine 125" />
            <Input label="Registration Number" value={f.reg} onChange={update("reg")} placeholder="AP__ __ ____" />
            <Select label="Service Type" value={f.service} onChange={(v) => setF({ ...f, service: v })} options={["General Service","Engine Repair","Electrical","Brakes","Wheels/Tyres","Detailing","Other"]} />
            <Input label="Preferred Date" value={f.date} onChange={update("date")} type="date" />
            <Input label="Preferred Time" value={f.time} onChange={update("time")} type="time" />
            <Select label="Pickup Required" value={f.pickup} onChange={(v) => setF({ ...f, pickup: v })} options={["No","Yes"]} />
          </div>
          <TextArea label="Describe the Problem *" value={f.problem} onChange={update("problem")} placeholder="What's the issue?" />
          <TextArea label="Address (if pickup)" value={f.address} onChange={update("address")} placeholder="Full address for pickup" />
          <TextArea label="Additional message" value={f.note} onChange={update("note")} placeholder="Anything else?" />
          {error && <div className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive-foreground">{error}</div>}
          <div className="flex flex-wrap gap-2">
            <button type="submit" className="ember-btn ember-btn-hover inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold uppercase tracking-wider">
              <Send className="h-4 w-4" /> Preview & Send
            </button>
          </div>
        </form>
      </div>
      <AnimatePresence>
        {preview && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] flex items-center justify-center bg-background/90 p-4 backdrop-blur" onClick={() => setPreview(false)}>
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95 }} onClick={(e) => e.stopPropagation()} className="panel w-full max-w-lg rounded-2xl p-6">
              <h3 className="font-display text-xl font-bold">Confirm your booking</h3>
              <pre className="mt-4 max-h-64 overflow-auto whitespace-pre-wrap rounded-md border border-border bg-input p-4 text-xs">{message}</pre>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={wa} target="_blank" rel="noreferrer" className="ember-btn ember-btn-hover inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold uppercase tracking-wider">
                  <MessageCircle className="h-4 w-4" /> Send on WhatsApp
                </a>
                <button onClick={() => setPreview(false)} className="rounded-md border border-border bg-secondary px-4 py-2 text-sm font-semibold uppercase tracking-wider">Edit</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
function Input({ label, ...p }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      <input {...p} className="w-full rounded-md border border-border bg-input px-3 py-2.5 text-sm focus:border-primary focus:outline-none" />
    </label>
  );
}
function TextArea({ label, ...p }: { label: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      <textarea rows={3} {...p} className="w-full rounded-md border border-border bg-input px-3 py-2.5 text-sm focus:border-primary focus:outline-none" />
    </label>
  );
}

/* ============================================================
   Emergency + Contact
============================================================ */
export function Emergency() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="panel relative overflow-hidden rounded-2xl p-8 sm:p-12">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.4em] text-primary">Breakdown?</div>
              <h3 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Bike Problem? Contact Us Now.</h3>
              <p className="mt-2 text-sm text-muted-foreground">Call or WhatsApp us — we'll help you get moving.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href={TEL} className="ember-btn ember-btn-hover inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold uppercase tracking-wider"><Phone className="h-4 w-4" /> Call Now</a>
              <a href={WA_HELLO} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-emerald-600/40 bg-emerald-600/10 px-5 py-3 text-sm font-semibold uppercase tracking-wider text-emerald-400"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border bg-secondary/60 px-5 py-3 text-sm font-semibold uppercase tracking-wider"><MapPin className="h-4 w-4 text-primary" /> Directions</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => { await navigator.clipboard.writeText(ADDRESS); setCopied(true); setTimeout(() => setCopied(false), 1500); };
  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Contact" title={<>Visit or <span className="text-primary text-glow">Reach Out</span></>} />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="panel rounded-2xl p-6 sm:p-8">
            <div className="space-y-5">
              <ContactRow icon={Bike} label="Shop" value="Ramesh Bike Mechanic Shop" />
              <ContactRow icon={Users} label="Owner" value="Ramesh" />
              <ContactRow icon={Phone} label="Phone" value={PHONE} href={TEL} />
              <ContactRow icon={MessageCircle} label="WhatsApp" value={PHONE} href={WA_HELLO} />
              <ContactRow icon={Mail} label="Email" value={EMAIL} href={`mailto:${EMAIL}`} />
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-md metal"><MapPin className="h-5 w-5 text-primary" /></div>
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Address</div>
                  <div className="text-sm">{ADDRESS}</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button onClick={copy} className="rounded-md border border-border bg-secondary px-3 py-1.5 text-xs font-semibold uppercase tracking-wider">{copied ? "Copied" : "Copy address"}</button>
                    <a href={MAPS_URL} target="_blank" rel="noreferrer" className="ember-btn ember-btn-hover rounded-md px-3 py-1.5 text-xs font-semibold uppercase tracking-wider">Get Directions</a>
                  </div>
                </div>
              </div>
              <ContactRow icon={Clock} label="Hours" value="Contact the shop to confirm today's working hours." />
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border">
            <iframe
              title="Map — Ramesh Bike Mechanic Shop"
              src={`https://www.google.com/maps?q=${encodeURIComponent("Kumarapuram, Pithapuram, Kakinada, Andhra Pradesh")}&output=embed`}
              width="100%" height="100%" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              className="min-h-[400px] w-full grayscale-[.4]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
function ContactRow({ icon: Icon, label, value, href }: { icon: any; label: string; value: string; href?: string }) {
  const inner = (
    <>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md metal"><Icon className="h-5 w-5 text-primary" /></div>
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
        <div className="text-sm">{value}</div>
      </div>
    </>
  );
  return href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center gap-3 hover:text-primary transition">{inner}</a> : <div className="flex items-center gap-3">{inner}</div>;
}

/* ============================================================
   Footer
============================================================ */
export function Footer() {
  return (
    <footer className="relative border-t border-border bg-background/60 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full ember-btn"><Flame className="h-5 w-5 text-white" /></div>
              <div className="font-display text-lg font-bold tracking-wider">RAMESH</div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Complete motorcycle repair and genuine spare parts in Pithapuram. Trusted for 20+ years.</p>
          </div>
          <div>
            <div className="mb-3 font-display text-sm uppercase tracking-widest text-primary">Explore</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {NAV_ITEMS.slice(0, 7).map((n) => <li key={n.id}><a href={`#${n.id}`} className="hover:text-primary">{n.label}</a></li>)}
            </ul>
          </div>
          <div>
            <div className="mb-3 font-display text-sm uppercase tracking-widest text-primary">Services</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Engine Repair</li><li>Brakes & Wheels</li><li>Electrical</li><li>Spare Parts</li><li>Detailing</li>
            </ul>
          </div>
          <div>
            <div className="mb-3 font-display text-sm uppercase tracking-widest text-primary">Contact</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href={TEL} className="hover:text-primary">📞 {PHONE}</a></li>
              <li><a href={WA_HELLO} target="_blank" rel="noreferrer" className="hover:text-primary">💬 WhatsApp</a></li>
              <li><a href={`mailto:${EMAIL}`} className="hover:text-primary">✉ {EMAIL}</a></li>
              <li>📍 {ADDRESS}</li>
              <li className="text-xs">Contact the shop to confirm today's working hours.</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <div>© {new Date().getFullYear()} Ramesh Bike Mechanic Shop. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   Floating action buttons + scroll progress
============================================================ */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-gradient-to-r from-primary via-ember to-accent" />;
}

export function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", on); return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2">
      <a href={WA_HELLO} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 shadow-lg shadow-emerald-600/40 hover:scale-110 transition">
        <MessageCircle className="h-5 w-5 text-white" />
      </a>
      <a href={TEL} aria-label="Call" className="flex h-12 w-12 items-center justify-center rounded-full ember-btn shadow-lg hover:scale-110 transition">
        <Phone className="h-5 w-5 text-white" />
      </a>
      <a href="#booking" aria-label="Book" className="hidden sm:flex h-12 w-12 items-center justify-center rounded-full border border-border bg-secondary shadow-lg hover:scale-110 transition">
        <Wrench className="h-5 w-5 text-primary" />
      </a>
      {show && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll to top" className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-secondary shadow-lg hover:scale-110 transition">
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}

/* ============================================================
   Wheel showcase (decorative)
============================================================ */
export function WheelShowcase() {
  return (
    <section className="relative py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2 lg:px-8">
        <div className="relative h-[420px] rounded-2xl border border-border overflow-hidden panel">
          <WheelScene />
        </div>
        <div className="flex flex-col justify-center">
          <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Precision Wheelwork</div>
          <h3 className="font-display text-3xl font-bold sm:text-4xl">Alignment, balancing & tyre expertise.</h3>
          <p className="mt-4 text-muted-foreground">From tubeless punctures to full tyre replacement, alloys balanced to millimetre precision — because your grip is your life.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href="#booking" className="ember-btn ember-btn-hover inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold uppercase tracking-wider">
              <Wrench className="h-4 w-4" /> Book Wheel Service
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
