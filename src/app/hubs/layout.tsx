import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Connect Hubs | JesusEndlessGrace",
    description: "Find your local connection points. Explore our global network of hubs for community, prayer, and growth.",
};

export default function HubsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
