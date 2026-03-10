"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { Navbar, Footer } from "@/components/layout";

export default function PrivacyPage() {
    return (
        <div className="bg-[#09090B] min-h-screen text-white font-[family-name:var(--font-inter)] relative overflow-hidden cinematic-grain">
            <Navbar />

            {/* Cinematic Background Atmosphere */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#F6CF4B]/[0.03] rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
                {/* Cross motif faint glow */}
                <div className="absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 w-[1px] h-96 bg-gradient-to-b from-transparent via-white/[0.05] to-transparent" />
                <div className="absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-[1px] bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
            </div>

            <main className="pt-40 pb-32 relative z-10">
                <div className="max-w-4xl mx-auto px-6">
                    {/* Hero Section */}
                    <div className="text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/10 mb-8 backdrop-blur-md"
                        >
                            <ShieldCheck className="w-4 h-4 text-[#F6CF4B]" />
                            <span className="text-white/70 text-[10px] font-bold uppercase tracking-[0.3em]">Trust & Transparency</span>
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-6xl md:text-8xl font-bold font-[family-name:var(--font-playfair)] tracking-tighter mb-6 drop-shadow-2xl"
                        >
                            Privacy <span className="text-[#F6CF4B] italic drop-shadow-[0_0_40px_currentColor]">Policy</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-white/50 text-xl md:text-2xl font-[family-name:var(--font-inter)] mx-auto max-w-2xl tracking-tight leading-relaxed"
                        >
                            We honor your privacy with the same grace and respect that guides everything we do.
                        </motion.p>
                    </div>

                    {/* Content Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="p-8 md:p-16 rounded-[3rem] bg-[#060608]/90 backdrop-blur-3xl border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-80 h-80 bg-[#F6CF4B]/5 blur-[100px] rounded-full pointer-events-none" />

                        <div className="prose prose-invert prose-lg md:prose-xl max-w-none prose-headings:font-[family-name:var(--font-playfair)] prose-headings:text-white prose-headings:font-bold prose-p:text-white/60 prose-p:font-[family-name:var(--font-inter)] prose-p:leading-relaxed prose-a:text-[#F6CF4B] prose-a:no-underline hover:prose-a:text-[#F6CF4B]/80 prose-li:text-white/60 prose-strong:text-white/90">
                            <p className="text-sm font-bold tracking-widest uppercase text-white/30 mb-12">Last updated: {new Date().toLocaleDateString()}</p>

                            <h3 className="text-3xl mt-12 mb-6">1. Introduction</h3>
                            <p>
                                Jesus Endless Grace ("we," "our," or "us") respects your privacy and is committed to protecting your personal data.
                                This privacy policy will inform you as to how we look after your personal data when you visit our website
                                (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.
                            </p>

                            <div className="w-16 h-px bg-white/10 my-10" />

                            <h3 className="text-3xl mt-12 mb-6">2. Data We Collect</h3>
                            <p>
                                We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:
                            </p>
                            <ul className="space-y-4 my-6">
                                <li className="pl-2 border-l-2 border-[#F6CF4B]/30"><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
                                <li className="pl-2 border-l-2 border-[#F6CF4B]/30"><strong>Contact Data</strong> includes email address and telephone number.</li>
                                <li className="pl-2 border-l-2 border-[#F6CF4B]/30"><strong>Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform and other technology on the devices you use to access this website.</li>
                            </ul>

                            <div className="w-16 h-px bg-white/10 my-10" />

                            <h3 className="text-3xl mt-12 mb-6">3. How We Use Your Data</h3>
                            <p>
                                We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                            </p>
                            <ul className="space-y-4 my-6">
                                <li className="pl-2 border-l-2 border-[#F6CF4B]/30">To provide the resources and services you request (e.g., prayer requests, newsletters).</li>
                                <li className="pl-2 border-l-2 border-[#F6CF4B]/30">To improve our website, products/services, marketing, and relationships.</li>
                                <li className="pl-2 border-l-2 border-[#F6CF4B]/30">To comply with a legal or regulatory obligation.</li>
                            </ul>

                            <div className="w-16 h-px bg-white/10 my-10" />

                            <h3 className="text-3xl mt-12 mb-6">4. Data Security</h3>
                            <p>
                                We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.
                            </p>

                            <div className="w-16 h-px bg-white/10 my-10" />

                            <h3 className="text-3xl mt-12 mb-6">5. Contact Us</h3>
                            <p>
                                If you have any questions about this privacy policy, please contact us at: <a href="mailto:hello@jesusendlessgrace.com" className="font-bold">hello@jesusendlessgrace.com</a>.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </div>
    );
}


