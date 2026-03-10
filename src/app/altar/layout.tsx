import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Global Altar",
    description: "Enter a sacred digital space for contemplation and worship. Sync your heart with a global community of believers.",
};

export default function AltarLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
