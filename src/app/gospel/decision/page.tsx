"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Heart, BookOpen, Users, Droplets, Check, ChevronRight, Sparkles, ShieldCheck, Flame, Stars } from "lucide-react";
import Image from "next/image";
import { Navbar, Footer } from "@/components/layout";
import { useLanguage } from "@/context/LanguageContext";

/* ─── Journey Steps ─── */
const getSteps = (t: any) => [
    {
        number: 1,
        title: t.gospel.decision.step1.title,
        bgImage: "/brain/466c592a-47e1-4d38-ab50-2754c1e87ae5/gospel_brokenness_deep_1771858979161.png",
        content: (
            <div className="space-y-6">
                <p className="text-lg text-white/95 leading-relaxed">
                    {t.gospel.decision.step1.text}
                </p>
                <div className="grid gap-4">
                    {[
                        t.gospel.decision.step1.option1,
                        t.gospel.decision.step1.option2,
                        t.gospel.decision.step1.option3,
                        t.gospel.decision.step1.option4,
                    ].map((option, i) => (
                        <button
                            key={i}
                            className="text-left px-6 py-4 rounded-xl bg-surface-2 border border-white/5 hover:border-accent/30 hover:bg-surface-3 transition-all text-white/95 hover:text-white"
                        >
                            {option}
                        </button>
                    ))}
                </div>
            </div>
        ),
    },
    {
        number: 2,
        title: t.gospel.decision.step2.title,
        bgImage: "/brain/466c592a-47e1-4d38-ab50-2754c1e87ae5/sacred_atmosphere_bg_1771679453551.png",
        content: (
            <div className="space-y-6">
                <p className="text-lg text-white/95 leading-relaxed">
                    {t.gospel.decision.step2.text}
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                    {[
                        { label: t.gospel.decision.step2.peace, desc: t.gospel.decision.step2.peace_desc },
                        { label: t.gospel.decision.step2.purpose, desc: t.gospel.decision.step2.purpose_desc },
                        { label: t.gospel.decision.step2.forgiveness, desc: t.gospel.decision.step2.forgiveness_desc },
                        { label: t.gospel.decision.step2.love, desc: t.gospel.decision.step2.love_desc },
                        { label: t.gospel.decision.step2.hope, desc: t.gospel.decision.step2.hope_desc },
                        { label: t.gospel.decision.step2.community, desc: t.gospel.decision.step2.community_desc },
                    ].map((item, i) => (
                        <button
                            key={i}
                            className="text-left p-5 rounded-xl bg-surface-2 border border-white/5 hover:border-accent/30 hover:bg-surface-3 transition-all group"
                        >
                            <span className="text-white font-semibold block mb-1 group-hover:text-accent transition-colors">
                                {item.label}
                            </span>
                            <span className="text-white/95 text-sm">{item.desc}</span>
                        </button>
                    ))}
                </div>
            </div>
        ),
    },
    {
        number: 3,
        title: t.gospel.decision.step3.title,
        bgImage: "/brain/466c592a-47e1-4d38-ab50-2754c1e87ae5/gospel_cross_sunset_1771708523430.png",
        content: (
            <div className="space-y-6">
                <p className="text-lg text-white/95 leading-relaxed">
                    {t.gospel.decision.step3.text1}
                </p>
                <div className="card bg-surface-2 p-8">
                    <blockquote className="text-xl text-white/80 italic leading-relaxed mb-4">
                        &ldquo;{t.gospel.decision.step3.verse}&rdquo;
                    </blockquote>
                    <cite className="text-white/70 text-sm">— {t.gospel.decision.step3.cite}</cite>
                </div>
                <p className="text-lg text-white/95 leading-relaxed">
                    {t.gospel.decision.step3.text2}
                </p>
                <p className="text-lg text-white/95 leading-relaxed">
                    {t.gospel.decision.step3.text3}
                </p>
            </div>
        ),
    },
    {
        number: 4,
        title: t.gospel.decision.step4.title,
        bgImage: "/brain/466c592a-47e1-4d38-ab50-2754c1e87ae5/gospel_risen_christ_1771708705357.png",
        content: (
            <div className="space-y-6">
                <p className="text-lg text-white/95 leading-relaxed">
                    {t.gospel.decision.step4.text1}
                </p>
                <div className="card bg-surface-2 p-8">
                    <blockquote className="text-xl text-white/80 italic leading-relaxed mb-4">
                        &ldquo;{t.gospel.decision.step4.verse}&rdquo;
                    </blockquote>
                    <cite className="text-white/70 text-sm">— {t.gospel.decision.step4.cite}</cite>
                </div>
                <p className="text-lg text-white/95 leading-relaxed">
                    {t.gospel.decision.step4.text2}
                </p>
                <ul className="space-y-3">
                    {[
                        { bold: t.gospel.decision.step4.admit_bold, text: t.gospel.decision.step4.admit_text },
                        { bold: t.gospel.decision.step4.believe_bold, text: t.gospel.decision.step4.believe_text },
                        { bold: t.gospel.decision.step4.commit_bold, text: t.gospel.decision.step4.commit_text },
                    ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-white/95">
                            <span className="text-accent mt-0.5">•</span>
                            <span>
                                <strong className="text-white">{item.bold}</strong> {item.text}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        ),
    },
    {
        number: 5,
        title: t.gospel.decision.step5.title,
        bgImage: "/brain/466c592a-47e1-4d38-ab50-2754c1e87ae5/sacred_history_bg_1771679394279.png",
        content: (
            <div className="space-y-8">
                <p className="text-lg text-white/95 leading-relaxed">
                    {t.gospel.decision.step5.text1}
                </p>

                <div className="card bg-surface-2 p-8 md:p-10 text-center">
                    <p className="text-xl md:text-2xl leading-relaxed text-white/80 italic">
                        &ldquo;{t.gospel.decision.step5.prayer}
                        <span className="block mt-4 text-accent not-italic font-semibold">{t.gospel.decision.step5.amen}</span>&rdquo;
                    </p>
                </div>

                <p className="text-center text-white/80">
                    {t.gospel.decision.step5.rejoice}
                </p>

                <div className="grid md:grid-cols-2 gap-4 mt-8">
                    <Link href="/bible" className="card group flex gap-4 items-start">
                        <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                            <BookOpen className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                            <h4 className="font-semibold text-white mb-1 group-hover:text-accent transition-colors">
                                {t.gospel.decision.step5.resource1_title}
                            </h4>
                            <p className="text-white/95 text-sm">{t.gospel.decision.step5.resource1_desc}</p>
                        </div>
                    </Link>
                    <Link href="/pray" className="card group flex gap-4 items-start">
                        <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Heart className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                            <h4 className="font-semibold text-white mb-1 group-hover:text-accent transition-colors">
                                {t.gospel.decision.step5.resource2_title}
                            </h4>
                            <p className="text-white/95 text-sm">{t.gospel.decision.step5.resource2_desc}</p>
                        </div>
                    </Link>
                    <div className="card flex gap-4 items-start">
                        <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Users className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                            <h4 className="font-semibold text-white mb-1">{t.gospel.decision.step5.resource3_title}</h4>
                            <p className="text-white/95 text-sm">{t.gospel.decision.step5.resource3_desc}</p>
                        </div>
                    </div>
                    <div className="card flex gap-4 items-start">
                        <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Droplets className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                            <h4 className="font-semibold text-white mb-1">{t.gospel.decision.step5.resource4_title}</h4>
                            <p className="text-white/95 text-sm">{t.gospel.decision.step5.resource4_desc}</p>
                        </div>
                    </div>
                </div>
            </div>
        ),
    },
];

export default function DecisionPage() {
    const { t, language } = useLanguage();
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const steps = getSteps(t);
    const currentStep = steps[currentStepIndex];

    return (
        <div className="bg-[#09090B] cinematic-grain min-h-screen text-white font-[family-name:var(--font-inter)]" dir={language === "ar" || language === "fa" || language === "ur" ? "rtl" : "ltr"}>
            <Navbar />
            <main className="pt-32 pb-20 relative overflow-hidden">
                {/* Atmospheric Background */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-0 bg-black" />

                    {/* Cinematic Step Images */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStepIndex}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.3 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.5 }}
                            className="absolute inset-0"
                        >
                            {/* @ts-ignore */}
                            <Image
                                src={steps[currentStepIndex].bgImage}
                                alt="Celestial Background"
                                fill
                                className="object-cover"
                                priority
                            />
                        </motion.div>
                    </AnimatePresence>

                    <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[var(--gold-glow)] opacity-[0.1] blur-[120px]" />
                    <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.8)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.8)_1px,_transparent_1px)] bg-[length:60px_60px]" />
                </div>

                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F6CF4B]/20 bg-[#F6CF4B]/5 mb-8"
                        >
                            <Sparkles className="w-3 h-3 text-[#F6CF4B]" />
                            <span className="text-[#F6CF4B] text-[10px] uppercase tracking-[0.3em] font-bold">{t.gospel.decision.hero_badge}</span>
                        </motion.div>
                        <h1 className="typo-display-2 text-white mb-6">
                            {t.gospel.decision.hero_title}
                        </h1>
                        <p className="typo-body text-white/60 max-w-2xl mx-auto leading-relaxed">
                            {t.gospel.decision.hero_subtitle}
                        </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="flex items-center justify-between mb-12 gap-4">
                        {steps.map((s) => (
                            <div key={s.number} className="flex-1 flex flex-col gap-3">
                                <div className={`h-1.5 rounded-full transition-all duration-700 ${s.number <= (currentStepIndex + 1) ? "bg-[#F6CF4B]" : "bg-white/10"}`} />
                                <span className={`text-[10px] font-bold uppercase tracking-widest hidden md:block ${s.number <= (currentStepIndex + 1) ? "text-[#F6CF4B]" : "text-white/20"}`}>{t.gospel.decision.step_label} {s.number}</span>
                            </div>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStepIndex}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -40 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="bg-white/[0.03] border border-white/[0.08] rounded-[3rem] p-8 md:p-16 backdrop-blur-[40px] relative group overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)]"
                        >
                            {/* Card Glow */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[var(--gold-text)]/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                            <div className="relative z-10">
                                <span className="text-[#F6CF4B] text-xs font-bold uppercase tracking-[0.2em] mb-4 block">{t.gospel.decision.part_prefix} {currentStep.number} {t.gospel.decision.part_of} {steps.length}</span>
                                <h2 className="typo-headline text-white mb-10">
                                    {currentStep.title}
                                </h2>

                                <div className="text-white/70 leading-relaxed">
                                    {currentStep.content}
                                </div>

                                <div className="flex flex-col sm:flex-row items-center gap-4 mt-12 pt-12 border-t border-white/5">
                                    {currentStepIndex > 0 && (
                                        <button
                                            onClick={() => setCurrentStepIndex(s => s - 1)}
                                            className="w-full sm:w-auto h-14 px-8 rounded-full border border-white/10 text-white/50 hover:text-white hover:bg-white/5 transition-all text-sm font-bold flex items-center justify-center gap-2"
                                        >
                                            <ArrowLeft className="w-4 h-4" /> {t.gospel.decision.btn_back}
                                        </button>
                                    )}
                                    <button
                                        onClick={() => currentStepIndex < steps.length - 1 ? setCurrentStepIndex(s => s + 1) : null}
                                        className="w-full sm:w-auto h-14 px-10 rounded-full bg-[#F6CF4B] text-black font-bold hover:shadow-[0_0_40px_rgba(246,207,75,0.3)] hover:scale-105 transition-all flex items-center justify-center gap-2 ml-auto"
                                    >
                                        {currentStepIndex === steps.length - 1 ? (
                                            <Link href="/grow" className="flex items-center gap-2">
                                                {t.gospel.decision.btn_complete} <Check className="w-4 h-4" />
                                            </Link>
                                        ) : (
                                            <span className="flex items-center gap-2">
                                                {t.gospel.decision.btn_continue} <ArrowRight className="w-4 h-4" />
                                            </span>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
            <Footer />
        </div>
    );
}
