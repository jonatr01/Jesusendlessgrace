import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us | JesusEndlessGrace",
    description: "We are listening. Reach out with your questions, prayer requests, or stories. Connect with our global ministry team today.",
};

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
