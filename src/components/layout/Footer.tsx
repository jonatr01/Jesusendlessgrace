"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Globe, Flame, Mail, Instagram, Youtube, Twitter } from "lucide-react";
import { motion } from "framer-motion";

import { useLanguage } from "@/context/LanguageContext";

const FOOTER_LINKS = [
    {
        title: "The Vision",
        links: [
            { label: "The Gospel", href: "/gospel" },
            { label: "Our Story", href: "/about" },
            { label: "Impact", href: "/impact" },
            { label: "Legacy", href: "/legacy" },
        ],
    },
    {
        title: "Community",
        links: [
            { label: "Prayer Wall", href: "/pray" },
            { label: "Daily Grow", href: "/grow" },
            { label: "Bible Study", href: "/bible" },
            { label: "Community", href: "/community" },
        ],
    },
    {
        title: "Experiences",
        links: [
            { label: "Media Hub", href: "/media" },
            { label: "Sacred Altar", href: "/altar" },
            { label: "Divine Stream", href: "/stream" },
            { label: "Local Hubs", href: "/hubs" },
            { label: "Memorial", href: "/memorial" },
        ],
    },
    {
        title: "Support",
        links: [
            { label: "Give Now", href: "/donate" },
            { label: "Mission Partners", href: "/donate" },
            { label: "Contact Us", href: "/contact" },
            { label: "FAQ", href: "/faq" },
        ],
    },
];

export default function Footer() {
    const { t } = useLanguage();
    return (
        <footer className="bg-[#060608] pt-32 pb-12 border-t border-white/[0.04] relative overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-20 [background:radial-gradient(circle_at_50%_100%,_rgba(246,207,75,0.05)_0%,_transparent_70%)]" />

            <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-24">

                    {/* Brand Column */}
                    <div className="lg:col-span-4 flex flex-col gap-8">
                        <Link href="/" className="flex items-center gap-4 group">
                            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-[#F6CF4B]/20 transition-all duration-500">
                                <Flame className="w-6 h-6 text-[#F6CF4B]" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-white leading-none tracking-tight font-[family-name:var(--font-playfair)]">Jesus</span>
                                <span className="text-sm font-medium text-[#F6CF4B] leading-none font-[family-name:var(--font-playfair)] mt-1.5 opacity-80">Endless Grace</span>
                            </div>
                        </Link>
                        <p className="text-white/50 text-lg leading-relaxed max-w-sm font-[family-name:var(--font-inter)]">
                            {t.common.footer.mission}
                        </p>
                        <div className="flex gap-4">
                            {[
                                { icon: Instagram, href: "#" },
                                { icon: Youtube, href: "#" },
                                { icon: Twitter, href: "#" }
                            ].map((social, i) => (
                                <Link
                                    key={i}
                                    href={social.href}
                                    className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-white/30 hover:bg-[#F6CF4B]/10 hover:text-[#F6CF4B] hover:border-[#F6CF4B]/20 transition-all duration-300"
                                >
                                    <social.icon className="w-5 h-5" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-4 gap-12 whitespace-nowrap">
                        {FOOTER_LINKS.map((section) => (
                            <div key={section.title} className="flex flex-col gap-6">
                                <h3 className="text-white font-bold text-sm uppercase tracking-[0.2em]">{section.title}</h3>
                                <ul className="flex flex-col gap-4">
                                    {section.links.map((link) => (
                                        <li key={link.label}>
                                            <Link href={link.href} className="text-white/40 text-[15px] hover:text-[#F6CF4B] transition-colors font-[family-name:var(--font-inter)]">
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Newsletter Column */}
                    <div className="lg:col-span-3">
                        <div className="p-8 rounded-[2rem] bg-[#060608]/80 border border-white/10 backdrop-blur-3xl shadow-[inset_0_0_40px_rgba(255,255,255,0.02)]">
                            <h3 className="text-white font-bold text-lg mb-4 font-[family-name:var(--font-playfair)]">Stay in the Light</h3>
                            <p className="text-white/40 text-sm mb-6 leading-relaxed font-[family-name:var(--font-inter)]">Weekly encouragement and community updates delivered to your heart.</p>
                            <form
                                className="flex flex-col gap-3"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    window.location.href = "/newsletter";
                                }}
                            >
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="h-12 px-4 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white placeholder:text-white/20 focus:outline-none focus:border-[#F6CF4B]/30 transition-all text-sm"
                                />
                                <button className="h-12 bg-[#F6CF4B] text-black font-bold rounded-xl text-sm hover:shadow-[0_0_20px_rgba(255,220,0,0.2)] transition-all active:scale-[0.98]">
                                    Subscribe
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-8">
                    <p className="text-white/20 text-xs tracking-widest uppercase font-[family-name:var(--font-inter)]">
                        &copy; {new Date().getFullYear()} {t.common.footer.rights}
                    </p>
                    <div className="flex gap-10">
                        <Link href="/privacy" className="text-white/20 text-xs uppercase tracking-widest hover:text-white transition-colors">Privacy</Link>
                        <Link href="/terms" className="text-white/20 text-xs uppercase tracking-widest hover:text-white transition-colors">Terms</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
