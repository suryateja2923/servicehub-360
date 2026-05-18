import { ProviderLayout } from "@/components/ProviderLayout";
import { useAuth } from "@/hooks/useAuth";
import { useMyBookings, useUpdateBookingStatus } from "@/hooks/useBackend";
import { BookingStatus, ServiceCategory } from "@/types";
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  Clock,
  UserCircle,
} from "lucide-react";
import { toast } from "sonner";

const SERVICE_LABELS: Record<string, string> = {
  vehicleServices: "Vehicle Services",
  homeServices: "Home Services",
  applianceServices: "Appliance Services",
  careServices: "Care Services",
  utilityServices: "Utility Services",
  beautyServices: "Beauty Services",
};

const STATUS_CONFIG: Record<
  string,
  { label: string; color: string; bgColor: string }
> = {
  pending: {
    label: "Pending",
    color: "text-yellow-600",
    bgColor: "bg-yellow-500/10 border-yellow-500/20",
  },
  confirmed: {
    label: "Confirmed",
    color: "text-blue-600",
    bgColor: "bg-blue-500/10 border-blue-500/20",
  },
  completed: {
    label: "Completed",
    color: "text-green-600",
    bgColor: "bg-green-500/10 border-green-500/20",
  },
  cancelled: {
    label: "Cancelled",
    color: "text-destructive",
    bgColor: "bg-destructive/10 border-destructive/20",
  },
};

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function ProviderBookings() {
  const { isAuthenticated, handleLogin } = useAuth();
  const { data: bookings = [], isLoading } = useMyBookings();
  const { mutateAsync: updateStatus, isPending } = useUpdateBookingStatus();

  if (!isAuthenticated) {
    return (
      <ProviderLayout>
        <div
          className="flex flex-col items-center justify-center min-h-[50vh] gap-4"
          data-ocid="provider.bookings.auth_prompt"
        >
          <UserCircle className="w-12 h-12 text-muted-foreground" />
          <p className="text-muted-foreground">
            Please sign in to view your bookings.
          </p>
          <button
            type="button"
            onClick={handleLogin}
            className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            data-ocid="provider.bookings.login_button"
          >
            Sign In
          </button>
        </div>
      </ProviderLayout>
    );
  }

  if (isLoading) {
    return (
      <ProviderLayout>
        <div className="space-y-3" data-ocid="provider.bookings.loading_state">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-28 rounded-xl bg-muted/40 animate-pulse"
            />
          ))}
        </div>
      </ProviderLayout>
    );
  }

  async function handleConfirm(id: bigint) {
    try {
      await updateStatus({ id, status: BookingStatus.confirmed });
      toast.success("Booking confirmed");
    } catch {
      toast.error("Failed to confirm booking");
    }
  }

  async function handleComplete(id: bigint) {
    try {
      await updateStatus({ id, status: BookingStatus.completed });
      toast.success("Booking marked as completed");
    } catch {
      toast.error("Failed to update booking");
    }
  }

  return (
    <ProviderLayout>
      <div data-ocid="provider.bookings.page">
        <div className="mb-5 flex items-center justify-between">
          <h1 className="text-xl font-bold font-display">My Bookings</h1>
          <span className="text-sm text-muted-foreground">
            {bookings.length} total
          </span>
        </div>

        {bookings.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center min-h-[40vh] gap-3"
            data-ocid="provider.bookings.empty_state"
          >
            <CalendarCheck className="w-12 h-12 text-muted-foreground" />
            <h2 className="text-lg font-semibold">No Bookings Yet</h2>
            <p className="text-sm text-muted-foreground text-center max-w-xs">
              Once customers book your services, they'll appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3" data-ocid="provider.bookings.list">
            {bookings.map((booking, idx) => {
              const statusCfg =
                STATUS_CONFIG[booking.status] ?? STATUS_CONFIG.pending;
              const canConfirm = booking.status === BookingStatus.pending;
              const canComplete = booking.status === BookingStatus.confirmed;
              return (
                <div
                  key={booking.id.toString()}
                  className="bg-card border border-border rounded-xl p-4"
                  data-ocid={`provider.bookings.item.${idx + 1}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm">
                          {SERVICE_LABELS[booking.serviceCategory] ??
                            booking.serviceCategory}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${statusCfg.bgColor} ${statusCfg.color}`}
                        >
                          {statusCfg.label}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground space-y-0.5">
                        <p className="flex items-center gap-1">
                          <CalendarCheck className="w-3 h-3" />
                          Service Date: {formatDate(booking.bookingDate)}
                        </p>
                        <p className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Booked On: {formatDate(booking.createdAt)}
                        </p>
                        <p className="text-xs font-mono text-muted-foreground/60">
                          ID: #{booking.id.toString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5 shrink-0">
                      {canConfirm && (
                        <button
                          type="button"
                          onClick={() => handleConfirm(booking.id)}
                          disabled={isPending}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-600 border border-blue-500/20 text-xs font-semibold hover:bg-blue-500/20 disabled:opacity-50 transition-colors"
                          data-ocid={`provider.bookings.confirm_button.${idx + 1}`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Confirm
                        </button>
                      )}
                      {canComplete && (
                        <button
                          type="button"
                          onClick={() => handleComplete(booking.id)}
                          disabled={isPending}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-500/10 text-green-600 border border-green-500/20 text-xs font-semibold hover:bg-green-500/20 disabled:opacity-50 transition-colors"
                          data-ocid={`provider.bookings.complete_button.${idx + 1}`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Mark Complete
                        </button>
                      )}
                      {!canConfirm && !canComplete && (
                        <span className="text-xs text-muted-foreground px-1">
                          {booking.status === BookingStatus.completed
                            ? "✓ Done"
                            : "—"}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </ProviderLayout>
  );
}
