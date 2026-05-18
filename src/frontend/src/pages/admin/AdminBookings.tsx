import { AdminLayout } from "@/components/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BookingStatus,
  useAdminAllBookings,
  useIsAdmin,
} from "@/hooks/useBackend";
import { ShieldAlert } from "lucide-react";

function statusBadge(status: BookingStatus) {
  switch (status) {
    case BookingStatus.pending:
      return (
        <Badge className="bg-blue-500/15 text-blue-600 border-blue-500/30 hover:bg-blue-500/20">
          Pending
        </Badge>
      );
    case BookingStatus.confirmed:
      return (
        <Badge className="bg-primary/15 text-primary border-primary/30 hover:bg-primary/20">
          Confirmed
        </Badge>
      );
    case BookingStatus.completed:
      return (
        <Badge className="bg-green-500/15 text-green-600 border-green-500/30 hover:bg-green-500/20">
          Completed
        </Badge>
      );
    case BookingStatus.cancelled:
      return (
        <Badge className="bg-destructive/15 text-destructive border-destructive/30 hover:bg-destructive/20">
          Cancelled
        </Badge>
      );
  }
}

function formatServiceCategory(cat: string) {
  return cat
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

export default function AdminBookings() {
  const { data: isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const { data: bookings = [], isLoading } = useAdminAllBookings();

  if (isAdminLoading) {
    return (
      <AdminLayout>
        <div
          className="flex items-center justify-center h-64"
          data-ocid="admin.bookings.loading_state"
        >
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      </AdminLayout>
    );
  }

  if (!isAdmin) {
    return (
      <AdminLayout>
        <div
          className="flex flex-col items-center justify-center h-64 gap-4"
          data-ocid="admin.bookings.error_state"
        >
          <ShieldAlert className="w-16 h-16 text-destructive" />
          <h2 className="text-xl font-semibold text-foreground">
            Not authorized — Admin access only
          </h2>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Bookings</h1>
          <p className="text-muted-foreground mt-1">
            {bookings.length} total booking{bookings.length !== 1 ? "s" : ""}
          </p>
        </div>

        <Card className="border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  <th className="px-4 py-3 text-right font-semibold text-foreground">
                    ID
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">
                    Service Category
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">
                    Booking Date
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton rows
                    <tr key={`row-${i}`} className="border-b border-border">
                      {Array.from({ length: 4 }).map((_, j) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton cells
                        <td key={`cell-${i}-${j}`} className="px-4 py-3">
                          <Skeleton className="h-4 w-full" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : bookings.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-12 text-center text-muted-foreground"
                      data-ocid="admin.bookings.empty_state"
                    >
                      No bookings found.
                    </td>
                  </tr>
                ) : (
                  bookings.map((booking, i) => (
                    <tr
                      key={booking.id.toString()}
                      className="border-b border-border hover:bg-muted/30 transition-colors"
                      data-ocid={`admin.bookings.item.${i + 1}`}
                    >
                      <td className="px-4 py-3 text-right font-mono text-muted-foreground text-xs">
                        #{Number(booking.id)}
                      </td>
                      <td className="px-4 py-3 text-foreground">
                        {formatServiceCategory(booking.serviceCategory)}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {new Date(
                          Number(booking.bookingDate),
                        ).toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </td>
                      <td className="px-4 py-3">
                        {statusBadge(booking.status)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
