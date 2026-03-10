import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Our Story",
    description: "Learn about the mission of Jesus Endless Grace. Creating free spiritual resources for a global community to encounter God's love.",
};

export default function AboutLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
