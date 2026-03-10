"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring, useMotionValue, MotionValue } from "framer-motion";
import {
    ArrowRight, ChevronDown, Heart, Sparkles,
    BookOpen, Flame, Globe, Users, Play, Shield
} from "lucide-react";
import Image from "next/image";
import { Navbar, Footer } from "@/components/layout";
import { useLanguage } from "@/context/LanguageContext";
import "./gospel.css";

// Simple deterministic PRNG to avoid React hydration mismatches on client renders
function prng(seed: number) {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/* ═══════════════════════════════════════════
   SCROLL-DRIVEN 3D TEXT REVEAL
   ═══════════════════════════════════════════ */
function ScrollRevealText({ text, progress, className = "" }: { text: string; progress: MotionValue<number>; className?: string }) {
    const words = text.split(" ");
    return (
        <span className={className} style={{ perspective: "1000px" }}>
            {words.map((word, i) => {
                const start = i / words.length;
                const end = (i + 1) / words.length;
                return <ScrollWord key={i} word={word} progress={progress} range={[start, end]} />;
            })}
        </span>
    );
}

function ScrollWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
    const opacity = useTransform(progress, [range[0], range[1]], [0.1, 1]);
    const rotateX = useTransform(progress, [range[0], range[1]], [90, 0]);
    const yValue = useTransform(progress, [range[0], range[1]], [20, 0]);
    const blurObj = useTransform(progress, [range[0], range[1]], [10, 0]);

    // Use a motion template to build the filter string
    const filter = useTransform(blurObj, (val) => `blur(${val}px)`);

    return (
        <motion.span
            className="gospel-word inline-block"
            style={{
                opacity,
                y: yValue,
                rotateX,
                filter,
                transformStyle: "preserve-3d",
                transformOrigin: "bottom"
            }}
        >
            {word}{" "}
        </motion.span>
    );
}

/* ═══════════════════════════════════════════
   3D AMBIENT PARTICLES
   ═══════════════════════════════════════════ */
function DivineParticles() {
    const particles = Array.from({ length: 40 });
    return (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" style={{ perspective: "1000px" }}>
            {particles.map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full bg-[#F6CF4B] blur-[2px]"
                    initial={{
                        x: prng(i) * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                        y: prng(i + 40) * (typeof window !== 'undefined' ? window.innerHeight : 1000) + 1000,
                        opacity: 0,
                        scale: prng(i + 80) * 2,
                    }}
                    animate={{
                        y: [null, -100],
                        opacity: [0, 0.4, 0],
                        scale: [null, prng(i + 120) * 3],
                    }}
                    transition={{
                        duration: 10 + prng(i + 160) * 20,
                        repeat: Infinity,
                        ease: "linear",
                        delay: prng(i + 200) * 10,
                    }}
                />
            ))}
        </div>
    );
}

/* ═══════════════════════════════════════════
   3D TILT TRACT
   ═══════════════════════════════════════════ */
function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className={className}
        >
            <div style={{ transform: "translateZ(40px)" }} className="h-full w-full">
                {children}
            </div>
        </motion.div>
    );
}

/* ═══════════════════════════════════════════
   MAIN PAGE — CLEAN EDITORIAL SPRINT
   ═══════════════════════════════════════════ */
const SCENE_IMGS = {
    hero: "/brain/466c592a-47e1-4d38-ab50-2754c1e87ae5/gospel_resurrection_light_1771708491444.png",
    brokenness: "/brain/466c592a-47e1-4d38-ab50-2754c1e87ae5/gospel_brokenness_deep_1771858979161.png",
    sacrifice: "/brain/466c592a-47e1-4d38-ab50-2754c1e87ae5/gospel_cross_sunset_1771708523430.png",
    victory: "/brain/466c592a-47e1-4d38-ab50-2754c1e87ae5/gospel_empty_tomb_1771708584766.png",
    resurrection: "/brain/466c592a-47e1-4d38-ab50-2754c1e87ae5/gospel_risen_christ_1771708705357.png",
    testimony: "/brain/466c592a-47e1-4d38-ab50-2754c1e87ae5/sacred_atmosphere_bg_1771679453551.png",
    invitation: "/brain/466c592a-47e1-4d38-ab50-2754c1e87ae5/sacred_history_bg_1771679394279.png"
};

export default function GospelPage() {
    const { t, language } = useLanguage();
    const isRTL = language === "ar" || language === "fa" || language === "ur";

    const localizedTestimonies = [
        {
            name: language === 'ar' ? "فاطمة" : (language === 'fa' ? "فاطمه" : (language === 'ur' ? "فاطمہ" : "Fatimah")),
            location: language === 'ar' ? "المغرب" : (language === 'fa' ? "مراکش" : (language === 'ur' ? "مراکش" : "Morocco")),
            text: t.gospel.sections.fall_poetic
        },
        {
            name: "Michael",
            location: language === 'ar' ? "الولايات المتحدة" : (language === 'fa' ? "آمریکا" : (language === 'ur' ? "امریکہ" : "USA")),
            text: language === 'en'
                ? "I was a scientist, an atheist. I argued against faith for years. Then I read the Gospels seriously. I couldn't explain the peace that started to flood my heart when I simply asked, 'If you are real, show me.' He did."
                : (language === 'ar'
                    ? "لقد كنت عالماً، ملحداً. جادلت ضد الإيمان لسنوات. ثم قرأت الأناجيل بجدية. لم أستطع تفسير السلام الذي بدأ يغمر قلبي عندما سألت ببساطة: 'إذا كنت حقيقياً، أرني.' ففعل."
                    : (language === 'fa'
                        ? "من یک دانشمند و ملحد بودم. سال‌ها علیه ایمان استدلال می‌کردم. سپس اناجیل را به طور جدی خواندم. نمی‌توانستم آرامشی را که با یک سوال ساده در قلبم جاری شد، توضیح دهم. او نشان داد."
                        : "میں ایک سائنسدان اور ملحد تھا۔ میں نے سالوں تک ایمان کے خلاف بحث کی۔ پھر میں نے سنجیدگی سے اناجیل کا مطالعہ کیا۔ میں اس سکون کی وضاحت نہیں کر سکا جو میرے دل میں اس وقت بھر گیا جب میں نے صرف اتنا پوچھا، 'اگر آپ سچے ہیں تو مجھے دکھائیں'۔"))
        }
    ];

    const ABC_STEPS = [
        { letter: language === "ar" ? "أ" : (language === "fa" ? "الف" : (language === "ur" ? "الف" : "A")), title: t.gospel.abc_steps.a_title, desc: t.gospel.abc_steps.a_desc },
        { letter: language === "ar" ? "ب" : (language === "fa" ? "ب" : (language === "ur" ? "ب" : "B")), title: t.gospel.abc_steps.b_title, desc: t.gospel.abc_steps.b_desc },
        { letter: language === "ar" ? "ت" : (language === "fa" ? "ت" : (language === "ur" ? "ج" : "C")), title: t.gospel.abc_steps.c_title, desc: t.gospel.abc_steps.c_desc },
    ];

    const WHATS_NEXT = [
        { icon: Heart, title: t.gospel.whats_next_items.prayer_wall_title, desc: t.gospel.whats_next_items.prayer_wall_desc, href: "/pray" },
        { icon: Users, title: t.gospel.whats_next_items.grow_daily_title, desc: t.gospel.whats_next_items.grow_daily_desc, href: "/grow" },
        { icon: BookOpen, title: t.gospel.whats_next_items.sacred_library_title, desc: t.gospel.whats_next_items.sacred_library_desc, href: "/resources" },
    ];

    const pageRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress: pageProgress } = useScroll({ target: pageRef });

    /* ─── 3D MOUSE PARALLAX TRACKING ─── */
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // Normalize mouse position from -1 to 1 based on screen size
            setMousePos({
                x: (e.clientX / window.innerWidth - 0.5) * 2,
                y: (e.clientY / window.innerHeight - 0.5) * 2
            });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    // Smooth physics springs for the mouse parallax
    const smoothMouseX = useTransform(useSpring(mousePos.x, { stiffness: 50, damping: 20 }), (x) => x);
    const smoothMouseY = useTransform(useSpring(mousePos.y, { stiffness: 50, damping: 20 }), (y) => y);

    const scene1Ref = useRef<HTMLDivElement>(null);
    const scene2Ref = useRef<HTMLDivElement>(null);
    const scene3Ref = useRef<HTMLDivElement>(null);
    const scene4Ref = useRef<HTMLDivElement>(null);
    const reflectionRef = useRef<HTMLDivElement>(null);
    const invitationRef = useRef<HTMLDivElement>(null);

    /* Scene 1: Brokenness */
    const { scrollYProgress: s1Progress } = useScroll({ target: scene1Ref, offset: ["start start", "end end"] });
    const s1Opacity = useTransform(s1Progress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
    const s1TextProgress = useTransform(s1Progress, [0.1, 0.6], [0, 1]);
    const s1HeaderOpacity = useTransform(s1Progress, [0.1, 0.3], [0, 1]);
    const s1Z = useTransform(s1Progress, [0, 1], [0, 400]);
    const s1RotateX = useTransform(s1Progress, [0, 1], [0, 15]);

    /* Scene 2: The Cross */
    const { scrollYProgress: s2Progress } = useScroll({ target: scene2Ref, offset: ["start start", "end end"] });
    const s2Opacity = useTransform(s2Progress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
    const s2TextProgress = useTransform(s2Progress, [0.1, 0.6], [0, 1]);
    const crossWidth = useTransform(s2Progress, [0.2, 0.6], ["0vw", "40vw"]);
    const s2Z = useTransform(s2Progress, [0, 1], [0, 300]);
    const s2RotateX = useTransform(s2Progress, [0, 1], [0, -10]);

    /* Scene 3: The Tomb */
    const { scrollYProgress: s3Progress } = useScroll({ target: scene3Ref, offset: ["start start", "end end"] });
    const s3Opacity = useTransform(s3Progress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
    const s3TextProgress = useTransform(s3Progress, [0.1, 0.6], [0, 1]);
    const stoneScale = useTransform(s3Progress, [0.2, 0.7], [1, 0]);
    const tombLightOpacity = useTransform(s3Progress, [0.4, 0.8], [0, 1]);
    const stoneRollZ = useTransform(s3Progress, [0.2, 0.7], [0, 180]);
    const stoneRollX = useTransform(s3Progress, [0.2, 0.7], [0, 300]);
    const s3Z = useTransform(s3Progress, [0, 1], [0, 400]);

    /* Scene 4: Resurrection */
    const { scrollYProgress: s4Progress } = useScroll({ target: scene4Ref, offset: ["start end", "end start"] });
    const s4Opacity = useTransform(s4Progress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
    const bloomScale = useTransform(s4Progress, [0, 1], [1, 4]);
    const s4Z = useTransform(s4Progress, [0.2, 0.8], [-200, 200]);

    /* Sacred Reflection */
    const { scrollYProgress: reflectionProgress } = useScroll({ target: reflectionRef, offset: ["start end", "end start"] });

    /* Sacred Decision Pathway */
    const { scrollYProgress: invitationProgress } = useScroll({ target: invitationRef, offset: ["start end", "center center"] });
    const divineGlowOpacity = useTransform(invitationProgress, [0, 1], [0, 0.2]);
    const decisionScale = useTransform(invitationProgress, [0.8, 1], [0.95, 1]);

    return (
        <div className="bg-[#09090B] cinematic-grain" dir={isRTL ? "rtl" : "ltr"}>
            <Navbar />
            <motion.div className="fixed top-0 left-0 right-0 h-1 bg-[#F6CF4B] z-[100] origin-left" style={{ scaleX: pageProgress }} />

            <DivineParticles />

            <main ref={pageRef} className="relative">

                {/* ─── HERO ─── */}
                <section className="min-h-screen flex items-center justify-center p-6 text-center relative overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 0.3, scale: 1 }}
                        transition={{ duration: 3 }}
                        className="absolute inset-0 z-0"
                    >
                        <Image
                            src={SCENE_IMGS.hero}
                            alt="Divine Light"
                            fill
                            className="object-cover brightness-50"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]" />
                    </motion.div>

                    <div className="max-w-6xl mx-auto relative z-10">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F6CF4B]/20 bg-[#F6CF4B]/5 mb-10"
                        >
                            <Sparkles className="w-3.5 h-3.5 text-[#F6CF4B] fill-current" />
                            <span className="text-[#F6CF4B] text-xs uppercase tracking-[0.3em] font-bold">{t.gospel.hero_badge}</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as any }}
                            className="typo-display-1 text-white mb-8"
                        >
                            {t.gospel.hero_title}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: 0.4 }}
                            className="typo-body text-white/70 max-w-2xl mx-auto leading-relaxed"
                        >
                            {t.gospel.hero_subtitle}
                        </motion.p>
                    </div>
                </section>

                {/* ─── SCENE 1: BROKENNESS ─── */}
                <div ref={scene1Ref} className="h-[300vh]">
                    <motion.div className="gospel-sticky-scene" style={{ opacity: s1Opacity, perspective: "1500px" }}>
                        <motion.div
                            style={{
                                y: useTransform(s1Progress, [0, 1], [0, -300]),
                                z: s1Z,
                                rotateX: smoothMouseY,
                                rotateY: smoothMouseX,
                                transformStyle: "preserve-3d"
                            }}
                            className="gospel-scene-bg"
                        >
                            <motion.div style={{ scale: useTransform(s1Progress, [0, 1], [1, 1.1]) }} className="absolute inset-0">
                                <Image
                                    src={SCENE_IMGS.brokenness}
                                    alt="Brokenness"
                                    fill
                                    className="object-cover opacity-40 brightness-50"
                                />
                            </motion.div>
                            <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B] transform-gpu translate-z-[50px]" />
                        </motion.div>

                        <div className="gospel-story-container z-10" style={{ transform: "translateZ(100px)" }}>
                            <motion.h2 style={{ opacity: s1HeaderOpacity }} className="gospel-monumental-text text-white mb-2">
                                {t.gospel.sections.monumental_broken}
                            </motion.h2>
                            <motion.p style={{ opacity: s1HeaderOpacity }} className="gospel-sub-monumental text-[#F6CF4B] opacity-80 mb-8">
                                {t.gospel.sections.monumental_broken_sub}
                            </motion.p>
                            <div className="max-w-2xl mx-auto text-center px-6">
                                <ScrollRevealText
                                    text={t.gospel.sections.fall_poetic}
                                    progress={s1TextProgress}
                                    className="typo-headline text-white/90"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* ─── SCENE 2: THE CROSS ─── */}
                <div ref={scene2Ref} className="h-[300vh]">
                    <motion.div className="gospel-sticky-scene" style={{ opacity: s2Opacity, perspective: "1500px" }}>
                        <motion.div
                            style={{
                                y: useTransform(s2Progress, [0, 1], [0, -300]),
                                z: s2Z,
                                rotateX: smoothMouseY,
                                rotateY: smoothMouseX,
                                transformStyle: "preserve-3d"
                            }}
                            className="gospel-scene-bg"
                        >
                            <motion.div style={{ scale: useTransform(s2Progress, [0, 1], [1, 1.1]) }} className="absolute inset-0">
                                <Image
                                    src={SCENE_IMGS.sacrifice}
                                    alt="The Sacrifice"
                                    fill
                                    className="object-cover opacity-50 brightness-75"
                                />
                            </motion.div>
                            <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B] transform-gpu translate-z-[50px]" />
                        </motion.div>

                        <div className="gospel-cross-pillar bg-[#F6CF4B]/30 shadow-[0_0_50px_rgba(246,207,75,0.2)]">
                            <motion.div className="gospel-cross-beam bg-[#F6CF4B]/40" style={{ width: crossWidth }} />
                        </div>
                        <div className="absolute inset-x-0 bottom-[15vh] text-center z-10">
                            <motion.h3 className="gospel-monumental-text text-white select-none mb-2">
                                {t.gospel.sections.monumental_sacrifice}
                            </motion.h3>
                            <motion.p className="gospel-sub-monumental text-[#F6CF4B] opacity-80 mb-8">
                                {t.gospel.sections.monumental_sacrifice_sub}
                            </motion.p>
                            <div className="max-w-2xl mx-auto mt-8 px-6">
                                <ScrollRevealText
                                    text={t.gospel.sections.redemption_poetic}
                                    progress={s2TextProgress}
                                    className="typo-headline text-white/90"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* ─── SCENE 3: THE TOMB ─── */}
                <div ref={scene3Ref} className="h-[300vh]">
                    <motion.div className="gospel-sticky-scene" style={{ opacity: s3Opacity, perspective: "1500px" }}>
                        <motion.div
                            style={{
                                y: useTransform(s3Progress, [0, 1], [0, -200]),
                                z: s3Z,
                                rotateX: smoothMouseY,
                                rotateY: smoothMouseX,
                                transformStyle: "preserve-3d"
                            }}
                            className="gospel-scene-bg"
                        >
                            <motion.div style={{ scale: useTransform(s3Progress, [0, 1], [1, 1.1]) }} className="absolute inset-0">
                                <Image
                                    src={SCENE_IMGS.victory}
                                    alt="The Victory"
                                    fill
                                    className="object-cover opacity-40 brightness-50"
                                />
                            </motion.div>
                            <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B] transform-gpu translate-z-[50px]" />
                        </motion.div>

                        <div className="gospel-story-container z-10 mb-[20vh] px-6">
                            <motion.h2 className="gospel-monumental-text text-white mb-2">
                                {t.gospel.sections.monumental_victory}
                            </motion.h2>
                            <motion.p className="gospel-sub-monumental text-[#F6CF4B] opacity-80 mb-12">
                                {t.gospel.sections.monumental_victory_sub}
                            </motion.p>
                            <ScrollRevealText
                                text={t.gospel.sections.restoration_poetic}
                                progress={s3TextProgress}
                                className="typo-headline text-white/90"
                            />
                        </div>
                        <div className="gospel-tomb-portal" style={{ transform: "translateZ(150px)" }}>
                            <motion.div
                                className="gospel-tomb-stone-minimal border border-white/10"
                                style={{
                                    scale: stoneScale,
                                    rotateZ: stoneRollZ,
                                    x: stoneRollX,
                                    rotateY: useTransform(s3Progress, [0.2, 0.7], [0, 45])
                                }}
                            />
                            <motion.div className="gospel-tomb-light bg-[#F6CF4B]/20 blur-3xl shadow-[0_0_100px_rgba(246,207,75,0.2)]" style={{ opacity: tombLightOpacity }} />
                        </div>
                    </motion.div>
                </div>

                {/* ─── SCENE 4: RESURRECTION ─── */}
                <div ref={scene4Ref} className="h-[250vh]">
                    <motion.div className="gospel-sticky-scene" style={{ opacity: s4Opacity, perspective: "1500px" }}>
                        <motion.div
                            style={{
                                y: useTransform(s4Progress, [0, 1], [0, -200]),
                                z: s4Z,
                                rotateX: smoothMouseY,
                                rotateY: smoothMouseX,
                                transformStyle: "preserve-3d"
                            }}
                            className="gospel-scene-bg"
                        >
                            <Image
                                src={SCENE_IMGS.resurrection}
                                alt="The Resurrection"
                                fill
                                className="object-cover opacity-60 brightness-75"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B] transform-gpu translate-z-[50px]" />
                        </motion.div>

                        <motion.div
                            style={{
                                scale: bloomScale,
                                y: useTransform(s4Progress, [0, 1], [0, -100])
                            }}
                            className="gospel-risen-bloom bg-[radial-gradient(circle,rgba(246,207,75,0.15)_0%,transparent_70%)]"
                        />
                        <div className="text-center z-10 px-6">
                            <motion.h2 className="typo-display-1 text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#F6CF4B] to-[#F6CF4B]">
                                {t.gospel.sections.monumental_risen}
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="typo-caption text-[#F6CF4B] mt-12 font-bold uppercase tracking-[0.4em]"
                            >
                                {t.gospel.sections.monumental_risen_sub}
                            </motion.p>
                        </div>
                    </motion.div>
                </div>

                {/* ─── SACRED REFLECTION ─── */}
                <div ref={reflectionRef} className="py-40 flex flex-col items-center justify-center relative overflow-hidden bg-white/[0.01] border-y border-white/[0.05]">
                    <motion.div
                        style={{ opacity: useTransform(reflectionProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]) }}
                        className="max-w-4xl px-6 text-center z-10"
                    >
                        <motion.h3
                            style={{ scale: useTransform(reflectionProgress, [0, 1], [0.8, 1.1]) }}
                            className="typo-headline text-white mb-12"
                        >
                            {t.gospel.reflection.title}<br />
                            <span className="italic text-white/30">{t.gospel.reflection.subtitle}</span>
                        </motion.h3>
                        <p className="text-2xl md:text-3xl text-white/50 leading-relaxed italic font-[family-name:var(--font-playfair)]">
                            &ldquo;{t.gospel.reflection.quote}&rdquo;
                        </p>
                        <div className="mt-16 flex justify-center gap-12 typo-caption text-white/20 uppercase tracking-[0.3em] font-bold">
                            <span>{t.gospel.reflection.pause}</span>
                            <span>{t.gospel.reflection.breathe}</span>
                            <span>{t.gospel.reflection.reflect}</span>
                        </div>
                    </motion.div>
                </div>

                {/* ─── VOICES OF GRACE (TESTIMONIES) ─── */}
                <section className="py-48 border-t border-white/5 relative overflow-hidden">
                    <div className="absolute inset-0 z-0 opacity-10 blur-sm pointer-events-none grayscale">
                        <Image
                            src={SCENE_IMGS.testimony}
                            alt="Background"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/80" />
                    </div>

                    <div className="max-w-7xl mx-auto px-6 mb-24 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-6"
                        >
                            <div className="w-12 h-12 rounded-full border border-[#F6CF4B]/40 flex items-center justify-center text-[#F6CF4B] bg-[#F6CF4B]/10">
                                <Sparkles className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="typo-headline text-white">{t.gospel.testimonies_title}</h2>
                                <p className="typo-caption text-[#F6CF4B] font-bold uppercase tracking-widest mt-1">{t.gospel.testimonies_subtitle}</p>
                            </div>
                        </motion.div>
                    </div>

                    <div className="overflow-x-auto pb-12 px-6 scrollbar-hide">
                        <div className="flex gap-8 w-max px-4 perspective-[1500px]">
                            {localizedTestimonies.map((testi, i) => (
                                <TiltCard key={i} className="w-[350px] md:w-[450px]">
                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.2 }}
                                        className="h-full p-12 rounded-[3.5rem] bg-[#060608]/80 backdrop-blur-3xl border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] group hover:border-[#F6CF4B]/40 hover:shadow-[0_40px_100px_rgba(246,207,75,0.15),_inset_0_0_40px_rgba(255,255,255,0.02)] transition-all duration-700"
                                    >
                                        <div className="text-5xl text-[#F6CF4B]/10 font-bold mb-6 font-[family-name:var(--font-playfair)]">&ldquo;</div>
                                        <p className="typo-body text-white/70 italic mb-8 min-h-[160px]">
                                            {testi.text}
                                        </p>
                                        <div className="flex items-center gap-4 border-t border-white/[0.05] pt-8">
                                            <div className="w-12 h-12 rounded-2xl bg-[#F6CF4B]/10 flex items-center justify-center font-bold text-[#F6CF4B]">
                                                {testi.name[0]}
                                            </div>
                                            <div>
                                                <div className="font-bold text-white font-[family-name:var(--font-playfair)]">{testi.name}</div>
                                                <div className="typo-caption text-white/30 uppercase tracking-widest font-bold">{testi.location}</div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </TiltCard>
                            ))}
                        </div>
                    </div>
                </section>

                <section ref={invitationRef} className="py-64 px-6 text-center relative overflow-hidden">
                    <div className="absolute inset-0 z-0 opacity-10 pointer-events-none grayscale">
                        <Image
                            src={SCENE_IMGS.invitation}
                            alt="Sacred Pathway"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]" />
                    </div>

                    <div className="max-w-7xl mx-auto relative z-10">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="typo-display-2 text-white mb-24"
                        >
                            {t.gospel.decision_title}
                        </motion.h2>

                        <div className="grid md:grid-cols-3 gap-8 mb-32 relative perspective-[1500px]">
                            {ABC_STEPS.map((step, i) => (
                                <TiltCard key={step.letter}>
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.2 }}
                                        className="h-full p-12 border border-white/10 rounded-[4rem] bg-[#060608]/80 backdrop-blur-3xl shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] group hover:border-[#F6CF4B]/40 hover:shadow-[0_40px_100px_rgba(246,207,75,0.15),_inset_0_0_40px_rgba(255,255,255,0.02)] transition-all duration-700 relative overflow-hidden"
                                    >
                                        <div className="text-6xl font-black text-[#F6CF4B]/10 mb-8 group-hover:text-[#F6CF4B]/20 transition-colors font-[family-name:var(--font-playfair)]">
                                            {step.letter}
                                        </div>
                                        <h4 className="text-2xl font-bold mb-6 text-white font-[family-name:var(--font-playfair)]">{step.title}</h4>
                                        <p className="typo-body text-white/40">{step.desc}</p>
                                        <div className="absolute inset-3 border border-white/[0.03] rounded-[3.5rem] pointer-events-none" />
                                    </motion.div>
                                </TiltCard>
                            ))}
                        </div>

                        <motion.div
                            style={{ scale: decisionScale }}
                            className="bg-[#060608]/90 backdrop-blur-3xl p-16 md:p-32 rounded-[5rem] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] inline-block max-w-4xl relative overflow-hidden group"
                        >
                            <div className="relative z-10">
                                <h3 className="typo-headline text-white mb-10">{t.gospel.simple_beginning}</h3>
                                <p className="text-2xl md:text-4xl text-white/80 italic mb-16 leading-relaxed font-[family-name:var(--font-playfair)]">
                                    &ldquo;{t.gospel.simple_prayer}&rdquo;
                                </p>
                                <Link
                                    href="/gospel/decision"
                                    className="group inline-flex items-center gap-4 h-20 px-16 bg-[#F6CF4B] text-black font-bold text-xl rounded-full hover:shadow-[0_0_60px_rgba(246,207,75,0.35)] hover:scale-105 transition-all duration-300 typo-button"
                                >
                                    {t.gospel.btn_i_prayed}
                                    <ArrowRight className={`w-6 h-6 group-hover:translate-x-1 transition-transform ${isRTL ? "rotate-180" : ""}`} />
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <section className="py-40 border-t border-white/5 bg-black/40">
                    <div className="max-w-7xl mx-auto px-6">
                        <motion.h2
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="typo-headline text-white mb-20 text-center"
                        >
                            {t.gospel.whats_next}
                        </motion.h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {WHATS_NEXT.map((item) => (
                                <Link key={item.title} href={item.href} className="group p-10 rounded-[3rem] bg-[#060608]/80 backdrop-blur-2xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-[#F6CF4B]/40 hover:shadow-[0_10px_30px_rgba(246,207,75,0.15)] transition-all duration-500 hover:bg-[#060608]/90">
                                    <item.icon className="w-8 h-8 text-[#F6CF4B] mb-8" />
                                    <h3 className="text-2xl font-bold mb-4 font-[family-name:var(--font-playfair)] text-white">{item.title}</h3>
                                    <p className="typo-body text-white/40">{item.desc}</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
}
