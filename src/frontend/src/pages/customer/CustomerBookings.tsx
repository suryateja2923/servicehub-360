import { CustomerLayout } from "@/components/CustomerLayout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useMyBookings } from "@/hooks/useBackend";
import { BookingStatus } from "@/types";
import type { Booking } from "@/types";
import { CalendarCheck, CalendarX, Clock } from "lucide-react";
import { useState } from "react";
import { ReviewModal } from "./ReviewModal";

const STATUS_CONFIG: Record<
  BookingStatus,
  {
    label: string;
    variant: "default" | "secondary" | "destructive" | "outline";
  }
> = {
  [BookingStatus.pending]: { label: "Pending", variant: "secondary" },
  [BookingStatus.confirmed]: { label: "Confirmed", variant: "default" },
  [BookingStatus.completed]: { label: "Completed", variant: "outline" },
  [BookingStatus.cancelled]: { label: "Cancelled", variant: "destructive" },
};

const CATEGORY_LABELS: Record<string, string> = {
  vehicleServices: "Vehicle Services",
  homeServices: "Home Services",
  applianceServices: "Appliance Services",
  careServices: "Care Services",
  utilityServices: "Utility Services",
  beautyServices: "Beauty Services",
};

function BookingCard({
  booking,
  idx,
  onRate,
}: {
  booking: Booking;
  idx: number;
  onRate: (b: Booking) => void;
}) {
  const statusConfig =
    STATUS_CONFIG[booking.status] ?? STATUS_CONFIG[BookingStatus.pending];
  const isCompleted = booking.status === BookingStatus.completed;
  const bookingDate = new Date(Number(booking.bookingDate));
  const createdDate = new Date(Number(booking.createdAt));

  return (
    <Card className="border-border" data-ocid={`customer.bookings.item.${idx}`}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="font-semibold text-foreground">
                {CATEGORY_LABELS[booking.serviceCategory as string] ??
                  booking.serviceCategory}
              </span>
              <Badge variant={statusConfig.variant} className="text-xs">
                {statusConfig.label}
              </Badge>
            </div>

            <div className="space-y-0.5 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
                <span>
                  Service date:{" "}
                  {bookingDate.toLocaleDateString("en-IN", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>
                  Booked on:{" "}
                  {createdDate.toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px]">
                <span>Booking #{booking.id.toString()}</span>
              </div>
            </div>
          </div>

          {isCompleted && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onRate(booking)}
              className="shrink-0 gap-1.5"
              data-ocid={`customer.bookings.rate_button.${idx}`}
            >
              ⭐ Rate
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function CustomerBookings() {
  const { data: bookings, isLoading } = useMyBookings();
  const [reviewBooking, setReviewBooking] = useState<Booking | null>(null);

  const grouped = {
    active:
      bookings?.filter(
        (b) =>
          b.status === BookingStatus.pending ||
          b.status === BookingStatus.confirmed,
      ) ?? [],
    completed:
      bookings?.filter((b) => b.status === BookingStatus.completed) ?? [],
    cancelled:
      bookings?.filter((b) => b.status === BookingStatus.cancelled) ?? [],
  };

  return (
    <CustomerLayout>
      <ProtectedRoute>
        <div className="space-y-6" data-ocid="customer.bookings_page">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground mb-1">
              My Bookings
            </h1>
            <p className="text-muted-foreground text-sm">
              Track all your service appointments.
            </p>
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-28 rounded-xl" />
              ))}
            </div>
          ) : !bookings || bookings.length === 0 ? (
            <div
              className="text-center py-16 bg-muted/30 rounded-xl"
              data-ocid="customer.bookings.empty_state"
            >
              <CalendarX className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="font-medium text-foreground mb-1">
                No bookings yet
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                Browse services and book your first professional.
              </p>
              <Button
                variant="outline"
                onClick={() => window.location.assign("/customer/browse")}
                data-ocid="customer.bookings.browse_button"
              >
                Browse Services
              </Button>
            </div>
          ) : (
            <div className="space-y-8">
              {grouped.active.length > 0 && (
                <section>
                  <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary inline-block" />
                    Active ({grouped.active.length})
                  </h2>
                  <div className="space-y-3">
                    {grouped.active.map((b, i) => (
                      <BookingCard
                        key={b.id.toString()}
                        booking={b}
                        idx={i + 1}
                        onRate={setReviewBooking}
                      />
                    ))}
                  </div>
                </section>
              )}

              {grouped.completed.length > 0 && (
                <section>
                  <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
                    Completed ({grouped.completed.length})
                  </h2>
                  <div className="space-y-3">
                    {grouped.completed.map((b, i) => (
                      <BookingCard
                        key={b.id.toString()}
                        booking={b}
                        idx={i + 1}
                        onRate={setReviewBooking}
                      />
                    ))}
                  </div>
                </section>
              )}

              {grouped.cancelled.length > 0 && (
                <section>
                  <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-destructive inline-block" />
                    Cancelled ({grouped.cancelled.length})
                  </h2>
                  <div className="space-y-3">
                    {grouped.cancelled.map((b, i) => (
                      <BookingCard
                        key={b.id.toString()}
                        booking={b}
                        idx={i + 1}
                        onRate={setReviewBooking}
                      />
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>

        {reviewBooking && (
          <ReviewModal
            bookingId={reviewBooking.id}
            providerName="Service Provider"
            open={!!reviewBooking}
            onClose={() => setReviewBooking(null)}
          />
        )}
      </ProtectedRoute>
    </CustomerLayout>
  );
}
