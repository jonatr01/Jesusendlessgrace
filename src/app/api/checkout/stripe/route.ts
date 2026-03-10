import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function POST(req: Request) {
    try {
        const { amount, isMonthly, successUrl, cancelUrl } = await req.json();

        if (!amount || amount < 1) {
            return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
        }

        const priceData: {
            currency: string;
            product_data: { name: string; description: string };
            unit_amount: number;
            recurring?: { interval: "month" };
        } = {
            currency: "usd",
            product_data: {
                name: `Donation to JesusEndlessGrace${isMonthly ? " (Monthly)" : ""}`,
                description: "Thank you for your generosity and support of our ministry.",
            },
            unit_amount: amount * 100, // Stripe expects amounts in cents
        };

        if (isMonthly) {
            priceData.recurring = { interval: "month" };
        }

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items: [
                {
                    price_data: priceData,
                    quantity: 1,
                },
            ],
            mode: isMonthly ? "subscription" : "payment",
            success_url: `${successUrl}?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: cancelUrl,
        });

        return NextResponse.json({ url: session.url });
    } catch (error: unknown) {
        const err = error as Error;
        console.error("Stripe Session Error:", err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
