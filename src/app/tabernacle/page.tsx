"use client";

import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Maximize2, Minimize2, Flame, Cross, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const LIVE_PRAYERS = [
    { id: 1, user: "Elena", location: "Athens", content: "Strength for my family during this trial." },
    { id: 2, user: "Samuel", location: "Lagos", content: "Peace in the region and hope for the youth." },
    { id: 3, user: "Yuki", location: "Tokyo", content: "Guidance for my studies and future path." },
    { id: 4, user: "Gabriel", location: "Rio", content: "Healing for my grandmother's illness." },
    { id: 5, user: "Hanna", location: "Berlin", content: "Gratitude for new beginnings and grace." },
    { id: 6, user: "David", location: "New York", content: "Praying for reconciliation in my marriage." },
    { id: 7, user: "Aisha", location: "Cairo", content: "Comfort for those mourning loss today." },
    { id: 8, user: "Mateo", location: "Madrid", content: "Courage to spread the Gospel in my workplace." },
    { id: 9, user: "Ruth", location: "Nairobi", content: "Provision and blessing for our local orphanage." },
    { id: 10, user: "Lucas", location: "Sydney", content: "Protection over our children at school." },
    { id: 11, user: "Sarah", location: "London", content: "Wisdom for church leadership in this season." },
    { id: 12, user: "Isaac", location: "Jerusalem", content: "Praying for peace and profound unity." },
    { id: 13, user: "Mei", location: "Beijing", content: "Strength to stand firm in my faith." },
    { id: 14, user: "Carlos", location: "Mexico City", content: "Financial breakthrough to support my family." },
    { id: 15, user: "Anya", location: "Moscow", content: "Hope and light in a time of darkness." }
];

const ATMOSPHERES = [
    {
        id: "peace",
        name: "Deep Peace",
        color: "#F6CF4B",
        audioUrl: "https://assets.mixkit.co/music/preview/mixkit-ethereal-meditation-167.mp3",
        description: "Warm, ambient pads for deep meditation."
    },
    {
        id: "surge",
        name: "Divine Surge",
        color: "#F6CF4B",
        audioUrl: "https://assets.mixkit.co/music/preview/mixkit-hazy-spirit-147.mp3",
        description: "Intense, cinematic worship atmosphere."
    },
    {
        id: "ethereal",
        name: "Celestial Praise",
        color: "#FFFFFF",
        audioUrl: "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3",
        description: "Lighter, floating ethereal tones."
    }
];

type PrayerWithUniqueId = typeof LIVE_PRAYERS[0] & { uniqueId: string };

const getAtmBgAndShadow = (color: string) => {
    if (color === '#F6CF4B') return 'bg-[#F6CF4B] shadow-[0_0_20px_#F6CF4B]';
    if (color === '#F6CF4B') return 'bg-[#F6CF4B] shadow-[0_0_20px_#F6CF4B]';
    return 'bg-[#FFFFFF] shadow-[0_0_20px_#FFFFFF]';
};

const getAtmTextColor = (color: string) => {
    if (color === '#F6CF4B') return 'text-[#F6CF4B]';
    if (color === '#F6CF4B') return 'text-[#F6CF4B]';
    return 'text-[#e2e8f0]';
};

const getCrossStyle = (color: string) => {
    if (color === '#F6CF4B') return 'text-[#F6CF4B] drop-shadow-[0_0_50px_rgba(246,207,75,0.9)]';
    if (color === '#F6CF4B') return 'text-[#F6CF4B] drop-shadow-[0_0_50px_rgba(255,165,0,0.9)]';
    return 'text-[#FFFFFF] drop-shadow-[0_0_50px_rgba(255,255,255,0.9)]';
};

const getToColor = (color: string) => {
    if (color === '#F6CF4B') return 'to-[#F6CF4B]';
    if (color === '#F6CF4B') return 'to-[#F6CF4B]';
    return 'to-[#FFFFFF]';
};

const getBgColor = (color: string) => {
    if (color === '#F6CF4B') return 'bg-[#F6CF4B]';
    if (color === '#F6CF4B') return 'bg-[#F6CF4B]';
    return 'bg-[#FFFFFF]';
};

const getBorderColor30 = (color: string) => {
    if (color === '#F6CF4B') return 'border-[#F6CF4B]/30';
    if (color === '#F6CF4B') return 'border-[#F6CF4B]/30';
    return 'border-[#FFFFFF]/30';
};

const prng = (seed: number) => {
    let x = Math.sin(seed + 1) * 10000;
    return x - Math.floor(x);
};

export default function TabernaclePage() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const rotateX = useSpring(useMotionValue(0), { stiffness: 70, damping: 20 });
    const rotateY = useSpring(useMotionValue(0), { stiffness: 70, damping: 20 });
    const [ripples, setRipples] = useState<{ id: number, x: number, y: number, color: string }[]>([]);
    
    // Use an array to hold multiple prayers to simulate a feed
    const [prayerFeed, setPrayerFeed] = useState<PrayerWithUniqueId[]>([]);
    
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [activeAtmosphere, setActiveAtmosphere] = useState(ATMOSPHERES[0]);
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRefs = useRef<(HTMLAudioElement | null)[]>([]);

    useEffect(() => {
        // Initialize with 3 random prayers so it's not empty immediately
        const initPrayers = Array.from({ length: 3 }).map((_, i) => ({
            ...LIVE_PRAYERS[Math.floor(Math.random() * LIVE_PRAYERS.length)],
            uniqueId: `init-${i}`
        }));
        setPrayerFeed(initPrayers);

        // Generate more ripples FASTER to make the tabernacle feel "Full"
        const rippleInterval = setInterval(() => {
            const newRipple = {
                id: Date.now(),
                x: Math.random() * 100,
                y: Math.random() * 100,
                color: activeAtmosphere.color
            };
            setRipples(prev => [...prev.slice(-30), newRipple]); // keep up to 30 active ripples
        }, 800); 

        // Add a new prayer to pop in every few seconds
        const prayerInterval = setInterval(() => {
            const newPrayer = {
                ...LIVE_PRAYERS[Math.floor(Math.random() * LIVE_PRAYERS.length)],
                uniqueId: `prayer-${Date.now()}`
            };
            setPrayerFeed(prev => [newPrayer, ...prev].slice(0, 4)); // keep max 4 items on screen
        }, 3500);

        return () => {
            clearInterval(rippleInterval);
            clearInterval(prayerInterval);
        };
    }, [activeAtmosphere]);

    useEffect(() => {
        let animationFrameId: number;

        const tick = () => {
            ATMOSPHERES.forEach((atm, i) => {
                const audio = audioRefs.current[i];
                if (!audio) return;

                const isTarget = isPlaying && activeAtmosphere.id === atm.id;
                const targetVolume = isTarget ? 0.6 : 0;

                if (Math.abs(audio.volume - targetVolume) > 0.01) {
                    audio.volume += (targetVolume - audio.volume) * 0.05;

                    if (isTarget && audio.paused) {
                        const playPromise = audio.play();
                        if (playPromise !== undefined) {
                            playPromise.catch(() => { }); 
                        }
                    }
                } else {
                    audio.volume = targetVolume;
                    if (!isTarget && !audio.paused && audio.volume === 0) {
                        audio.pause();
                    }
                }
            });
            animationFrameId = requestAnimationFrame(tick);
        };

        tick();

        return () => cancelAnimationFrame(animationFrameId);
    }, [activeAtmosphere, isPlaying]);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
            setIsFullscreen(true);
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
                setIsFullscreen(false);
            }
        }
    };

    const handleAtmosphereChange = (atm: typeof ATMOSPHERES[0]) => {
        setActiveAtmosphere(atm);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        const { innerWidth, innerHeight } = window;
        const xPct = (e.clientX / innerWidth) - 0.5;
        const yPct = (e.clientY / innerHeight) - 0.5;
        rotateX.set(yPct * 20); 
        rotateY.set(xPct * -20);
    };

    return (
        <main
            className="fixed inset-0 bg-black overflow-hidden select-none cinematic-grain perspective-[1500px]"
            onMouseMove={handleMouseMove}
        >
            <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
            >
                <motion.div
                    animate={{
                        background: [
                            `radial-gradient(circle at 40% 40%, ${activeAtmosphere.color}15 0%, transparent 60%)`,
                            `radial-gradient(circle at 60% 60%, ${activeAtmosphere.color}15 0%, transparent 60%)`,
                            `radial-gradient(circle at 40% 40%, ${activeAtmosphere.color}15 0%, transparent 60%)`
                        ]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 opacity-80 blur-[150px] translate-z-[-500px]"
                />
                
                {/* Background Environment */}
                <div className="absolute inset-0 translate-z-[-200px]">
                    <Image
                        src="https://images.unsplash.com/photo-1549416878-b9ca9505ba72?auto=format&fit=crop&q=80&w=2400"
                        alt="Sanctuary Space"
                        fill
                        className="object-cover opacity-[0.25] brightness-[0.2] scale-125"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/80 via-transparent to-[#09090B]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#000000_90%)]" />

                {/* Massive cloud of Sacred Dust representing a FULL Tabernacle */}
                <div className="absolute inset-0 opacity-50 translate-z-[100px]">
                    {[...Array(300)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                y: [null, -150 - prng(i) * 100],
                                x: [null, (prng(i + 1) - 0.5) * 80],
                                opacity: [0, 0.7 + prng(i + 2) * 0.3, 0],
                                scale: [0, 1 + prng(i + 3), 0]
                            }}
                            transition={{ 
                                duration: 8 + prng(i + 4) * 12, 
                                repeat: Infinity, 
                                ease: "linear",
                                delay: prng(i + 5) * -20 // Start at different times
                            }}
                            className="absolute rounded-full blur-[1px]"
                            style={{ 
                                left: `${prng(i + 6) * 100}%`, 
                                top: `${prng(i + 7) * 100 + 10}%`,
                                width: `${prng(i + 8) * 3 + 2}px`,
                                height: `${prng(i + 9) * 3 + 2}px`,
                                backgroundColor: prng(i + 10) > 0.5 ? activeAtmosphere.color : '#FFFFFF'
                            }}
                        />
                    ))}
                </div>
            </motion.div>

            {ATMOSPHERES.map((atm, i) => (
                <audio
                    key={atm.id}
                    ref={el => { audioRefs.current[i] = el; }}
                    src={atm.audioUrl}
                    loop
                />
            ))}

            <div className={`absolute top-8 left-8 z-50 transition-opacity duration-1000 ${isFullscreen ? "opacity-0 hover:opacity-100" : "opacity-100"}`}>
                <Link
                    href="/pray"
                    className="flex items-center gap-4 text-white/50 hover:text-white transition-all group"
                >
                    <div className="w-14 h-14 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md flex items-center justify-center group-hover:border-[#F6CF4B]/40 group-hover:bg-[#F6CF4B]/10 transition-all">
                        <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase tracking-[0.4em] font-black text-[#F6CF4B]">The Portal</span>
                        <span className="text-sm font-bold font-[family-name:var(--font-playfair)] tracking-wide">Exit Tabernacle</span>
                    </div>
                </Link>
            </div>

            <div className={`absolute top-8 right-8 z-50 flex flex-col gap-4 transition-opacity duration-1000 ${isFullscreen ? "opacity-0 hover:opacity-100" : "opacity-100"}`}>
                <button
                    onClick={toggleFullscreen}
                    className="w-14 h-14 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
                    title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                >
                    {isFullscreen ? <Minimize2 className="w-6 h-6" /> : <Maximize2 className="w-6 h-6" />}
                </button>
                <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className={`w-14 h-14 rounded-full border backdrop-blur-md flex items-center justify-center transition-all duration-500 ${isPlaying ? "text-black bg-[#F6CF4B] border-[#F6CF4B] shadow-[0_0_40px_rgba(246,207,75,0.4)]" : "border-white/10 bg-white/[0.03] text-white/50 hover:text-white hover:border-[#F6CF4B]/40"}`}
                    title={isPlaying ? "Silence Atmosphere" : "Ignite Atmosphere"}
                >
                    <Flame className={`w-6 h-6 ${isPlaying ? "animate-pulse" : ""}`} />
                </button>
            </div>

            <div className={`absolute left-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-8 transition-opacity duration-1000 ${isFullscreen ? "opacity-0 hover:opacity-100" : "opacity-100"}`}>
                {ATMOSPHERES.map(atm => (
                    <button
                        key={atm.id}
                        onClick={() => handleAtmosphereChange(atm)}
                        className="group relative flex items-center gap-6"
                    >
                        <div className={`w-1.5 h-10 rounded-full transition-all duration-500 ${activeAtmosphere.id === atm.id ? getAtmBgAndShadow(atm.color) : "bg-white/10 group-hover:bg-white/40"}`} />
                        <div className="flex flex-col items-start translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                            <span className={`text-[10px] uppercase tracking-[0.3em] font-black ${getAtmTextColor(atm.color)}`}>{atm.name}</span>
                            <span className="text-[9px] text-white/40 uppercase tracking-[0.1em] mt-1 whitespace-nowrap">{atm.description}</span>
                        </div>
                    </button>
                ))}
            </div>

            {/* The Tabernacle Globe / Orbits */}
            <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
                <motion.div
                    animate={{ rotateZ: 360 }}
                    transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
                    className="relative w-[130vh] h-[130vh] rounded-full"
                    style={{ transformStyle: "preserve-3d" }}
                >
                    <AnimatePresence>
                        {ripples.map((ripple, i) => (
                            <motion.div
                                key={ripple.id}
                                initial={{ scale: 0, opacity: 0, y: 150, x: `${ripple.x}%`, z: prng(ripple.id + 1) * 200 - 100 }}
                                animate={{
                                    scale: [1, 4, 1.5],
                                    opacity: [0, 0.5, 0],
                                    y: -300,
                                    x: [`${ripple.x}%`, `${ripple.x + (prng(ripple.id + 2) - 0.5) * 20}%`],
                                    z: [0, prng(ripple.id + 3) * 200, 50],
                                    backgroundColor: ripple.color,
                                    boxShadow: `0 0 80px ${ripple.color}60`
                                }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 12, ease: "easeInOut" }}
                                className="absolute rounded-full blur-2xl mix-blend-screen w-[120px] h-[120px]"
                                style={{ top: `${ripple.y}%`, left: 0 }}
                            />
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Center Core */}
                <div className="absolute flex flex-col items-center justify-center text-center translate-z-[150px]">
                    <motion.div
                        animate={{
                            scale: isPlaying ? [1, 1.2, 1] : 1,
                            opacity: [0.5, 0.9, 0.5]
                        }}
                        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute w-[80vh] h-[80vh] rounded-full blur-[100px]"
                        style={{ background: `radial-gradient(circle, ${activeAtmosphere.color}25 0%, transparent 60%)` }}
                    />
                    <div className="relative z-10 flex flex-col items-center">
                        <motion.div
                            animate={{
                                rotate: [0, 2, -2, 0],
                                scale: [1, 1.05, 1]
                            }}
                            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <Cross className={`w-24 h-24 opacity-90 mb-12 ${getCrossStyle(activeAtmosphere.color)}`} />
                        </motion.div>
                        <h1 className={`text-7xl md:text-9xl font-bold text-white font-[family-name:var(--font-playfair)] tracking-tighter mb-8 leading-none drop-shadow-2xl`}>
                            The Sanctuary<br /><span className={`italic ${getAtmTextColor(activeAtmosphere.color)}`}>of Presence</span>
                        </h1>
                        <div className="flex items-center justify-center gap-8 opacity-60 mt-4">
                            <div className={`h-[2px] w-24 bg-gradient-to-r from-transparent ${getToColor(activeAtmosphere.color)}`} />
                            <p className={`text-[12px] uppercase font-black tracking-[1em] whitespace-nowrap drop-shadow-lg ${getAtmTextColor(activeAtmosphere.color)}`}>High Holy Place</p>
                            <div className={`h-[2px] w-24 bg-gradient-to-l from-transparent ${getToColor(activeAtmosphere.color)}`} />
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* LIVE FEED: Popping in Prayer Requests */}
            <div className="absolute bottom-12 left-12 z-20 flex flex-col flex-col-reverse gap-4 max-w-lg pointer-events-none perspective-[1000px]">
                <AnimatePresence mode="popLayout">
                    {prayerFeed.map((prayer) => (
                        <motion.div
                            key={prayer.uniqueId}
                            layout
                            initial={{ opacity: 0, scale: 0.8, x: -50, rotateX: 20, filter: "blur(10px)" }}
                            animate={{ opacity: 1, scale: 1, x: 0, rotateX: 0, filter: "blur(0px)" }}
                            exit={{ opacity: 0, scale: 0.9, x: -20, filter: "blur(10px)", transition: { duration: 0.5 } }}
                            transition={{ type: "spring", stiffness: 350, damping: 25 }}
                            className={`bg-[#060608]/90 backdrop-blur-3xl border ${getBorderColor30(activeAtmosphere.color)} rounded-3xl p-6 shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] relative overflow-hidden`}
                        >
                            <div className={`absolute top-0 right-0 w-32 h-32 blur-[50px] opacity-20 pointer-events-none ${getBgColor(activeAtmosphere.color)}`} />
                            
                            <div className="flex items-center justify-between mb-4 relative z-10">
                                <div className="flex items-center gap-3">
                                    <div className="relative flex items-center justify-center w-2.5 h-2.5">
                                        <div className={`w-full h-full rounded-full animate-ping absolute opacity-60 ${getBgColor(activeAtmosphere.color)}`} />
                                        <div className={`w-1.5 h-1.5 rounded-full relative ${getBgColor(activeAtmosphere.color)}`} />
                                    </div>
                                    <span className="text-white/80 text-[10px] uppercase font-black tracking-widest leading-none">
                                        {prayer.user}
                                    </span>
                                </div>
                                <span className="text-white/30 text-[9px] uppercase font-bold tracking-[0.2em] bg-white/5 py-1 px-3 rounded-full border border-white/5">
                                    {prayer.location}
                                </span>
                            </div>

                            <p className="text-white/90 font-[family-name:var(--font-playfair)] text-xl leading-snug relative z-10 drop-shadow-md">
                                "{prayer.content}"
                            </p>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div className="absolute bottom-16 right-16 flex items-center gap-6 z-20">
                <div className="flex flex-col items-end opacity-60">
                    <span className="text-[10px] uppercase tracking-[0.3em] font-black text-white/50 mb-1">Atmosphere Engine</span>
                    <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: activeAtmosphere.color }}>
                        {isPlaying ? "Active Spectrum" : "Silenced"}
                    </span>
                </div>
                <div className="flex gap-2 items-end h-12 w-16">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <motion.div
                            key={i}
                            animate={isPlaying ? { height: ["20%", "100%", "40%", "90%", "30%"] } : { height: "10%" }}
                            transition={{ duration: 1.2 + prng(i + 50), repeat: Infinity, ease: "easeInOut" }}
                            className="w-[2px] rounded-full opacity-80"
                            style={{ 
                                backgroundColor: activeAtmosphere.color, 
                                boxShadow: `0 0 15px ${activeAtmosphere.color}90` 
                            }}
                        />
                    ))}
                </div>
            </div>
        </main>
    );
}
