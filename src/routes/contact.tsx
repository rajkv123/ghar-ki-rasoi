import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  normalizeWhatsappPhone,
  SITE_EMAIL,
  SITE_LOCATION,
  SITE_NAME,
  SITE_PHONE,
  SITE_PHONE_TEL,
} from "@/lib/kitchen/format";
import { getKitchen } from "@/lib/kitchen/server";

export const Route = createFileRoute("/contact")({
  loader: async () => ({ kitchen: await getKitchen() }),
  component: ContactPage,
});

function ContactPage() {
  const { kitchen } = Route.useLoaderData();
  const phone = normalizeWhatsappPhone(kitchen.phone);
  const whatsappUrl = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(
        `Hi ${SITE_NAME}, I have a question about your meals.`,
      )}`
    : null;

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
          Get in touch
        </p>
        <h1 className="mt-2 font-display text-4xl">Contact Us</h1>
        <p className="mt-3 text-muted">
          Questions about the menu, an order, or a meal subscription? We’d be happy to help.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        <Card className="space-y-4 p-6">
          <div>
            <h2 className="font-display text-2xl">{SITE_NAME}</h2>
            <p className="mt-1 text-sm text-muted">Home kitchen · {SITE_LOCATION}</p>
          </div>
          <div className="space-y-3">
            {whatsappUrl ? (
              <Button asChild className="w-full">
                <a href={whatsappUrl} target="_blank" rel="noreferrer">
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Message us on WhatsApp
                </a>
              </Button>
            ) : (
              <p className="text-sm text-muted" role="status">
                WhatsApp contact is unavailable right now. Please call or email us instead.
              </p>
            )}
            <Button asChild variant="outline" className="w-full">
              <a href={SITE_PHONE_TEL}>
                <Phone className="size-4" aria-hidden="true" />
                Hello: {SITE_PHONE}
              </a>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <a href={`mailto:${SITE_EMAIL}?subject=${encodeURIComponent("Hello Gharaunda Rasoi")}`}>
                <Mail className="size-4" aria-hidden="true" />
                Email {SITE_EMAIL}
              </a>
            </Button>
          </div>
        </Card>

        <Card className="space-y-2 p-6">
          <h2 className="font-display text-xl">How to reach us</h2>
          <p className="text-sm text-muted">
            Call, message or email us, and include your order number if your question is about an
            existing order.
          </p>
        </Card>
      </div>
    </div>
  );
}
