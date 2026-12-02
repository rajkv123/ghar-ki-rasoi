import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bike,
  ExternalLink,
  Leaf,
  MapPin,
  ShieldCheck,
  Star,
  StarHalf,
  UtensilsCrossed,
} from "lucide-react";
import { toast } from "sonner";
import { DishCard, SpecialStrip } from "@/components/dish-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { A_LA_CARTE_STATES, DAILY_BOARD_STATES } from "@/lib/kitchen/catalog";
import {
  getCatalog,
  getKitchen,
  getPlans,
  getPublicOrderReviewFeed,
} from "@/lib/kitchen/server";
import { formatInr, SITE_EMAIL, SITE_LOCATION, SITE_NAME } from "@/lib/kitchen/format";

const GOOGLE_REVIEWS = [
  {
    name: "Rahul",
    address: "Aratt Felcita, Begur Mylsandra Road",
    quote: "Highly recommend this for anyone craving tasty and hygienic home-style food.",
    rating: 5,
    url: "https://www.google.com/maps/contrib/118377253241297680879?hl=en-IN",
  },
  {
    name: "Surbhi",
    address: "Aratt Felcita, Begur Mylsandra Road",
    quote: "Bold flavors, tender chicken - a true homemade classic done right!",
    rating: 5,
    url: "https://www.google.com/maps/contrib/108590999726095491577?hl=en-IN",
  },
  {
    name: "Vipul",
    address: "Eternity Ecstasy, Begur Mylsandra Road",
    quote: "The dal and rice, priced at a mere 75 rupees, offer outstanding value",
    rating: 5,
    url: "https://www.google.com/maps/contrib/117592125771284199772?hl=en-IN",
  },
] as const;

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
    const [kitchen, catalog, plans, publicOrderReviews] = await Promise.all([
      getKitchen(),
      getCatalog(),
      getPlans(),
      getPublicOrderReviewFeed(),
    ]);
    return { kitchen, catalog, plans, publicOrderReviews };
  },
  component: Home,
});

function Home() {
  const { kitchen, catalog, plans, publicOrderReviews } = Route.useLoaderData();
  const specials = catalog.filter(
    (d) => d.is_weekly_special && A_LA_CARTE_STATES.has(d.state_origin),
  );
  const daily = catalog
    .filter((d) => !d.is_weekly_special && DAILY_BOARD_STATES.has(d.state_origin))
    .slice(0, 4);
  const starter = plans[0];

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/dishes/hero-kitchen.jpg" alt="" className="size-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--tg-bg)_88%,transparent)_0%,color-mix(in_oklab,var(--tg-bg)_55%,transparent)_55%,color-mix(in_oklab,var(--tg-bg)_28%,transparent)_100%)]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="stagger-in max-w-xl space-y-5">
            <p className="text-sm font-semibold tracking-wide">{SITE_NAME}</p>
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
              <Button variant="outline" asChild>
                <Link to="/subscribe">Subscribe</Link>
              </Button>
            </div>
            <p className="text-sm">
              <span className="text-muted">Email: </span>
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="underline-offset-4 hover:underline"
              >
                {SITE_EMAIL}
              </a>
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

      <section className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
              Daily board
            </p>
            <h2 className="mt-1 font-display text-3xl">Cooked today in our home</h2>
          </div>
          <Link to="/menu" className="text-sm font-medium underline-offset-4 hover:underline">
            Full menu
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {daily.map((item) => (
            <DishCard key={item.id} item={item} onAdded={(d) => toast(`Added ${d.name}`)} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-14 sm:grid-cols-3 sm:px-6">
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

      <section
        aria-labelledby="google-reviews-title"
        className="mx-auto max-w-6xl px-4 py-8 sm:px-6"
      >
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="p-6 sm:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
              Google review summary
            </p>
            <h2 id="google-reviews-title" className="mt-2 font-display text-3xl">
              Good food, good people
            </h2>
            <div className="mt-5 flex items-center gap-3">
              <span className="font-display text-4xl font-medium tabular-nums">4.6</span>
              <div>
                <div
                  aria-label="Google rating: 4.6 out of 5"
                  className="flex items-center gap-0.5 text-primary"
                >
                  {Array.from({ length: 4 }, (_, index) => (
                    <Star key={index} aria-hidden="true" className="size-4 fill-current" />
                  ))}
                  <StarHalf aria-hidden="true" className="size-4 fill-current" />
                </div>
                <p className="text-sm text-muted">Google rating</p>
              </div>
            </div>
            <p className="mt-4 text-sm font-medium">
              {GOOGLE_REVIEWS.length + publicOrderReviews.count} public reviews
            </p>
            <p className="mt-1 text-xs text-muted">
              Includes {GOOGLE_REVIEWS.length} featured Google quotes and{" "}
              {publicOrderReviews.count} owner-approved customer reviews.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Guests praise flavorful, hygienic home-style meals, including North Indian dishes and
              no-onion-or-garlic options. They also appreciate generous portions, fair prices,
              consistent quality, timely delivery, and responsive staff who accommodate requests.
            </p>
          </Card>
          <div
            aria-label="Customer reviews"
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3"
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
            {GOOGLE_REVIEWS.map((review) => (
              <Card
                key={review.url}
                className="flex w-[min(86vw,22rem)] shrink-0 snap-start flex-col justify-between gap-5 p-5"
                role="listitem"
              >
                <div className="space-y-3">
                  <blockquote className="font-display text-lg leading-snug">
                    “{review.quote}”
                  </blockquote>
                  <ReviewStars rating={review.rating} />
                </div>
                <div className="space-y-2">
                  <a
                    href={review.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-fg"
                  >
                    {review.name}
                    <ExternalLink aria-hidden="true" className="size-3.5" />
                  </a>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(review.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs text-muted hover:text-fg"
                  >
                    <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
                    {review.address}
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {starter && (
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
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
