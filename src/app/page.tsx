"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ArrowDown, Heart, BookOpen, Sparkles, Compass, Quote, Globe, Users, Mail,
  Flame, ShieldCheck, Play, Star, ChevronDown, Check
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Navbar, Footer } from "@/components/layout";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Section from "@/components/ui/Section";
import FloatingPrayerButton from "@/components/ui/FloatingPrayerButton";
import { useLanguage } from "@/context/LanguageContext";
import { useVisitorCount } from "@/hooks/useVisitorCount";

/* ─── Images ─── */
const IMAGES = {
  hero: "/hero-sunset.png",
  cinematicBreak: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=90&w=2400", // Cinematic mountain dusk
  journey: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=1200", // Epic valley path
};

/* ─── Mock Data ─── */
const PREVIEW_PRAYERS = [
  { id: "1", category: "Healing", text: "My mother was diagnosed last month. We are holding on to God's promise of healing. Please stand with us in prayer.", count: 247, time: "2m ago" },
  { id: "2", category: "Guidance", text: "I feel lost in my career and need the Holy Spirit to show me the way. Pray that I hear His voice clearly.", count: 89, time: "12m ago" },
  { id: "3", category: "Family", text: "My marriage is falling apart. We need a miracle of forgiveness and restoration. Jesus, please intervene.", count: 312, time: "45m ago" },
];

const FEATURES = [
  { title: "Prayer Wall", desc: "A global community lifting your burdens to God.", icon: Heart, href: "/pray", color: "from-white/20 to-transparent" },
  { title: "The Gospel", desc: "Experience the story that changes everything.", icon: Sparkles, href: "/gospel", color: "from-[#F6CF4B]/20 to-transparent" },
  { title: "Growth", desc: "Reading plans and devotionals for your walk.", icon: BookOpen, href: "/grow", color: "from-[#E5C07B]/20 to-transparent" },
  { title: "Impact", desc: "How your support reaches the ends of the earth.", icon: Globe, href: "/donate", color: "from-white/10 to-transparent" },
];

const TESTIMONIALS = [
  { name: "Sarah M.", location: "Texas, USA", text: "After years of searching, I finally found peace. This community helped me understand grace for the first time.", avatar: "S" },
  { name: "Daniel K.", location: "Nairobi, Kenya", text: "The prayer wall carried me through my hardest season. Knowing strangers were praying — it's powerful.", avatar: "D" },
];

/* ─── Components ─── */

function FloatingParticle({ x, y, size, duration, delay }: { x: string; y: string; size: number; duration: number; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none opacity-20 [background:radial-gradient(circle,rgba(246,207,75,0.15)_0%,transparent_70%)]"
      style={{
        left: x,
        top: y,
        width: `${size}px`,
        height: `${size}px`
      }}
      animate={{ y: [0, -60, 0], opacity: [0.1, 0.4, 0.1] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function LiveVisitorBadge() {
  const { t } = useLanguage();
  const count = useVisitorCount();
  if (count === 0) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md mb-8"
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F6CF4B] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F6CF4B]"></span>
      </span>
      <span className="text-[11px] font-bold tracking-[0.1em] text-white/50 uppercase font-[family-name:var(--font-inter)]">
        <span className="text-[#F6CF4B]">{count.toLocaleString()}</span> {t.hero.badge}
      </span>
    </motion.div>
  );
}

function VersePopup({ verse, onComplete }: { verse: string; onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.9 }}
      className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] bg-black/90 border border-[#F6CF4B]/20 rounded-2xl p-6 shadow-2xl backdrop-blur-xl text-center min-w-[320px]"
    >
      <Heart className="w-5 h-5 text-[#F6CF4B] mx-auto mb-3 fill-current" />
      <p className="text-[#F6CF4B] text-xs font-bold uppercase tracking-widest mb-2">A Promise for You</p>
      <p className="text-white/90 text-sm italic font-[family-name:var(--font-inter)] leading-relaxed">&ldquo;{verse}&rdquo;</p>
    </motion.div>
  );
}

/* ─── Main Page ─── */

export default function HomePage() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(heroScroll, [0, 0.7], [1, 0]);

  const [prayedStates, setPrayedStates] = useState<Record<string, boolean>>({});
  const [verse, setVerse] = useState<string | null>(null);

  const handlePray = (id: string) => {
    if (prayedStates[id]) return;
    setPrayedStates(s => ({ ...s, [id]: true }));
    setVerse("The Lord is close to the brokenhearted. — Psalm 34:18");
  };

  return (
    <>
      <Navbar />
      <main className="overflow-hidden bg-[#09090B]">

        {/* ═══════════════════════════
                    WORLD-CLASS HERO
                ═══════════════════════════ */}
        <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Atmospheric background */}
          <motion.div
            className="absolute inset-0 z-0"
            style={{ y: heroY }}
          >
            <div className="absolute inset-0 bg-[#09090B]" />
            <Image
              src={IMAGES.hero}
              alt="Sacred atmosphere"
              fill
              className="object-cover opacity-30 brightness-[0.6] scale-110"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]" />
            <div className="absolute inset-0 [background:radial-gradient(ellipse_80%_60%_at_50%_30%,rgba(246,207,75,0.06)_0%,transparent_70%)]" />

            {/* Particles */}
            <FloatingParticle x="10%" y="20%" size={300} duration={12} delay={0} />
            <FloatingParticle x="80%" y="15%" size={250} duration={15} delay={2} />
            <FloatingParticle x="60%" y="70%" size={350} duration={14} delay={1} />
            <FloatingParticle x="20%" y="65%" size={200} duration={13} delay={3} />

            {/* Star field */}
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-px h-px bg-white rounded-full"
                style={{
                  left: `${(i * 19 + 7) % 95}%`,
                  top: `${(i * 27 + 5) % 90}%`
                }}
                animate={{ opacity: [0.1, 0.4, 0.1] }}
                transition={{ duration: 4 + (i % 3), delay: i * 0.2, repeat: Infinity }}
              />
            ))}

            {/* Centered Cross Glow */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-96 bg-gradient-to-b from-transparent via-[#F6CF4B]/8 to-transparent" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-[1px] bg-gradient-to-r from-transparent via-[#F6CF4B]/8 to-transparent" />
          </motion.div>

          {/* Hero Content */}
          <motion.div
            className="max-w-5xl mx-auto px-6 relative z-10 text-center"
            style={{ opacity: heroOpacity }}
          >
            <LiveVisitorBadge />

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] font-bold text-white tracking-tight leading-[0.9] mb-8 font-[family-name:var(--font-playfair)]"
            >
              {t.hero.title_top} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#F6CF4B] to-[#F6CF4B]">{t.hero.title_bottom}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="text-white/60 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed mb-14 font-[family-name:var(--font-inter)]"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/gospel"
                className="group inline-flex items-center gap-3 h-16 px-12 bg-[#F6CF4B] text-black font-bold text-lg rounded-full hover:shadow-[0_0_60px_rgba(255,220,0,0.4)] hover:scale-105 active:scale-100 transition-all duration-300"
              >
                <Play className="w-5 h-5 fill-black" />
                {t.hero.btn_experience}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/pray"
                className="inline-flex items-center gap-2 h-16 px-10 border border-white/10 text-white/80 font-semibold text-lg rounded-full hover:border-white/30 hover:text-white hover:bg-white/[0.04] transition-all duration-300"
              >
                {t.hero.btn_pray}
              </Link>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="mt-20 flex justify-center opacity-20"
            >
              <ChevronDown className="w-8 h-8 text-white" />
            </motion.div>
          </motion.div>
        </section>

        {/* ═══════════════════════════
                    LIVE PRAYER WALL
                ═══════════════════════════ */}
        <Section className="py-24 bg-white/[0.01] border-y border-white/[0.04] relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,220,0,0.03),transparent_60%)]" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex items-center gap-2 mb-4">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F6CF4B] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F6CF4B]"></span>
                  </span>
                  <span className="text-[#F6CF4B] text-xs font-bold uppercase tracking-[0.25em]">Live Prayer Wall</span>
                </motion.div>
                <h2 className="text-4xl md:text-5xl text-white font-bold tracking-tight font-[family-name:var(--font-playfair)]">
                  You Are Not <span className="italic text-[#F6CF4B]">Alone</span>
                </h2>
              </div>
              <Link href="/pray" className="group text-[#F6CF4B] font-bold text-sm tracking-widest uppercase flex items-center gap-2">
                Enter the Wall <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {PREVIEW_PRAYERS.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.7 }}
                  className="group bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 hover:border-[#F6CF4B]/20 transition-all duration-500"
                >
                  <div className="flex justify-between items-center mb-6">
                    <span className="bg-[#F6CF4B]/10 text-[#F6CF4B] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">{p.category}</span>
                    <span className="text-white/30 text-xs">{p.time}</span>
                  </div>
                  <p className="text-white/70 italic leading-relaxed mb-8 flex-1 font-[family-name:var(--font-inter)]">&ldquo;{p.text}&rdquo;</p>
                  <button
                    onClick={() => handlePray(p.id)}
                    className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 font-bold text-sm ${prayedStates[p.id] ? "bg-[#F6CF4B] text-black" : "bg-white/[0.05] text-white/70 hover:bg-white/[0.1] border border-white/5"}`}
                  >
                    <Heart className={`w-4 h-4 ${prayedStates[p.id] ? "fill-black" : ""}`} />
                    {prayedStates[p.id] ? "I Prayed" : `Pray · ${p.count}`}
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        {/* ═══════════════════════════
                    PLATFORM MOMENT
                ═══════════════════════════ */}
        <Section className="py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16 px-4">
              <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-[#F6CF4B] text-xs font-bold uppercase tracking-[0.3em] mb-4">Experience the Platform</motion.p>
              <h2 className="text-4xl md:text-6xl text-white font-bold tracking-tight font-[family-name:var(--font-playfair)]">
                Everything for Your <br /><span className="italic text-white/30">Spiritual Journey</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {FEATURES.map((f, i) => (
                <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <Link href={f.href} className="group block p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06] hover:border-[#F6CF4B]/20 hover:bg-white/[0.04] transition-all duration-500 h-full">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                      <f.icon className="w-6 h-6 text-[#F6CF4B]" />
                    </div>
                    <h3 className="text-white font-bold text-xl mb-3 group-hover:text-[#F6CF4B] transition-colors">{f.title}</h3>
                    <p className="text-white/40 text-[15px] leading-relaxed font-[family-name:var(--font-inter)]">{f.desc}</p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        {/* ═══════════════════════════
                    GOSPEL CALLOUT
                ═══════════════════════════ */}
        <Section className="relative py-32 overflow-hidden border-t border-white/[0.04]">
          <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B] pointer-events-none z-0" />
          <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 text-center md:text-left"
            >
              <Quote className="w-10 h-10 text-[#F6CF4B]/30 mb-8 mx-auto md:mx-0" />
              <h2 className="text-4xl md:text-5xl text-white font-bold tracking-tight font-[family-name:var(--font-playfair)] mb-8 leading-tight">
                Who is Jesus... <br />
                <span className="italic text-[#F6CF4B]">To You?</span>
              </h2>
              <p className="text-white/60 text-xl leading-relaxed mb-10 font-[family-name:var(--font-inter)]">
                Beyond religion and tradition, there is a person who wants to know you. Discover the story that has defined history and can define your future.
              </p>
              <Link
                href="/gospel"
                className="group inline-flex items-center gap-3 h-16 px-10 bg-[#F6CF4B] text-black font-bold text-lg rounded-full hover:shadow-[0_0_50px_rgba(255,220,0,0.3)] hover:scale-105 transition-all duration-300"
              >
                Learn More
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-1 w-full relative aspect-square rounded-[3rem] overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.5)] group"
            >
              <Image
                src={IMAGES.journey}
                alt="Journey silhouette"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[0.5] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Link href="/gospel" className="w-20 h-20 bg-[#F6CF4B] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_40px_rgba(255,220,0,0.4)]">
                  <Play className="w-8 h-8 fill-black ml-1" />
                </Link>
              </div>
            </motion.div>
          </div>
        </Section>

        {/* ═══════════════════════════
                    IMPACT COUNTER
                ═══════════════════════════ */}
        <section className="py-20 border-y border-white/[0.04]">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Prayers Shared", val: "24,847" },
              { label: "Countries Reached", val: "142" },
              { label: "Lives Touched", val: "1.2M+" },
              { label: "Hours of Prayer", val: "UNENDING" },
            ].map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <p className="text-4xl md:text-5xl font-bold text-white mb-2 font-[family-name:var(--font-playfair)]">{s.val}</p>
                <p className="text-[#F6CF4B] text-[10px] font-bold uppercase tracking-[0.3em]">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════
                    FINAL MISSION CTA
                ═══════════════════════════ */}
        <Section className="py-32 relative overflow-hidden bg-white/[0.01]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,220,0,0.08) 0%,transparent_70%)]" />
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <Flame className="w-16 h-16 text-[#F6CF4B]/40 mx-auto mb-10" />
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight font-[family-name:var(--font-playfair)]">
              Our Mission is <span className="italic text-[#F6CF4B]">You</span>
            </h2>
            <p className="text-white/60 text-xl md:text-2xl leading-relaxed mb-14 font-[family-name:var(--font-inter)]">
              Everything we do is free. Every resource is a gift. Because the greatest gift of all was already given for you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/donate"
                className="group inline-flex items-center gap-3 h-16 px-12 bg-[#F6CF4B] text-black font-bold text-lg rounded-full hover:shadow-[0_0_60px_rgba(255,220,0,0.4)] hover:scale-105 transition-all duration-300"
              >
                <Heart className="w-5 h-5 fill-black" />
                Support the Work
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 h-16 px-10 border border-white/10 text-white/80 font-semibold text-lg rounded-full hover:bg-white/5 transition-all duration-300"
              >
                Our Story
              </Link>
            </div>
          </div>
        </Section>

      </main>
      <Footer />
      <FloatingPrayerButton />

      <AnimatePresence>
        {verse && <VersePopup verse={verse} onComplete={() => setVerse(null)} />}
      </AnimatePresence>
    </>
  );
}
