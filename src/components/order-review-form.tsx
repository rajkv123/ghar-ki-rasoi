import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitOrderReview } from "@/lib/kitchen/server";

type OrderReviewFormProps = {
  orderId: number;
  existingComment: string | null;
  existingRating: number | null;
  existingPublicConsent: boolean;
  existingPublicApproved: boolean;
  existingPublicIdentityConsent: boolean;
};

export function OrderReviewForm({
  orderId,
  existingComment,
  existingRating,
  existingPublicConsent,
  existingPublicApproved,
  existingPublicIdentityConsent,
}: OrderReviewFormProps) {
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState<number | null>(null);
  const [publicConsent, setPublicConsent] = useState(false);
  const [publicIdentityConsent, setPublicIdentityConsent] = useState(false);
  const [submittedReview, setSubmittedReview] = useState<{
    comment: string;
    rating: number;
    publicConsent: boolean;
    publicIdentityConsent: boolean;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const savedComment = existingComment ?? submittedReview?.comment ?? null;
  const savedRating = existingComment ? existingRating : submittedReview?.rating ?? null;
  const savedPublicConsent = existingComment
    ? existingPublicConsent
    : (submittedReview?.publicConsent ?? false);
  const savedPublicApproved = existingComment ? existingPublicApproved : false;
  const savedPublicIdentityConsent = existingComment
    ? existingPublicIdentityConsent
    : (submittedReview?.publicIdentityConsent ?? false);

  return (
    <Card className="space-y-4 p-5">
      <div>
        <h2 className="font-display text-xl">Share feedback</h2>
        <p className="mt-1 text-sm text-muted">
          Kindly provide your valuable feedback to help us improve our service and food taste.
          Feedback stays private unless you opt in to homepage sharing; only 4- or 5-star reviews
          can be approved for display.
        </p>
      </div>
      {savedComment ? (
        <div className="rounded-md bg-fg/5 p-3" role="status">
          <p className="text-xs font-medium uppercase tracking-wide text-muted">
            Feedback received · {savedRating ? `${savedRating}/5 stars` : "not rated"}
          </p>
          <p className="mt-2 whitespace-pre-wrap text-sm">{savedComment}</p>
          <p className="mt-2 text-xs text-muted">
            {savedPublicApproved
              ? "This review is published on the homepage."
              : savedPublicConsent && savedRating !== null && savedRating >= 4
                ? "Shared with your consent and waiting for kitchen approval."
                : "This feedback remains private and is not included on the homepage."}
          </p>
          {savedPublicIdentityConsent && (
            <p className="mt-2 text-xs text-muted">
              {savedPublicApproved
                ? "Your first name and delivery area/city are shown with this review."
                : "You chose to show your first name and delivery area/city if this review is approved."}
            </p>
          )}
        </div>
      ) : (
        <form
          className="space-y-3"
          onSubmit={async (event) => {
            event.preventDefault();
            const trimmedComment = comment.trim();
            if (!trimmedComment || rating === null || submitting) return;
            setSubmitting(true);
            setError(null);
            try {
              const result = await submitOrderReview({
                data: {
                  orderId,
                  comment: trimmedComment,
                  rating,
                  publicConsent,
                  publicIdentityConsent,
                },
              });
              setSubmittedReview(result);
              setComment("");
            } catch (err) {
              setError(err instanceof Error ? err.message : "Could not save your feedback");
            } finally {
              setSubmitting(false);
            }
          }}
        >
          <fieldset className="space-y-1.5">
            <legend className="text-sm font-medium">Your rating</legend>
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5].map((value) => (
                <label
                  key={value}
                  className="flex min-h-10 cursor-pointer items-center gap-2 rounded-md border border-border px-3 text-sm"
                >
                  <input
                    type="radio"
                    name={`order-review-rating-${orderId}`}
                    value={value}
                    checked={rating === value}
                    onChange={() => {
                      setRating(value);
                      if (value < 4) setPublicIdentityConsent(false);
                    }}
                    required
                  />
                  {value} {value === 1 ? "star" : "stars"}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="space-y-1.5">
            <Label htmlFor={`order-review-${orderId}`}>Your comment</Label>
            <Textarea
              id={`order-review-${orderId}`}
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              maxLength={1000}
              rows={4}
              required
              placeholder="Tell us how we did"
            />
            <p className="text-right text-xs text-subtle">{comment.length}/1000</p>
          </div>
          <label className="flex cursor-pointer items-start gap-2 text-sm">
            <input
              type="checkbox"
              checked={publicConsent}
              onChange={(event) => {
                const consent = event.target.checked;
                setPublicConsent(consent);
                if (!consent) setPublicIdentityConsent(false);
              }}
              className="mt-1"
            />
            <span>
              I agree to share my rating and comment publicly on the homepage if the kitchen
              approves it. My name and location will not be shown unless I separately opt in below.
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-2 text-sm">
            <input
              type="checkbox"
              checked={publicIdentityConsent}
              onChange={(event) => setPublicIdentityConsent(event.target.checked)}
              disabled={!publicConsent || rating === null || rating < 4}
              className="mt-1"
            />
            <span>
              Also show my first name and delivery area/city with this review if approved. My street
              address and PIN will not be shared.
            </span>
          </label>
          {error && (
            <p className="text-sm text-primary" role="alert">
              {error}
            </p>
          )}
          <Button type="submit" disabled={submitting || !comment.trim() || rating === null}>
            {submitting ? "Sending…" : "Send feedback"}
          </Button>
        </form>
      )}
    </Card>
  );
}
