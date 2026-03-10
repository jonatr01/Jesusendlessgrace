import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Submit Prayer | Jesus Endless Grace",
    description: "Submit your prayer request to our global community. We are here to pray with you and for you.",
    openGraph: {
        title: "Submit Prayer | Jesus Endless Grace",
        description: "Submit your prayer request to our global community.",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
