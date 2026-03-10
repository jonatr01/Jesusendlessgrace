import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms of Service | JesusEndlessGrace",
    description: "Read our terms of service and community guidelines for the JesusEndlessGrace platform.",
};

export default function TermsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
