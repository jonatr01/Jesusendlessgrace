"use client";

import { motion } from "framer-motion";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { GlobalAtmosphere } from "@/components/ui/GlobalAtmosphere";
import SanctuaryAudio from "@/components/ui/SanctuaryAudio";

interface ProvidersProps {
    children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
    const paypalOptions = {
        clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "test",
        currency: "USD",
        intent: "capture",
    };

    return (
        <LanguageProvider>
            <PayPalScriptProvider options={paypalOptions}>
                <AuthProvider>
                    <GlobalAtmosphere />
                    <SanctuaryAudio />
                    <motion.div
                        initial={{ opacity: 0, filter: "blur(10px)" }}
                        animate={{ opacity: 1, filter: "blur(0px)" }}
                        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {children}
                    </motion.div>
                </AuthProvider>
            </PayPalScriptProvider>
        </LanguageProvider>
    );
}
