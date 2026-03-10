"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Send, Shield, Lock, ChevronDown } from "lucide-react";
import { Navbar, Footer } from "@/components/layout";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = ["Healing", "Family", "Guidance", "Financial", "Spiritual Growth", "Mental Health", "Peace", "Other"];

export default function SubmitPrayerPage() {
    const [formData, setFormData] = useState({
        title: "",
        body: "",
        category: "",
        name: "",
        anonymous: false,
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const newPrayer = {
            id: Date.now().toString(),
            name: formData.name || "Anonymous",
            initials: formData.name ? formData.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : "?",
            location: "Global Community", // Default for now
            flag: "🌍",
            category: formData.category,
            categoryColor: ["blue", "purple", "teal", "rose", "orange", "amber"][Math.floor(Math.random() * 6)],
            text: formData.body,
            prayedCount: 1,
            time: "Just now",
            urgent: formData.category === "Urgent"
        };

        const localPrayersRaw = localStorage.getItem("local_prayers");
        const localPrayers = localPrayersRaw ? JSON.parse(localPrayersRaw) : [];
        localStorage.setItem("local_prayers", JSON.stringify([newPrayer, ...localPrayers]));

        setSubmitted(true);
    };

    if (submitted) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen flex items-center justify-center bg-[var(--background)] px-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-lg w-full text-center"
                    >
                        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/20">
                            <Send className="w-8 h-8 text-green-500" />
                        </div>
                        <h1 className="text-3xl text-white font-bold mb-4">Prayer Submitted</h1>
                        <p className="text-white/95 text-lg mb-8 leading-relaxed font-[family-name:var(--font-inter)]">
                            Thank you for sharing your heart. Your prayer has been received and will be lifted up by our community.
                        </p>
                        <div className="flex flex-col gap-3">
                            <Link href="/pray" className="h-12 flex items-center justify-center px-6 bg-[#F6CF4B] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] font-bold rounded-lg hover:shadow-[0_0_20px_rgba(200,169,96,0.2)] transition-all">
                                Return to Prayer Wall
                            </Link>
                        </div>
                    </motion.div>
                </main>
            </>
        )
    }

    return (
        <>
            <Navbar />
            <main className="pt-24 min-h-screen bg-[var(--background)]">
                <div className="max-w-6xl mx-auto px-6 py-12">

                    <Link href="/pray" className="inline-flex items-center gap-2 text-white/95 hover:text-white transition-colors mb-8 text-sm font-medium">
                        <ArrowLeft className="w-4 h-4" /> Back to Wall
                    </Link>

                    <div className="grid lg:grid-cols-3 gap-12 lg:gap-24">
                        {/* LEFT: Content */}
                        <div className="lg:col-span-1">
                            <h1 className="text-4xl text-white font-bold mb-6">Share Your Request</h1>
                            <p className="text-white/95 text-lg leading-relaxed mb-8 font-[family-name:var(--font-inter)]">
                                You don't have to carry this alone. Let our global family pray with you.
                            </p>

                            <div className="space-y-6">
                                <div className="flex gap-4 p-4 bg-[#060608]/80 backdrop-blur-3xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-white/10 rounded-xl">
                                    <Shield className="w-6 h-6 text-[#F6CF4B]" />
                                    <div>
                                        <h3 className="text-white font-bold text-sm mb-1">Safe & Secure</h3>
                                        <p className="text-white/95 text-xs">All prayers are reviewed before posting.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 bg-[#060608]/80 backdrop-blur-3xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-white/10 rounded-xl">
                                    <Lock className="w-6 h-6 text-[#F6CF4B]" />
                                    <div>
                                        <h3 className="text-white font-bold text-sm mb-1">Anonymous Option</h3>
                                        <p className="text-white/95 text-xs">Choose to hide your details completely.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: Form */}
                        <div className="lg:col-span-2">
                            <form onSubmit={handleSubmit} className="space-y-8 bg-[#060608]/90 backdrop-blur-3xl shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] border border-white/10 p-8 md:p-10 rounded-2xl">

                                <div className="space-y-4">
                                    <label htmlFor="title" className="block text-white/80 text-sm font-bold uppercase tracking-wider">What can we pray for?</label>
                                    <input
                                        id="title"
                                        type="text"
                                        placeholder="Short title (e.g. Healing for my mom)"
                                        className="w-full h-14 bg-black/20 border border-white/10 rounded-lg px-4 text-white placeholder:text-white/60 focus:outline-none focus:border-[#F6CF4B]/50 transition-colors"
                                        required
                                        value={formData.title}
                                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <label htmlFor="category" className="block text-white/80 text-sm font-bold uppercase tracking-wider">Category</label>
                                        <div className="relative">
                                            <select
                                                id="category"
                                                className="w-full h-14 bg-black/20 border border-white/10 rounded-lg px-4 text-white appearance-none focus:outline-none focus:border-[#F6CF4B]/50 transition-colors cursor-pointer"
                                                required
                                                value={formData.category}
                                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                                            >
                                                <option value="" disabled className="text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">Select Category</option>
                                                {CATEGORIES.map(c => <option key={c} value={c} className="text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">{c}</option>)}
                                            </select>
                                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/70 pointer-events-none" />
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <label htmlFor="name" className="block text-white/80 text-sm font-bold uppercase tracking-wider">Your Name (Optional)</label>
                                        <input
                                            id="name"
                                            type="text"
                                            aria-label="Your Name"
                                            placeholder="Leave blank for anonymous"
                                            className="w-full h-14 bg-black/20 border border-white/10 rounded-lg px-4 text-white placeholder:text-white/60 focus:outline-none focus:border-[#F6CF4B]/50 transition-colors"
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="block text-white/80 text-sm font-bold uppercase tracking-wider">Prayer Details</label>
                                    <textarea
                                        rows={5}
                                        aria-label="Prayer Details"
                                        placeholder="Share as much or as little as you like..."
                                        className="w-full bg-black/20 border border-white/10 rounded-lg p-4 text-white placeholder:text-white/60 focus:outline-none focus:border-[#F6CF4B]/50 transition-colors resize-none font-[family-name:var(--font-inter)]"
                                        required
                                        value={formData.body}
                                        onChange={e => setFormData({ ...formData, body: e.target.value })}
                                    />
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        className="w-full h-14 bg-[#F6CF4B] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] font-bold rounded-lg hover:shadow-[0_0_30px_rgba(200,169,96,0.3)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 text-base"
                                    >
                                        Submit Request
                                    </button>
                                </div>

                            </form>
                        </div>

                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}




