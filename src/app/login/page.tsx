"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Mail, Lock, Loader2 } from "lucide-react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { login } = useAuth();
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate login delay for effect
        setTimeout(() => {
            login(email);
            router.push("/learn");
        }, 800);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#09090B] relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-[url('/images/hero-new.png')] bg-cover bg-center opacity-20 blur-xl scale-110" />
            <div className="absolute inset-0 bg-black/60" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 w-full max-w-md p-8 bg-[#060608]/80 backdrop-blur-3xl border border-white/10 rounded-3xl shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)]"
            >
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2 font-[family-name:var(--font-playfair)]">Welcome Back</h1>
                    <p className="text-white/60 text-sm">Continue your journey with the Word.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/50 uppercase tracking-wider ml-1">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 w-5 h-5" />
                            <input
                                type="email"
                                required
                                aria-label="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full h-12 pl-12 pr-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-[#FFD400]/50 focus:bg-white/10 transition-all"
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/50 uppercase tracking-wider ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 w-5 h-5" />
                            <input
                                type="password"
                                required
                                aria-label="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full h-12 pl-12 pr-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-[#FFD400]/50 focus:bg-white/10 transition-all"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-14 mt-6 bg-[#FFD400] hover:bg-[#F0C800] text-black font-bold rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100"
                    >
                        {isSubmitting ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <>
                                Start Learning <ArrowRight className="w-5 h-5" />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8 pt-6 border-t border-white/10 text-center">
                    <p className="text-white/40 text-sm mb-4">Don&apos;t have an account?</p>
                    <button
                        onClick={() => {
                            login("guest@jesusendlessgrace.com");
                            router.push("/learn");
                        }}
                        className="text-[#FFD400] text-sm font-semibold hover:underline"
                    >
                        Continue as Guest
                    </button>
                </div>

                <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                    <Link href="/" className="flex items-center gap-2 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 hover:bg-white/10 transition-all">
                        <span className="text-white/60 text-xs font-medium">← Back to Home</span>
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
