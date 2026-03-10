"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Heart, Check, Shield, Users, Sparkles, CreditCard, Flame, Star, Globe, ArrowRight } from "lucide-react";
import { Navbar, Footer } from "@/components/layout";
import { PayPalButtons } from "@paypal/react-paypal-js";
import { useLanguage } from "@/context/LanguageContext";

const STRIPE_SECRET = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

const presetAmounts = [25, 50, 100, 250, 500];

function FloatingParticle({ x, y, size, duration, delay }: { x: string; y: string; size: number; duration: number; delay: number }) {
    return (
        <motion.div
            className="absolute rounded-full pointer-events-none opacity-20 [left:var(--p-x)] [top:var(--p-y)] [width:var(--p-size)] [height:var(--p-size)] [background:radial-gradient(circle,rgba(246,207,75,0.15)_0%,transparent_70%)]"
            style={{
                "--p-x": x,
                "--p-y": y,
                "--p-size": `${size}px`
            } as any}
            animate={{ y: [0, -30, 0], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
        />
    );
}

export default function DonatePage() {
    const { t, dir } = useLanguage();
    const [amount, setAmount] = useState<number | null>(50);
    const [customAmount, setCustomAmount] = useState("");
    const [isMonthly, setIsMonthly] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const selectedAmount = amount || (customAmount ? parseInt(customAmount) : 0);

    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    const impactItems = [
        {
            icon: Globe,
            title: t.donate.impact.reach_title,
            description: t.donate.impact.reach_desc,
        },
        {
            icon: Users,
            title: t.donate.impact.creation_title,
            description: t.donate.impact.creation_desc,
        },
        {
            icon: Heart,
            title: t.donate.impact.ministry_title,
            description: t.donate.impact.ministry_desc,
        },
    ];

    const handleDonate = async () => {
        if (!selectedAmount || selectedAmount < 1) return;
        setIsLoading(true);

        try {
            const response = await fetch("/api/checkout/stripe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    amount: selectedAmount,
                    isMonthly,
                    successUrl: `${window.location.origin}/donate/success`,
                    cancelUrl: `${window.location.origin}/donate/cancel`,
                }),
            });

            const data = await response.json();
            if (data.url) {
                window.location.href = data.url;
            } else {
                throw new Error(data.error || "Failed to create checkout session");
            }
        } catch (error) {
            console.error("Donation Error:", error);
            alert("Something went wrong. Please try again later.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <Navbar />
            <main className="overflow-hidden bg-[#09090B] cinematic-grain" dir={dir}>

                {/* ═══════════════════════════
                    CINEMATIC HERO
                ═══════════════════════════ */}
                <section ref={heroRef} className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
                    <motion.div
                        className="absolute inset-0 z-0 [transform:translateY(var(--y-p))]"
                        style={{ "--y-p": heroY } as any}
                    >
                        <div className="absolute inset-0 bg-[#09090B]" />
                        <Image
                            src="https://images.unsplash.com/photo-1517511620798-cec17d428bc0?auto=format&fit=crop&q=80&w=2000" // Golden light through mountains
                            alt="Kingdom Investment"
                            fill
                            className="object-cover opacity-20 contrast-125 brightness-[0.3] grayscale-[30%]"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]" />
                        <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]" />

                        <FloatingParticle x="20%" y="30%" size={200} duration={12} delay={0} />
                        <FloatingParticle x="80%" y="25%" size={150} duration={15} delay={2} />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,_rgba(246,207,75,0.05)_0%,_transparent_70%)]" />
                    </motion.div>

                    <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
                        <motion.div
                            className="max-w-5xl mx-auto px-6 relative z-10 text-center [opacity:var(--h-o)]"
                            style={{ "--h-o": heroOpacity } as any}
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F6CF4B]/20 bg-[#F6CF4B]/5 mb-10"
                            >
                                <Star className="w-4 h-4 text-[#F6CF4B] fill-current" />
                                <span className="text-[#F6CF4B] text-xs uppercase tracking-[0.3em] font-bold">{t.donate.hero_badge}</span>
                            </motion.div>
                            <h1 className="typo-display-1 text-white mb-10 leading-[0.9]">
                                {t.donate.hero_title_top} <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F6CF4B] via-[#F6CF4B] to-[#F6CF4B]">{t.donate.hero_title_accent}</span>
                            </h1>
                            <p className="typo-body text-white/70 max-w-2xl mx-auto mb-14">
                                {t.donate.hero_subtitle}
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    DONATION CARD
                ═══════════════════════════ */}
                <section className="relative py-12 -mt-32 pb-32 z-20 px-6">
                    <div className="max-w-xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] as any }}
                            className="bg-[#060608]/80 border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] overflow-hidden relative backdrop-blur-3xl"
                        >
                            <div className="absolute top-0 right-0 w-80 h-80 bg-[#F6CF4B]/10 blur-[150px] pointer-events-none" />

                            <div className="flex justify-center mb-12">
                                <div className="inline-flex bg-white/[0.03] rounded-2xl p-1.5 border border-white/[0.06]">
                                    <button
                                        onClick={() => setIsMonthly(true)}
                                        className={`px-10 py-3 rounded-[1rem] text-sm font-bold transition-all duration-300 ${isMonthly ? "bg-[#F6CF4B] text-black" : "text-white/40 hover:text-white"}`}
                                    >
                                        {t.donate.toggle_monthly}
                                    </button>
                                    <button
                                        onClick={() => setIsMonthly(false)}
                                        className={`px-10 py-3 rounded-[1rem] text-sm font-bold transition-all duration-300 ${!isMonthly ? "bg-[#F6CF4B] text-black" : "text-white/40 hover:text-white"}`}
                                    >
                                        {t.donate.toggle_one_time}
                                    </button>
                                </div>
                            </div>

                            <div className="mb-10 text-center">
                                <p className="text-[#F6CF4B] text-[10px] font-bold uppercase tracking-[0.3em] mb-6">{t.donate.impact_label}</p>
                                <div className="grid grid-cols-3 gap-3">
                                    {presetAmounts.map((preset) => (
                                        <button
                                            key={preset}
                                            onClick={() => { setAmount(preset); setCustomAmount(""); }}
                                            className={`py-5 rounded-2xl font-bold text-xl transition-all duration-500 border ${amount === preset && !customAmount ? "bg-white text-black border-white" : "bg-white/[0.02] text-white/40 border-white/[0.05] hover:border-white/20"}`}
                                        >
                                            ${preset}
                                        </button>
                                    ))}
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 font-bold">$</span>
                                        <input
                                            type="number"
                                            placeholder={t.donate.other_placeholder}
                                            value={customAmount}
                                            onChange={(e) => { setCustomAmount(e.target.value); setAmount(null); }}
                                            className={`w-full h-full bg-white/[0.02] border rounded-2xl pl-8 pr-4 text-center font-bold text-xl text-white placeholder:text-white/10 focus:outline-none focus:border-[#F6CF4B]/30 transition-all ${customAmount ? "border-[#F6CF4B]" : "border-white/[0.05]"}`}
                                        />
                                    </div>
                                </div>
                            </div>

                            <AnimatePresence mode="wait">
                                {isMonthly && selectedAmount > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                        className="bg-[#F6CF4B]/5 border border-[#F6CF4B]/10 rounded-2xl p-5 mb-10 text-center"
                                    >
                                        <p className="text-[#F6CF4B] text-sm italic leading-relaxed" dangerouslySetInnerHTML={{
                                            __html: t.donate.monthly_impact
                                                .replace("{amount}", selectedAmount.toString())
                                                .replace("{count}", (selectedAmount / 2).toFixed(0))
                                        }} />
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <button
                                onClick={handleDonate}
                                disabled={!selectedAmount || isLoading}
                                className="w-full h-20 bg-[#F6CF4B] text-black font-bold text-xl rounded-[1.5rem] hover:shadow-[0_0_60px_rgba(246,207,75,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-30 disabled:grayscale flex items-center justify-center gap-3 mb-8 typo-button"
                            >
                                {isLoading ? "Preparing..." : (
                                    <>
                                        {t.donate.btn_give
                                            .replace("{amount}", (selectedAmount || 0).toString())
                                            .replace("{period}", isMonthly ? t.donate.period_monthly : t.donate.period_one_time)}
                                        <ArrowRight className="w-5 h-5" />
                                    </>
                                )}
                            </button>

                            <div className="relative mb-10">
                                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                                <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-widest leading-none bg-[#09090B] px-4 text-white/20">{t.donate.secure_checkout}</div>
                            </div>

                            <div className="space-y-4">
                                {isMounted && (
                                    <PayPalButtons
                                        key={`paypal-${selectedAmount}-${isMonthly}`}
                                        style={{ layout: "vertical", shape: "pill", label: "donate", height: 55 }}
                                        disabled={!selectedAmount || isLoading}
                                        createOrder={(data, actions) => {
                                            return actions.order.create({
                                                purchase_units: [{
                                                    amount: {
                                                        value: selectedAmount.toString(),
                                                        currency_code: "USD"
                                                    },
                                                    description: `Donation to JesusEndlessGrace${isMonthly ? " (Monthly)" : ""}`
                                                }],
                                                intent: "CAPTURE"
                                            });
                                        }}
                                        onApprove={async (data, actions) => {
                                            if (actions.order) {
                                                await actions.order.capture();
                                                window.location.href = "/donate/success";
                                            }
                                        }}
                                        onError={(err) => {
                                            console.error("PayPal Error:", err);
                                            // Ensure silent fallback or redirect to cancel
                                        }}
                                    />
                                )}
                            </div>

                            <div className="flex items-center justify-center gap-2 mt-8 text-[11px] text-white/30 uppercase tracking-[.2em] font-bold">
                                <Shield className="w-3.5 h-3.5" /> <span>{t.donate.encrypted}</span>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    IMPACT GRID
                ═══════════════════════════ */}
                <section className="py-32 border-t border-white/[0.04]">
                    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-16 text-center">
                        {impactItems.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-60px" }}
                                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] as any }}
                                className="group"
                            >
                                <div className="w-20 h-20 bg-[#060608]/60 backdrop-blur-xl rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-white/10 shadow-lg group-hover:border-[#F6CF4B]/40 group-hover:shadow-[0_0_30px_rgba(246,207,75,0.15)] transition-all duration-500">
                                    <item.icon className="w-8 h-8 text-[#F6CF4B]" />
                                </div>
                                <h3 className="text-2xl text-white font-bold mb-4 font-[family-name:var(--font-playfair)]">{item.title}</h3>
                                <p className="typo-body text-white/40 text-[15px] leading-relaxed">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <section className="py-32 bg-white/[0.01] border-y border-white/[0.04]">
                    <div className="max-w-4xl mx-auto px-6 text-center">
                        <Flame className="w-12 h-12 text-[#F6CF4B]/40 mx-auto mb-10" />
                        <h2 className="text-4xl md:text-5xl text-white font-bold mb-8 font-[family-name:var(--font-playfair)] italic">&ldquo;{t.donate.verse}&rdquo;</h2>
                        <p className="text-[#F6CF4B] text-sm font-bold uppercase tracking-[0.4em]">{t.donate.verse_ref}</p>
                    </div>
                </section>

            </main>
            <Footer />
        </>
    );
}
