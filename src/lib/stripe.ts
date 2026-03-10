import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
    console.warn("STRIPE_SECRET_KEY is not defined in environment variables. Using placeholder.");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder_for_build", {
    apiVersion: "2026-01-28.clover", // Using the latest stable version
    typescript: true,
});
