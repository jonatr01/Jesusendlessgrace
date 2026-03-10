import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Support the Mission",
    description: "Invest in the kingdom. Your support helps us provide free spiritual resources and reach more souls with the love of Jesus.",
};

export default function DonateLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
