import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Divine Legacy",
    description: "Curate and explore your spiritual journey. A digital heritage of faith for generations to come.",
};

export default function LegacyLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
