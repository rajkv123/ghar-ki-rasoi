import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bike,
  Leaf,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import { toast } from "sonner";
import { DishCard, SpecialStrip } from "@/components/dish-card";
import { TodayPlate } from "@/components/today-plate";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { A_LA_CARTE_STATES, DAILY_BOARD_STATES } from "@/lib/kitchen/catalog";
import {
  getCatalog,
  getKitchen,
  getPlans,
  getPublicOrderReviewFeed,
  getWeeklyMenu,
} from "@/lib/kitchen/server";
import {
  formatInr,
  SITE_EMAIL,
  SITE_LOCATION,
  SITE_NAME,
  SITE_PHONE,
  SITE_PHONE_TEL,
  whatsappMessageUrl,
} from "@/lib/kitchen/format";
import { todayWeeklyMenuDayIndex } from "@/lib/kitchen/weekly-menu";

function ReviewStars({ rating }: { rating: number }) {
  return (
    <div
      role="img"
      aria-label={`${rating} out of 5 stars`}
      className="flex items-center gap-0.5 text-primary"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={`size-4 ${index < rating ? "fill-current" : ""}`}
        />
      ))}
    </div>
  );
}

export const Route = createFileRoute("/")({
  loader: async () => {
    const [kitchen, catalog, plans, publicOrderReviews, weeklyMenu] = await Promise.all([
      getKitchen(),
      getCatalog(),
      getPlans(),
      getPublicOrderReviewFeed(),
      getWeeklyMenu(),
    ]);
    return {
      kitchen,
      catalog,
      plans,
      publicOrderReviews,
      weeklyMenu,
      todayDayOfWeek: todayWeeklyMenuDayIndex(),
    };
  },
  component: Home,
});

function Home() {
  const { kitchen, catalog, plans, publicOrderReviews, weeklyMenu, todayDayOfWeek } =
    Route.useLoaderData();
  const specials = catalog.filter(
    (d) => d.is_weekly_special && A_LA_CARTE_STATES.has(d.state_origin),
  );
  const daily = catalog
    .filter((d) => !d.is_weekly_special && DAILY_BOARD_STATES.has(d.state_origin))
    .slice(0, 4);
  const starter = plans[0];
  const whatsappUrl = whatsappMessageUrl(`Hi ${SITE_NAME}, I have a question about your meals.`);

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/dishes/hero-kitchen.jpg" alt="" className="size-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--tg-bg)_88%,transparent)_0%,color-mix(in_oklab,var(--tg-bg)_55%,transparent)_55%,color-mix(in_oklab,var(--tg-bg)_28%,transparent)_100%)]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="stagger-in max-w-xl space-y-5">
            <p className="text-base font-semibold tracking-wide sm:text-lg">{SITE_NAME}</p>
            <Badge tone="accent">Home kitchen · {SITE_LOCATION}</Badge>
            <h1 className="font-display text-4xl font-medium sm:text-6xl">
              State feasts, cooked at home, delivered warm.
            </h1>
            <p className="text-base text-muted sm:text-lg">
              {kitchen.tagline} Daily boards from Gharaunda Rasoi, Begur. Weekly a la carte from
              Bihar and Uttar Pradesh.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/menu">
                  Today's board
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                variant="default"
                className="bg-amber-400 font-bold text-amber-950 hover:bg-amber-300"
                asChild
              >
                <Link to="/subscribe">Subscribe</Link>
              </Button>
            </div>
            <p className="text-sm">
              <span className="text-muted">Email: </span>
              <a href={`mailto:${SITE_EMAIL}`} className="underline-offset-4 hover:underline">
                {SITE_EMAIL}
              </a>
              <span className="mx-1 text-muted">·</span>
              <span className="text-muted">Hello: </span>
              <a href={SITE_PHONE_TEL} className="underline-offset-4 hover:underline">
                {SITE_PHONE}
              </a>
              <span className="mx-1 text-muted">·</span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Contact Gharaunda Rasoi on WhatsApp"
                title="Contact us on WhatsApp"
                className="inline-flex size-8 items-center justify-center rounded-full text-emerald-700 hover:bg-emerald-500/10"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
              </a>
              <span className="mx-1 text-muted">·</span>
              <Link to="/contact" className="underline-offset-4 hover:underline">
                Contact Us
              </Link>
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-bg/80 px-3 py-1.5">
                <ShieldCheck className="size-4 text-primary" />
                Licence {kitchen.licence_number}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-bg/80 px-3 py-1.5">
                <Bike className="size-4" />
                {kitchen.avg_prep_minutes} min prep · {kitchen.delivery_radius_km} km ride
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-4 px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">This week</p>
            <h2 className="mt-1 font-display text-3xl">Bihar & Uttar Pradesh specials</h2>
          </div>
          <Link to="/specials" className="text-sm font-medium underline-offset-4 hover:underline">
            All specials
          </Link>
        </div>
        <SpecialStrip items={specials} />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
              Daily board
            </p>
            <h2 className="mt-1 font-display text-3xl">Cooked today in our kitchen</h2>
          </div>
          <Link to="/menu" className="text-sm font-medium underline-offset-4 hover:underline">
            Full menu
          </Link>
        </div>
        <TodayPlate
          dayOfWeek={todayDayOfWeek}
          entries={weeklyMenu.entries}
          availability={weeklyMenu.availability}
          plans={plans}
          onTrialAdded={() => toast("Trial plate added to your bag")}
        />
        {daily.length > 0 && (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {daily.map((item) => (
              <DishCard key={item.id} item={item} onAdded={(d) => toast(`Added ${d.name}`)} />
            ))}
          </div>
        )}
      </section>

      {publicOrderReviews.reviews.length > 0 && (
        <section
          aria-labelledby="customer-reviews-title"
          className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
              Customer feedback
            </p>
            <h2 id="customer-reviews-title" className="mt-2 font-display text-3xl">
              What our customers say
            </h2>
          </div>
          <div
            aria-label="Owner-published customer reviews"
            className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3"
            role="list"
            tabIndex={0}
          >
            {publicOrderReviews.reviews.map((review) => (
              <Card
                key={`order-review-${review.id}`}
                className="flex w-[min(86vw,22rem)] shrink-0 snap-start flex-col justify-between gap-5 p-5"
                role="listitem"
              >
                <div className="space-y-3">
                  <blockquote className="font-display text-lg leading-snug">
                    “{review.comment}”
                  </blockquote>
                  <ReviewStars rating={review.rating} />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted">
                    {review.reviewerName ?? "Customer review"}
                  </p>
                  {review.reviewerLocation && (
                    <p className="flex items-center gap-1.5 text-xs text-muted">
                      <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
                      {review.reviewerLocation}
                    </p>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:grid-cols-3 sm:px-6">
        {[
          {
            icon: UtensilsCrossed,
            title: "Daily menu",
            body: "The owner posts today's thali and sides each morning, with a photo and a calorie card.",
          },
          {
            icon: Leaf,
            title: "Honest calories",
            body: "Every plate sums protein, carbs and fat. Your bag shows the share of a 2,000 kcal day.",
          },
          {
            icon: Bike,
            title: "Home to door",
            body: "ETA from our Begur kitchen, then a live trail as the rider leaves the hearth.",
          },
        ].map((f) => (
          <Card key={f.title} className="p-5">
            <f.icon className="size-5 text-primary" />
            <h3 className="mt-3 font-display text-xl">{f.title}</h3>
            <p className="mt-2 text-sm text-muted">{f.body}</p>
          </Card>
        ))}
      </section>

      {starter && (
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <Card className="flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                Subscription
              </p>
              <h2 className="mt-2 font-display text-3xl">{starter.name}</h2>
              <p className="mt-2 max-w-lg text-sm text-muted">{starter.description}</p>
              <p className="mt-3 text-sm tabular-nums text-muted">
                {formatInr(starter.price_paise)} / month · {starter.calories_per_day} kcal / day
              </p>
            </div>
            <Button asChild size="lg">
              <Link to="/subscribe">See all plans</Link>
            </Button>
          </Card>
        </section>
      )}
    </div>
  );
}
