"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, User } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import LanguageSwitcher from "../ui/LanguageSwitcher";

import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
    { label: "home", href: "/" },
    { label: "gospel", href: "/gospel" },
    { label: "pray", href: "/pray" },
    { label: "grow", href: "/grow" },
    { label: "media", href: "/media" },
    { label: "altar", href: "/altar" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { t, direction } = useLanguage();
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-[#060608]/90 backdrop-blur-3xl border-b border-white/5 py-3 shadow-[0_20px_40px_rgba(0,0,0,0.8)]" : "bg-transparent py-8"
                }`}
        >
            <nav className="max-w-[1400px] mx-auto px-6 md:px-10 h-14 flex items-center justify-between" role="navigation" aria-label="Main Navigation">
                {/* Logo — Strategic Brand Formatting */}
                <Link href="/" className="relative z-10 flex items-center gap-5 group">
                    {/* Cross Icon - Slightly Larger */}
                    <div className="relative group-hover:scale-105 transition-transform duration-300">
                        <Image
                            src="/logo.svg"
                            alt="Jesus Endless Grace"
                            width={42}
                            height={42}
                            className="invert brightness-0 [filter:invert(1)_brightness(2)]"
                        />
                    </div>
                    <div className="flex flex-col justify-center">
                        <span className="text-[17px] font-bold text-white leading-none tracking-tight font-[family-name:var(--font-playfair)]">
                            Jesus
                        </span>
                        <span className="text-[13px] font-medium text-[var(--gold-text)] leading-none font-[family-name:var(--font-playfair)] mt-1">
                            Endless Grace
                        </span>
                    </div>

                </Link>

                {/* Desktop Nav — Clean, No Hard Animation, Thin Line */}
                <div className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
                    {NAV_LINKS.map((link) => {
                        const isActive = pathname === link.href;
                        const translatedLabel = (t.common.nav as any)[link.label] || link.label;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="relative group py-2"
                            >
                                <span
                                    className={`text-[14px] tracking-wide transition-colors duration-200 font-[family-name:var(--font-inter)] font-medium ${isActive ? "text-[#F2F2F2]" : "text-[rgba(242,242,242,0.65)] group-hover:text-[rgba(242,242,242,0.95)]"
                                        }`}
                                >
                                    {translatedLabel}
                                </span>
                                {/* Active/Hover Underline - Glow enhanced */}
                                <span
                                    className={`absolute bottom-0 left-0 h-[2px] bg-[var(--gold-text)] transition-all duration-300 ${isActive ? "w-full opacity-100 shadow-[0_0_15px_var(--gold-text)]" : "w-full opacity-0 group-hover:opacity-100"
                                        }`}
                                />
                            </Link>
                        );
                    })}
                </div>

                {/* Desktop CTA — "Give" button and Dashboard */}
                <div className="hidden lg:flex items-center gap-4">
                    <LanguageSwitcher />
                    <Link
                        href="/dashboard"
                        className="p-2 text-white/40 hover:text-[#F6CF4B] transition-colors"
                        title="Your Dashboard"
                    >
                        <User size={20} />
                    </Link>
                    <Link
                        href="/donate"
                        className="inline-flex items-center justify-center h-8 px-5 bg-[var(--gold-button)] text-[#000000] !text-[#000000] text-[13px] font-semibold rounded-[var(--radius-lg)] hover:bg-[var(--gold-hover)] hover:text-[#000000] hover:!text-[#000000] hover:shadow-[0_0_20px_rgba(255,216,77,0.3)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 font-[family-name:var(--font-inter)] [color:#000000]"
                    >
                        {t.common.nav.give}
                    </Link>
                </div>

                {/* Mobile Menu Button - Lighter */}
                <button
                    className="lg:hidden p-2 text-white/90 hover:text-white transition-colors"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle mobile menu"
                    aria-expanded={mobileMenuOpen}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed inset-y-0 right-0 w-full sm:w-[300px] bg-[#060608]/95 backdrop-blur-3xl border-l border-white/10 p-8 flex flex-col gap-6 shadow-[0_0_80px_rgba(0,0,0,0.9)] z-50 overflow-y-auto"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <LanguageSwitcher />
                            <button
                                onClick={() => setMobileMenuOpen(false)}
                                className="p-2 text-white/60 hover:text-white transition-colors"
                                aria-label="Close menu"
                            >
                                <X size={28} />
                            </button>
                        </div>

                        <div className="flex flex-col gap-2">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`text-xl font-medium py-5 border-b border-white/5 active:bg-white/5 transition-colors ${pathname === link.href ? "text-[var(--gold-text)]" : "text-white/80"
                                        }`}
                                    onClick={() => setMobileMenuOpen(false)}
                                    aria-current={pathname === link.href ? "page" : undefined}
                                >
                                    {(t.common.nav as any)[link.label] || link.label}
                                </Link>
                            ))}
                        </div>

                        <div className="mt-8 flex flex-col gap-4">
                            <Link
                                href="/dashboard"
                                className="flex items-center justify-center h-[52px] border border-white/10 text-white font-medium text-[16px] rounded-[var(--radius-lg)] hover:bg-white/5 transition-all"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <User className="w-5 h-5 mr-3" />
                                {t.common.nav.dashboard || "Dashboard"}
                            </Link>
                            <Link
                                href="/donate"
                                className="flex items-center justify-center h-[52px] bg-[var(--gold-button)] text-[#000000] font-bold text-[16px] rounded-[var(--radius-lg)] hover:bg-[var(--gold-hover)] hover:text-[#000000] hover:shadow-[0_0_24px_rgba(255,216,77,0.3)] transition-all active:scale-[0.98]"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {t.common.nav.give}
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
