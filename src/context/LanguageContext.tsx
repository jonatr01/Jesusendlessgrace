"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import en from "@/locales/en.json";
import ar from "@/locales/ar.json";
import fa from "@/locales/fa.json";
import ur from "@/locales/ur.json";

type Language = "en" | "ar" | "fa" | "ur";
type Translations = typeof en;

interface LanguageContextType {
    language: Language;
    t: Translations;
    setLanguage: (lang: Language) => void;
    direction: "ltr" | "rtl";
    dir: "ltr" | "rtl";
}

const translations: Record<Language, Translations> = { en, ar, fa, ur };

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguageState] = useState<Language>("en");

    useEffect(() => {
        const savedLang = localStorage.getItem("divine_language") as Language;
        if (savedLang && translations[savedLang]) {
            // Defer state update to next tick to avoid cascading render warning
            setTimeout(() => setLanguageState(savedLang), 0);
        }
    }, []);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem("divine_language", lang);
        document.documentElement.setAttribute("dir", lang === "en" ? "ltr" : "rtl");
        document.documentElement.setAttribute("lang", lang);
    };

    const direction = language === "en" ? "ltr" : "rtl";

    return (
        <LanguageContext.Provider value={{ language, t: translations[language], setLanguage, direction, dir: direction }}>
            <div dir={direction}>
                {children}
            </div>
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) throw new Error("useLanguage must be used within LanguageProvider");
    return context;
}
