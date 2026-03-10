"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
    Mail, MessageCircle, MapPin, Send, Instagram,
    Youtube, Twitter, Sparkles, Star, ArrowRight,
    Globe2, Phone, Clock, Fingerprint, ChevronDown
} from "lucide-react";
import { Navbar, Footer } from "@/components/layout";

export default function ContactPage() {
    const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [activeFaq, setActiveFaq] = useState<number | null>(null);

    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setStatus("success");
    };

    const FAQS = [
        { q: "How can I request emergency prayer for an urgent situation?", a: "For critical situations, please select 'Urgent Prayer' as your subject. Our intercession team monitors these 24/7 and will deploy prayer shields immediately." },
        { q: "Is it safe to contact you from a restricted nation?", a: "Yes. Our contact forms utilize end-to-end encryption. Please use ProtonMail or a secure VPN if you are in a Tier 1 restricted zone, and do not include specific locational details." },
        { q: "How do I become a financial partner?", a: "Select 'Mission Partnership' in the contact form, and our Director of Partnerships will reach out with a secure briefing document outlining current needs." }
    ];

    return (
        <div className="bg-[#09090B] min-h-screen text-white font-[family-name:var(--font-inter)] cinematic-grain">
            <Navbar />

            <main className="overflow-hidden">
                {/* ═══════════════════════════
                    CINEMATIC HERO
                ═══════════════════════════ */}
                <section ref={heroRef} className="relative min-h-[70vh] flex items-center justify-center overflow-hidden border-b border-white/[0.05]">
                    <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
                        <Image
                            src="https://images.unsplash.com/photo-1414609341829-577770851219?auto=format&fit=crop&q=80&w=2400"
                            alt="Peaceful Landscape"
                            fill
                            className="object-cover opacity-20 brightness-50 grayscale"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(246,207,75,0.08)_0%,_transparent_70%)]" />
                    </motion.div>

                    <motion.div
                        className="max-w-4xl mx-auto px-6 relative z-10 text-center mt-20"
                        style={{ opacity: heroOpacity }}
                    >
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md mb-8">
                                <MessageCircle className="w-4 h-4 text-[#F6CF4B]" />
                                <span className="text-white/70 text-[10px] uppercase tracking-[0.3em] font-bold">Open Hands · Open Hearts</span>
                            </div>

                            <h1 className="typo-display-1 text-white mb-8">
                                Here To <span className="italic text-[#F6CF4B]">Listen.</span>
                            </h1>

                            <p className="typo-body text-white/50 max-w-2xl mx-auto leading-relaxed">
                                Whether you have a theological question, an urgent prayer request, or want to explore partnership—your voice matters deeply to us.
                            </p>
                        </motion.div>
                    </motion.div>
                </section>

                {/* ═══════════════════════════
                    CONTACT GRID SYSTEM
                ═══════════════════════════ */}
                <section className="relative py-24 px-6 z-20 -mt-20">
                    <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                        {/* ─── CONTACT INFO COLUMNS ─── */}
                        <div className="lg:col-span-5 space-y-12">

                            {/* Live Status Indicator */}
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-[2rem] bg-[#060608]/80 backdrop-blur-3xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center gap-4 shrink-0">
                                <div className="relative">
                                    <div className="w-3 h-3 rounded-full bg-[#F6CF4B] z-10 relative" />
                                    <div className="absolute inset-0 w-3 h-3 rounded-full bg-[#F6CF4B] animate-ping opacity-75" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-sm">Online & Monitoring</h4>
                                    <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Average Response: 12 Hours</p>
                                </div>
                            </motion.div>

                            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                                <h3 className="text-[#F6CF4B] text-[10px] font-bold uppercase tracking-[0.25em] mb-8">Direct Channels</h3>
                                <div className="space-y-4">
                                    <a href="mailto:contact@jesusendlessgrace.com" className="group flex items-center gap-6 p-6 rounded-[2rem] bg-[#060608]/60 border border-white/10 backdrop-blur-xl hover:bg-[#060608]/80 hover:border-[#F6CF4B]/40 hover:shadow-[0_0_30px_rgba(246,207,75,0.15)] transition-all">
                                        <div className="w-14 h-14 rounded-2xl bg-[#F6CF4B]/10 flex items-center justify-center text-[#F6CF4B] group-hover:scale-110 transition-transform">
                                            <Mail className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-white font-bold mb-1 font-[family-name:var(--font-playfair)] text-xl">Email Us</p>
                                            <p className="text-white/40 text-sm">contact@jesusendlessgrace.com</p>
                                        </div>
                                    </a>

                                    <div className="flex items-center gap-6 p-6 rounded-[2rem] bg-white/[0.01] border border-white/[0.03]">
                                        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/30">
                                            <Phone className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-white font-bold mb-1 font-[family-name:var(--font-playfair)] text-xl">Phone / WhatsApp</p>
                                            <p className="text-white/40 text-sm">Provided post-verification</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6 p-6 rounded-[2rem] bg-white/[0.01] border border-white/[0.03]">
                                        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/30">
                                            <Fingerprint className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-white font-bold mb-1 font-[family-name:var(--font-playfair)] text-xl">Secure comms</p>
                                            <p className="text-white/40 text-sm">Signal keys upon request</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                                <h3 className="text-[#F6CF4B] text-[10px] font-bold uppercase tracking-[0.25em] mb-8">Follow Our Light</h3>
                                <div className="flex gap-4">
                                    {[Instagram, Youtube, Twitter].map((Icon, i) => (
                                        <Link key={i} href="#" className="w-16 h-16 rounded-3xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-center text-white/40 hover:bg-[#F6CF4B] hover:text-black hover:border-[#F6CF4B] transition-all duration-300">
                                            <Icon className="w-5 h-5" />
                                        </Link>
                                    ))}
                                </div>
                            </motion.div>
                        </div>

                        {/* ─── CONTACT FORM ─── */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3, duration: 1 }}
                            className="lg:col-span-7 bg-[#060608]/90 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-8 md:p-14 shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F6CF4B]/10 blur-[150px] pointer-events-none" />

                            {status === "success" ? (
                                <div className="text-center py-32 relative z-10">
                                    <div className="w-24 h-24 bg-[#F6CF4B]/10 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(246,207,75,0.2)]">
                                        <Sparkles className="w-10 h-10 text-[#F6CF4B]" />
                                    </div>
                                    <h3 className="text-4xl text-white font-bold mb-6 font-[family-name:var(--font-playfair)] tracking-tight">Message Received</h3>
                                    <p className="text-white/50 text-base max-w-sm mx-auto mb-12">Your light has been sent to our team. We will respond with grace as soon as we can.</p>
                                    <button onClick={() => setStatus("idle")} className="text-[#F6CF4B] font-bold text-[10px] uppercase tracking-widest hover:underline">Send Another Message</button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div>
                                            <label htmlFor="name" className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] ml-2 block mb-2">Your Name</label>
                                            <input
                                                id="name"
                                                type="text"
                                                title="Your Name"
                                                aria-label="Your Name"
                                                placeholder="Enter your name"
                                                className="w-full h-16 bg-white/[0.03] border border-white/10 rounded-2xl px-6 text-white focus:outline-none focus:border-[#F6CF4B]/50 transition-colors"
                                                required
                                                value={formData.name}
                                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] ml-2 block mb-2">Email Address</label>
                                            <input
                                                id="email"
                                                type="email"
                                                title="Email Address"
                                                aria-label="Email Address"
                                                placeholder="Enter your email"
                                                className="w-full h-16 bg-white/[0.03] border border-white/10 rounded-2xl px-6 text-white focus:outline-none focus:border-[#F6CF4B]/50 transition-colors"
                                                required
                                                value={formData.email}
                                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="subject" className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] ml-2 block mb-2">Nature of Inquiry</label>
                                        <select
                                            id="subject"
                                            title="Nature of Inquiry"
                                            aria-label="Nature of Inquiry"
                                            className="w-full h-16 bg-white/[0.03] border border-white/10 rounded-2xl px-6 text-white focus:outline-none focus:border-[#F6CF4B]/50 transition-colors appearance-none cursor-pointer"
                                            required
                                            value={formData.subject}
                                            onChange={e => setFormData({ ...formData, subject: e.target.value })}
                                        >
                                            <option value="" disabled className="bg-[#0D0D10]">Select a Topic</option>
                                            <option value="prayer" className="bg-[#0D0D10]">General Prayer Request</option>
                                            <option value="urgent" className="bg-[#0D0D10] text-[#F6CF4B]">Urgent Intercession</option>
                                            <option value="theology" className="bg-[#0D0D10]">Theological Question</option>
                                            <option value="partnership" className="bg-[#0D0D10]">Mission & Financial Partnership</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] ml-2 block mb-2">Your Message</label>
                                        <textarea
                                            id="message"
                                            title="Your Message"
                                            aria-label="Your Message"
                                            placeholder="Write your message here"
                                            rows={6}
                                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-6 text-white text-base focus:outline-none focus:border-[#F6CF4B]/50 transition-colors resize-none leading-relaxed"
                                            required
                                            value={formData.message}
                                            onChange={e => setFormData({ ...formData, message: e.target.value })}
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={status === "loading"}
                                        className="w-full h-16 bg-[#F6CF4B] text-black font-bold text-[11px] uppercase tracking-widest rounded-2xl hover:shadow-[0_0_40px_rgba(246,207,75,0.4)] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                                    >
                                        {status === "loading" ? "Transmitting..." : "Send Message"}
                                        <ArrowRight className="w-5 h-5" />
                                    </button>
                                </form>
                            )}
                        </motion.div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    FAQ ACCORDION
                ═══════════════════════════ */}
                <section className="py-32 px-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-4">Frequently Asked</h2>
                            <p className="text-white/40 text-sm">Review our protocols before submitting highly sensitive inquiries.</p>
                        </div>

                        <div className="space-y-4">
                            {FAQS.map((faq, i) => (
                                <div key={i} className="bg-[#060608]/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] overflow-hidden hover:bg-[#060608]/90 transition-all duration-300">
                                    <button
                                        onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                                        className="w-full p-8 text-left flex items-center justify-between"
                                    >
                                        <h4 className="text-lg font-bold text-white pr-8">{faq.q}</h4>
                                        <ChevronDown className={`w-5 h-5 text-[#F6CF4B] transition-transform duration-300 ${activeFaq === i ? 'rotate-180' : ''}`} />
                                    </button>
                                    <AnimatePresence>
                                        {activeFaq === i && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="px-8 pb-8 text-white/50 leading-relaxed text-sm"
                                            >
                                                {faq.a}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

