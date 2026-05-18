import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitReview } from "@/hooks/useBackend";
import { Loader2, Star } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ReviewModalProps {
  bookingId: bigint;
  providerName: string;
  open: boolean;
  onClose: () => void;
}

export function ReviewModal({
  bookingId,
  providerName,
  open,
  onClose,
}: ReviewModalProps) {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState("");
  const submitReview = useSubmitReview();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (rating === 0) {
      toast.error("Please select a star rating.");
      return;
    }
    try {
      await submitReview.mutateAsync({
        bookingId,
        rating: BigInt(rating),
        comment,
      });
      toast.success("Review submitted! Thank you for your feedback.");
      setRating(0);
      setComment("");
      onClose();
    } catch {
      toast.error("Failed to submit review. Please try again.");
    }
  }

  function handleClose() {
    setRating(0);
    setHovered(0);
    setComment("");
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent className="max-w-md" data-ocid="review.dialog">
        <DialogHeader>
          <DialogTitle className="font-display">
            Rate Your Experience
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          <p className="text-sm text-muted-foreground">
            How was your service with{" "}
            <span className="font-medium text-foreground">{providerName}</span>?
          </p>

          <div className="space-y-2">
            <Label>Your Rating</Label>
            <div className="flex gap-1" data-ocid="review.rating_stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHovered(star)}
                  onMouseLeave={() => setHovered(0)}
                  className="p-1 transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                  aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                  data-ocid={`review.star_${star}`}
                >
                  <Star
                    className={`w-8 h-8 transition-colors ${
                      star <= (hovered || rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground"
                    }`}
                  />
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="text-xs text-muted-foreground">
                {["Poor", "Fair", "Good", "Very Good", "Excellent"][rating - 1]}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="review-comment">Comment (optional)</Label>
            <Textarea
              id="review-comment"
              placeholder="Share details about your experience…"
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="resize-none"
              data-ocid="review.comment_textarea"
            />
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              data-ocid="review.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitReview.isPending || rating === 0}
              data-ocid="review.submit_button"
            >
              {submitReview.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Submitting…
                </>
              ) : (
                "Submit Review"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
