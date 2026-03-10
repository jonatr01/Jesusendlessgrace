import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Global Outreach",
    description: "Join our mission to share the love of Jesus through compassion and action across the world.",
};

export default function OutreachLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
