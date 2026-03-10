"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
    MapPin, Users, Globe, ArrowRight, Search, Plus, Shield,
    ChevronRight, Star, HeartHandshake, EyeOff, Radio, CheckCircle2,
    PlayCircle
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";

/* ─── Particles ─── */
function FloatingParticle({ x, y, size, duration, delay }: { x: string; y: string; size: number; duration: number; delay: number }) {
    return (
        <motion.div
            className="absolute rounded-full pointer-events-none opacity-20 bg-[radial-gradient(circle,_rgba(246,207,75,0.15)_0%,_transparent_70%)] [left:var(--p-x)] [top:var(--p-y)] [width:var(--p-s)] [height:var(--p-s)]"
            style={{ "--p-x": x, "--p-y": y, "--p-s": `${size}px` } as any}
            animate={{ y: [0, -40, 0], opacity: [0.1, 0.4, 0.1] }}
            transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
        />
    );
}

const REGIONS = ["All", "North America", "Europe", "Middle East", "Asia", "Africa", "South America"];
const HUBS_DATA = [
    { id: 1, name: "Berlin Grace Collective", region: "Europe", members: 42, activity: "High", lat: "52.5° N", lng: "13.4° E", desc: "A creative prayer community meeting in the heart of Berlin.", type: "Public" },
    { id: 2, name: "Cairo Intercession Hub", region: "Middle East", members: 128, activity: "Critical", lat: "30.0° N", lng: "31.2° E", desc: "Strategic intercession focused on regional awakening.", type: "Underground" },
    { id: 3, name: "Tehran Sacred Circle", region: "Middle East", members: 15, activity: "Underground", lat: "35.6° N", lng: "51.3° E", desc: "Secure, invite-only fellowship operating under the radar.", type: "Underground" },
    { id: 4, name: "Lahore Peace Forum", region: "Asia", members: 89, activity: "Steady", lat: "31.5° N", lng: "74.3° E", desc: "Building bridges of grace through continuous prayer.", type: "Public" },
    { id: 5, name: "Dallas Revival Watch", region: "North America", members: 340, activity: "High", lat: "32.7° N", lng: "96.8° W", desc: "24/7 worship and intercession room in downtown Dallas.", type: "Public" },
    { id: 6, name: "Nairobi Fire Hub", region: "Africa", members: 210, activity: "High", lat: "1.2° S", lng: "36.8° E", desc: "Passionate youth-led prayer movement spreading across universities.", type: "Public" },
];

export default function EcclesiasticalHubs() {
    const { t } = useLanguage();
    const [activeRegion, setActiveRegion] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [formStep, setFormStep] = useState(0); // 0=hidden, 1-3=steps, 4=success

    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    const filteredHubs = HUBS_DATA.filter(hub =>
        (activeRegion === "All" || hub.region === activeRegion) &&
        (hub.name.toLowerCase().includes(searchQuery.toLowerCase()) || hub.region.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="bg-[#09090B] min-h-screen text-white font-[family-name:var(--font-inter)] overflow-hidden cinematic-grain">
            <Navbar />

            {/* ═══════════════════════════
                CINEMATIC HERO
            ═══════════════════════════ */}
            <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
                <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
                    <div className="absolute inset-0 bg-[#09090B]" />
                    <Image
                        src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&q=80&w=2000"
                        alt="Global Connection"
                        fill
                        className="object-cover opacity-[0.15] brightness-50"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,_rgba(246,207,75,0.08)_0%,_transparent_60%)]" />

                    {/* Earth/Grid overlay */}
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[url('/grid.svg')] opacity-10 [mask-image:linear-gradient(to_bottom,transparent,black)]" />

                    <FloatingParticle x="15%" y="25%" size={250} duration={10} delay={0} />
                    <FloatingParticle x="75%" y="20%" size={200} duration={13} delay={2} />
                    <FloatingParticle x="50%" y="60%" size={300} duration={11} delay={1} />
                </motion.div>

                <motion.div
                    className="max-w-5xl mx-auto px-6 relative z-10 text-center mt-20"
                    style={{ opacity: heroOpacity }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F6CF4B]/20 bg-[#F6CF4B]/5 mb-10"
                    >
                        <Globe className="w-4 h-4 text-[#F6CF4B]" />
                        <span className="text-[#F6CF4B] text-[10px] font-bold uppercase tracking-[0.3em]">The Global Upper Room</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="typo-display-1 text-white mb-8"
                    >
                        Local Presence.<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#F6CF4B] to-[#F6CF4B] italic">Global Impact.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="text-white/60 text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed font-[family-name:var(--font-playfair)]"
                    >
                        Find your tribe. Connect with local believers, underground circles,
                        and strategic prayer hubs in your city to ignite a wild revival.
                    </motion.p>
                </motion.div>
            </section>

            {/* ═══════════════════════════
                GLOBAL NETWORK (INTERACTIVE)
            ═══════════════════════════ */}
            <section className="py-24 md:py-32 relative z-20 bg-[#09090B]">
                <div className="max-w-7xl mx-auto px-6">

                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                        <div>
                            <h2 className="typo-headline text-white mb-4">Active Hubs Directory</h2>
                            <p className="typo-body text-white/40 max-w-xl">Explore our global network of intercessors. Find a localized grace community near you.</p>
                        </div>

                        {/* Search & Filter */}
                        <div className="flex-1 max-w-md w-full relative">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                            <input
                                type="text"
                                placeholder="Search by city or region..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full h-16 bg-white/[0.02] border border-white/[0.08] rounded-full pl-16 pr-6 text-white text-sm focus:outline-none focus:border-[#F6CF4B]/40 transition-all font-[family-name:var(--font-inter)]"
                            />
                        </div>
                    </div>

                    {/* Region Filters */}
                    <div className="flex flex-wrap gap-3 mb-12">
                        {REGIONS.map(region => (
                            <button
                                key={region}
                                onClick={() => setActiveRegion(region)}
                                className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${activeRegion === region
                                    ? "bg-[#F6CF4B] text-black shadow-[0_0_20px_rgba(246,207,75,0.3)]"
                                    : "bg-white/[0.02] border border-white/[0.08] text-white/50 hover:bg-white/[0.05] hover:text-white"
                                    }`}
                            >
                                {region}
                            </button>
                        ))}
                    </div>

                    {/* Hubs Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence mode="popLayout">
                            {filteredHubs.map((hub) => (
                                <motion.div
                                    key={hub.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                    className="p-8 md:p-10 rounded-[3rem] bg-[#060608]/80 backdrop-blur-3xl border border-white/10 hover:bg-[#060608]/90 hover:border-[#F6CF4B]/40 transition-all duration-700 hover:shadow-[0_0_80px_rgba(246,207,75,0.15),_inset_0_0_30px_rgba(255,255,255,0.02)] group flex flex-col h-full relative overflow-hidden"
                                >
                                    <div className="absolute top-0 left-0 w-64 h-64 bg-[#F6CF4B]/5 blur-[80px] rounded-full -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                    <div className="relative z-10">
                                        <div className="flex justify-between items-start mb-8 text-white/50">
                                            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-[#F6CF4B] group-hover:scale-110 transition-transform duration-500">
                                                {hub.type === "Underground" ? <EyeOff className="w-5 h-5" /> : <MapPin className="w-5 h-5" />}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${hub.activity === 'Critical' ? 'bg-[#F6CF4B] animate-ping' : hub.activity === 'Underground' ? 'bg-[#F6CF4B]' : 'bg-white/40'}`} />
                                                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{hub.activity}</span>
                                            </div>
                                        </div>

                                        <h3 className="text-2xl font-bold mb-3 font-[family-name:var(--font-playfair)] text-white group-hover:text-[#F6CF4B] transition-colors">{hub.name}</h3>
                                        <p className="text-white/40 text-sm leading-relaxed mb-8 min-h-[60px]">{hub.desc}</p>

                                        <div className="flex flex-col gap-3 pt-6 border-t border-white/[0.06] mb-8">
                                            <div className="flex items-center gap-3 text-white/50 text-[11px] font-bold uppercase tracking-widest">
                                                <Users className="w-4 h-4 text-[#F6CF4B]/60" /> {hub.members} Active Intercessors
                                            </div>
                                            <div className="flex items-center gap-3 text-white/50 text-[11px] font-bold uppercase tracking-widest">
                                                <Radio className="w-4 h-4 text-[#F6CF4B]/60" /> {hub.lat}, {hub.lng}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-auto relative z-10">
                                        <button className="w-full py-4 rounded-xl bg-white/[0.02] border border-white/10 text-white text-[11px] font-bold uppercase tracking-[0.2em] group-hover:bg-[#F6CF4B] group-hover:text-black group-hover:border-[#F6CF4B] group-hover:shadow-[0_0_30px_rgba(246,207,75,0.3)] transition-all duration-500">
                                            Request Access
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {filteredHubs.length === 0 && (
                        <div className="text-center py-20 px-6 border-2 border-dashed border-white/10 rounded-[3rem]">
                            <Globe className="w-12 h-12 text-white/20 mx-auto mb-6" />
                            <h3 className="text-xl font-bold text-white mb-2">No Hubs Found</h3>
                            <p className="text-white/40 text-sm">Be the first to plant a hub in this region.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* ═══════════════════════════
                SAFETY PROTOCOL & TESTIMONIALS
            ═══════════════════════════ */}
            <section className="py-24 bg-white/[0.01] border-y border-white/[0.04]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 text-[#F6CF4B] mb-6 font-bold text-[10px] uppercase tracking-widest">
                                <Shield className="w-4 h-4" /> Underground Network Protocol
                            </div>
                            <h2 className="typo-headline text-white mb-6">Security & <span className="italic text-white/30">Anonymity</span></h2>
                            <p className="typo-body text-white/60 mb-8">
                                For believers in nations where faith carries a cost, our platform utilizes
                                end-to-end encrypted coordinate masking. We do not display exact addresses for
                                Underground Hubs.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "Location shifting algorithms for sensitive regions",
                                    "Pastoral verification required for entry",
                                    "Encrypted communication channels inside the app"
                                ].map((perk, i) => (
                                    <li key={i} className="flex items-center gap-4 text-white/80 typo-body">
                                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="w-4 h-4 text-white/60" />
                                        </div>
                                        {perk}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="relative aspect-square md:aspect-video rounded-[3rem] overflow-hidden border border-white/10 group">
                            <Image
                                src="https://images.unsplash.com/photo-1544254471-1ac60492cbcf?auto=format&fit=crop&q=80&w=1200"
                                alt="Secret Prayer Meeting"
                                fill
                                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                            <div className="absolute bottom-10 left-10 right-10">
                                <p className="text-xl md:text-2xl text-white font-[family-name:var(--font-playfair)] italic mb-4">
                                    "We cannot worship openly, but through this network, we know we are backed by an army of thousands praying with us every night."
                                </p>
                                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#F6CF4B]">
                                    — Underground Hub Leader, Middle East
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════
                START A HUB FORM
            ═══════════════════════════ */}
            <section className="py-32 relative overflow-hidden" id="start-hub">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(246,207,75,0.05)_0%,_transparent_70%)] pointer-events-none" />
                <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">

                    <HeartHandshake className="w-16 h-16 text-[#F6CF4B] mx-auto mb-8 opacity-80" />
                    <h2 className="typo-display-2 text-white mb-6">Plant a <span className="italic text-[#F6CF4B]">Hub</span></h2>
                    <p className="typo-body text-white/60 max-w-2xl mx-auto mb-16">
                        Are you called to steward a local fire? Whether it's in a living room, a coffee shop, or a dedicated altar space, we will equip you.
                    </p>

                    {/* Interactive Form Logic */}
                    <div className="bg-[#060608]/90 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-8 md:p-16 text-left relative overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)]">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F6CF4B]/10 blur-[150px] rounded-full pointer-events-none" />

                        {formStep === 0 && (
                            <div className="text-center">
                                <button
                                    onClick={() => setFormStep(1)}
                                    className="typo-button bg-[#F6CF4B] text-black hover:scale-105 hover:shadow-[0_0_40px_rgba(246,207,75,0.4)] transition-all px-12 h-16 rounded-full inline-flex items-center justify-center gap-3 w-full sm:w-auto"
                                >
                                    Begin Application <ArrowRight className="w-5 h-5" />
                                </button>
                            </div>
                        )}

                        {formStep > 0 && formStep < 4 && (
                            <div className="space-y-8 relative z-10">
                                <div className="flex gap-2 mb-12">
                                    {[1, 2, 3].map(step => (
                                        <div key={step} className={`h-1.5 flex-1 rounded-full ${step <= formStep ? 'bg-[#F6CF4B]' : 'bg-white/10'}`} />
                                    ))}
                                </div>

                                <AnimatePresence mode="wait">
                                    {formStep === 1 && (
                                        <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                            <h3 className="text-2xl font-bold text-white mb-6">Personal Details</h3>
                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div>
                                                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#F6CF4B] mb-2 block ml-2">Full Name</label>
                                                    <input type="text" aria-label="Full Name" className="w-full h-14 bg-white/[0.03] border border-white/10 rounded-xl px-5 text-white focus:border-[#F6CF4B]/50 focus:outline-none transition-colors" placeholder="John Doe" />
                                                </div>
                                                <div>
                                                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#F6CF4B] mb-2 block ml-2">Email Address</label>
                                                    <input type="email" aria-label="Email Address" className="w-full h-14 bg-white/[0.03] border border-white/10 rounded-xl px-5 text-white focus:border-[#F6CF4B]/50 focus:outline-none transition-colors" placeholder="john@example.com" />
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {formStep === 2 && (
                                        <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                            <h3 className="text-2xl font-bold text-white mb-6">Hub Location</h3>
                                            <div className="space-y-6">
                                                <div>
                                                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#F6CF4B] mb-2 block ml-2">City & Country</label>
                                                    <input type="text" aria-label="City & Country" className="w-full h-14 bg-white/[0.03] border border-white/10 rounded-xl px-5 text-white focus:border-[#F6CF4B]/50 focus:outline-none transition-colors" placeholder="E.g. London, UK" />
                                                </div>
                                                <div>
                                                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#F6CF4B] mb-2 block ml-2">Hub Type</label>
                                                    <select aria-label="Select Hub Type" className="w-full h-14 bg-white/[0.03] border border-white/10 rounded-xl px-5 text-white focus:border-[#F6CF4B]/50 focus:outline-none transition-colors appearance-none">
                                                        <option value="public" className="bg-[#111]">Public (Listed on Map)</option>
                                                        <option value="private" className="bg-[#111]">Private Invite-Only</option>
                                                        <option value="underground" className="bg-[#111]">Underground (High Security)</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {formStep === 3 && (
                                        <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                            <h3 className="text-2xl font-bold text-white mb-6">Your Vision</h3>
                                            <div>
                                                <label className="text-[10px] font-bold uppercase tracking-widest text-[#F6CF4B] mb-2 block ml-2">Briefly describe your calling for this hub</label>
                                                <textarea rows={5} className="w-full bg-white/[0.03] border border-white/10 rounded-xl p-5 text-white focus:border-[#F6CF4B]/50 focus:outline-none transition-colors resize-none" placeholder="Share your heart..." />
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <div className="pt-8 flex justify-between border-t border-white/[0.06]">
                                    <button
                                        onClick={() => setFormStep(prev => prev - 1)}
                                        className="px-8 py-4 rounded-xl text-white/50 text-[11px] font-bold uppercase tracking-widest hover:bg-white/5 transition-colors"
                                    >
                                        Back
                                    </button>
                                    <button
                                        onClick={() => setFormStep(prev => prev + 1)}
                                        className="px-8 py-4 rounded-xl bg-[#F6CF4B] text-black text-[11px] font-bold uppercase tracking-widest hover:shadow-[0_0_20px_rgba(246,207,75,0.4)] transition-all flex items-center gap-2"
                                    >
                                        {formStep === 3 ? "Submit Calling" : "Next Step"} <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        )}

                        {formStep === 4 && (
                            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12 relative z-10">
                                <div className="w-24 h-24 bg-[#F6CF4B]/10 border border-[#F6CF4B]/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_20px_rgba(246,207,75,0.15)]">
                                    <CheckCircle2 className="w-12 h-12 text-[#F6CF4B]" />
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-4">Calling Received</h3>
                                <p className="text-white/50 mb-8 max-w-sm mx-auto">Our pastoral team will review your application and reach out within 48 hours to discuss the next steps in planting your hub.</p>
                                <button onClick={() => setFormStep(0)} className="text-[#F6CF4B] text-[10px] font-bold uppercase tracking-widest hover:underline">Return</button>
                            </motion.div>
                        )}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

