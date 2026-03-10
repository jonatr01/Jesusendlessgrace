import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Newsletter | JesusEndlessGrace",
    description: "Stay connected with the latest updates, devotionals, and mission news from JesusEndlessGrace.",
};

export default function NewsletterLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
