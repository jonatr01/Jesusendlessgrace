import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "The Gospel",
    description: "Experience the story of Jesus - a journey from brokenness to resurrection. Discover the life that changes everything.",
};

export default function GospelLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
