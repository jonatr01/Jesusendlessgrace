"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import {
    MessageSquare, X, Send, Sparkles, Wand2, Compass, BookOpen, Trophy,
    Wind, Sun, CloudRain, Heart as HeartIcon
} from "lucide-react";
import { MOOD_RESPONSES } from "@/lib/spiritualData";

/* ─── AI Response Logic ─── */
const getAIResponse = (input: string) => {
    const lower = input.toLowerCase();
    if (lower.includes("peace")) return "Peace is not the absence of trouble, but the presence of a Person. Jesus is with you in this boat.";
    if (lower.includes("prayer") || lower.includes("pray")) return "Prayer is the breath of the soul. Would you like to enter 'The Global Tabernacle' for a focused session?";
    if (lower.includes("grace")) return "Grace is getting what you do not deserve, and not getting what you do deserve. It's a gift, free for you today.";
    return "I am here to guide your soul. Ask me about scripture, prayer, or how to grow closer to the Light.";
};

const QUESTS = [
    { id: "silence", title: "5 Minutes of Silence", desc: "Sit quietly and listen for the still, small voice.", xp: 50 },
    { id: "intercede", title: "Global Intercession", desc: "Enter the Tabernacle and pray for someone on the other side of the world.", xp: 75 },
    { id: "scripture", title: "Word Meditation", desc: "Read John 1:1-5 in Focus Mode.", xp: 60 }
];

export default function DivineGuide() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ role: "user" | "bot"; content: string }[]>([
        { role: "bot", content: "Presence detected. How may I light your path today?" }
    ]);
    const [input, setInput] = useState("");
    const [activeQuest, setActiveQuest] = useState<typeof QUESTS[0] | null>(null);
    const [auraIntensity, setAuraIntensity] = useState(1);
    const [whisper, setWhisper] = useState<string | null>(null);
    const [isScanning, setIsScanning] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const WHISPERS = [
        "Your growth is being noticed in the heavens.",
        "Peace is a choice you can make right now.",
        "The Word is a lamp to your feet today.",
        "You are loved with an everlasting love."
    ];

    // ─── Proactive Behavior (Soul Scanning) ───
    useEffect(() => {
        const lastAction = localStorage.getItem("last_divine_action");
        const academyXP = parseInt(localStorage.getItem("academy_xp") || "0");

        if (isOpen && messages.length === 1) {
            if (academyXP > 100 && !lastAction) {
                setMessages([{ role: "bot", content: "I see you've been growing in the Academy. You are a seed of grace becoming a tree of life. What is on your heart?" }]);
            } else if (lastAction === "bible_read") {
                setMessages([{ role: "bot", content: "The Word is alive in you. Do you have questions about what you just read?" }]);
            }
        }
    }, [isOpen, messages.length]); // Added messages.length to dependencies

    // ─── Quest Activation ───
    useEffect(() => {
        const timer = setTimeout(() => {
            if (isOpen && !activeQuest && messages.length > 2) {
                const randomQuest = QUESTS[Math.floor(Math.random() * QUESTS.length)];
                setActiveQuest(randomQuest);
            }
        }, 10000);
        return () => clearTimeout(timer);
    }, [isOpen, messages, activeQuest]);

    // ─── Grace Whispers (Proactive Proximity) ───
    useEffect(() => {
        const interval = setInterval(() => {
            if (!isOpen && Math.random() > 0.7) {
                const randomWhisper = WHISPERS[Math.floor(Math.random() * WHISPERS.length)];
                setWhisper(randomWhisper);
                setTimeout(() => setWhisper(null), 5000);
            }
        }, 30000);
        return () => clearInterval(interval);
    }, [isOpen]);

    // Scroll to bottom effect
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, activeQuest]); // Added activeQuest to dependencies

    const handleSend = () => {
        if (!input.trim()) return;
        const newMessages = [...messages, { role: "user" as const, content: input }];
        setMessages(newMessages);
        setInput("");
        setIsScanning(true);

        setTimeout(() => {
            setMessages([...newMessages, { role: "bot", content: getAIResponse(input) }]);
            setIsScanning(false);
        }, 1500);
    };

    const handleMoodSelect = (moodKey: string) => {
        const mood = MOOD_RESPONSES[moodKey];
        if (!mood) return;

        setIsScanning(true);
        const userMsg = { role: "user" as const, content: `I am feeling ${moodKey}.` };
        const botMsg = {
            role: "bot" as const,
            content: `${mood.message}\n\nReflect on this: "${mood.scripture}" (${mood.ref})\n\nAtmosphere recommended: ${mood.atmosphere}`
        };

        setTimeout(() => {
            setMessages([...messages, userMsg, botMsg]);
            setIsScanning(false);
        }, 1200);
    };

    return (
        <div className="fixed bottom-8 right-8 z-[2000] flex flex-col items-end pointer-events-auto">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="w-[380px] h-[550px] bg-[#060608]/90 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] flex flex-col overflow-hidden mb-6"
                    >
                        {/* Header */}
                        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-[#F6CF4B]/5 to-transparent">
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <motion.div
                                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                                        transition={{ duration: 4, repeat: Infinity }}
                                        className="absolute inset-0 bg-[#F6CF4B] rounded-full blur-md"
                                    />
                                    <div className="w-10 h-10 rounded-full bg-[#F6CF4B] flex items-center justify-center relative shadow-[0_0_15px_rgba(246,207,75,0.3)]">
                                        <Sparkles className="w-5 h-5 text-black" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-sm tracking-tight font-[family-name:var(--font-playfair)]">Divine Guide</h3>
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/30">Active Intelligence</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 text-white/20 hover:text-white transition-colors"
                                title="Minimize Guide"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Chat Messages */}
                        <div
                            ref={scrollRef}
                            className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide"
                        >
                            {messages.map((msg, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: msg.role === "user" ? 10 : -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    <div className={`
                                        max-w-[85%] p-5 rounded-3xl text-sm leading-relaxed
                                        ${msg.role === "user"
                                            ? "bg-white/5 border border-white/10 text-white/80"
                                            : "bg-[#F6CF4B]/5 border border-[#F6CF4B]/10 text-[#F6CF4B]/90 font-[family-name:var(--font-playfair)] italic text-base"
                                        }
                                    `}>
                                        {msg.content}
                                    </div>
                                </motion.div>
                            ))}

                            {isScanning && (
                                <motion.div
                                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                    className="relative h-1 w-full bg-white/5 overflow-hidden rounded-full"
                                >
                                    <motion.div
                                        animate={{ x: ["-100%", "100%"] }}
                                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#F6CF4B] to-transparent"
                                    />
                                </motion.div>
                            )}

                            {/* Active Quest Notification */}
                            <AnimatePresence>
                                {activeQuest && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        className="p-6 rounded-3xl bg-emerald-400/10 border border-emerald-400/20"
                                    >
                                        <div className="flex items-center gap-3 mb-3">
                                            <Trophy className="w-4 h-4 text-emerald-400" />
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Sovereign Quest</span>
                                        </div>
                                        <h4 className="text-white font-bold mb-1">{activeQuest.title}</h4>
                                        <p className="text-white/40 text-xs mb-4 leading-relaxed">{activeQuest.desc}</p>
                                        <button
                                            onClick={() => setActiveQuest(null)}
                                            className="w-full py-2.5 rounded-xl bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all text-[10px] font-bold uppercase tracking-widest"
                                        >
                                            Accept & Embark (+{activeQuest.xp} XP)
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Input Area */}
                        <div className="p-8 border-t border-white/5 bg-black/40">
                            {/* Soul Check Moods */}
                            <div className="flex items-center justify-between mb-6 px-2">
                                {[
                                    { key: "anxious", icon: Wind, color: "text-blue-400" },
                                    { key: "seeking", icon: Compass, color: "text-[#F6CF4B]" },
                                    { key: "heavy", icon: CloudRain, color: "text-purple-400" },
                                    { key: "joyous", icon: Sun, color: "text-orange-400" }
                                ].map((m) => (
                                    <button
                                        key={m.key}
                                        onClick={() => handleMoodSelect(m.key)}
                                        className="group flex flex-col items-center gap-2"
                                        title={`Feeling ${m.key}?`}
                                    >
                                        <div className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 group-hover:border-[#F6CF4B]/30 transition-all ${m.color}`}>
                                            <m.icon className="w-5 h-5" />
                                        </div>
                                        <span className="text-[7px] font-black uppercase tracking-widest text-white/20 group-hover:text-white/40">{m.key}</span>
                                    </button>
                                ))}
                            </div>

                            <div className="relative">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                                    placeholder="Speak your soul..."
                                    title="Divine Guide Input"
                                    className="w-full h-14 bg-[#060608]/80 border border-white/10 shadow-[inner_0_0_15px_rgba(0,0,0,0.5)] rounded-2xl px-6 pr-14 text-white placeholder:text-white/20 focus:outline-none focus:border-[#F6CF4B]/40 transition-colors"
                                />
                                <button
                                    onClick={handleSend}
                                    className="absolute right-2 top-2 w-10 h-10 rounded-xl bg-[#F6CF4B] flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-all"
                                    title="Send Message"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Whisper Toast */}
            <AnimatePresence>
                {whisper && !isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: 20, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="absolute bottom-20 right-0 mb-4 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl w-64 shadow-2xl pointer-events-none"
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="w-3 h-3 text-[#F6CF4B]" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Grace Whisper</span>
                        </div>
                        <p className="text-white font-medium text-xs leading-relaxed italic">&ldquo;{whisper}&rdquo;</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <motion.button
                onClick={() => {
                    setIsOpen(!isOpen);
                    setWhisper(null);
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`
                    w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 relative
                    ${isOpen ? "bg-white text-black" : "bg-[#F6CF4B] text-black hover:shadow-[0_0_50px_rgba(246,207,75,0.4)]"}
                `}
            >
                {isOpen ? <X className="w-7 h-7" /> : <Wand2 className="w-7 h-7" />}

                {/* Notification Badge */}
                {(!isOpen && whisper) && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-black rounded-full border-2 border-[#F6CF4B] flex items-center justify-center text-[10px] font-bold animate-bounce">
                        1
                    </span>
                )}
            </motion.button>
        </div>
    );
}
