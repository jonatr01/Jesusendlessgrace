import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy | JesusEndlessGrace",
    description: "Learn how we protect your data and ensure your safety as you navigate our global Christian platform.",
};

export default function PrivacyLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
