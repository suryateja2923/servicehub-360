import { j as jsxRuntimeExports, b as ue } from "./index-DKMRbBe8.js";
import { P as ProviderLayout } from "./ProviderLayout-X9Cjtf8U.js";
import { e as useAuth, b as BookingStatus } from "./backend-BrLy4alg.js";
import { f as useMyBookings, i as useUpdateBookingStatus } from "./useBackend-Ddhhf-b2.js";
import { C as CircleUser } from "./circle-user-C3y8cMfO.js";
import { C as CalendarCheck } from "./calendar-check-DJvl6q-2.js";
import { C as Clock } from "./clock-COIPrMK6.js";
import { C as CircleCheck } from "./circle-check-jLqz14oZ.js";
const SERVICE_LABELS = {
  vehicleServices: "Vehicle Services",
  homeServices: "Home Services",
  applianceServices: "Appliance Services",
  careServices: "Care Services",
  utilityServices: "Utility Services",
  beautyServices: "Beauty Services"
};
const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    color: "text-yellow-600",
    bgColor: "bg-yellow-500/10 border-yellow-500/20"
  },
  confirmed: {
    label: "Confirmed",
    color: "text-blue-600",
    bgColor: "bg-blue-500/10 border-blue-500/20"
  },
  completed: {
    label: "Completed",
    color: "text-green-600",
    bgColor: "bg-green-500/10 border-green-500/20"
  },
  cancelled: {
    label: "Cancelled",
    color: "text-destructive",
    bgColor: "bg-destructive/10 border-destructive/20"
  }
};
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function ProviderBookings() {
  const { isAuthenticated, handleLogin } = useAuth();
  const { data: bookings = [], isLoading } = useMyBookings();
  const { mutateAsync: updateStatus, isPending } = useUpdateBookingStatus();
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-[50vh] gap-4",
        "data-ocid": "provider.bookings.auth_prompt",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleUser, { className: "w-12 h-12 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Please sign in to view your bookings." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleLogin,
              className: "px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors",
              "data-ocid": "provider.bookings.login_button",
              children: "Sign In"
            }
          )
        ]
      }
    ) });
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "provider.bookings.loading_state", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-28 rounded-xl bg-muted/40 animate-pulse"
      },
      i
    )) }) });
  }
  async function handleConfirm(id) {
    try {
      await updateStatus({ id, status: BookingStatus.confirmed });
      ue.success("Booking confirmed");
    } catch {
      ue.error("Failed to confirm booking");
    }
  }
  async function handleComplete(id) {
    try {
      await updateStatus({ id, status: BookingStatus.completed });
      ue.success("Booking marked as completed");
    } catch {
      ue.error("Failed to update booking");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "provider.bookings.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold font-display", children: "My Bookings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
        bookings.length,
        " total"
      ] })
    ] }),
    bookings.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-[40vh] gap-3",
        "data-ocid": "provider.bookings.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-12 h-12 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold", children: "No Bookings Yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center max-w-xs", children: "Once customers book your services, they'll appear here." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "provider.bookings.list", children: bookings.map((booking, idx) => {
      const statusCfg = STATUS_CONFIG[booking.status] ?? STATUS_CONFIG.pending;
      const canConfirm = booking.status === BookingStatus.pending;
      const canComplete = booking.status === BookingStatus.confirmed;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "bg-card border border-border rounded-xl p-4",
          "data-ocid": `provider.bookings.item.${idx + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm", children: SERVICE_LABELS[booking.serviceCategory] ?? booking.serviceCategory }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${statusCfg.bgColor} ${statusCfg.color}`,
                    children: statusCfg.label
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground space-y-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-3 h-3" }),
                  "Service Date: ",
                  formatDate(booking.bookingDate)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                  "Booked On: ",
                  formatDate(booking.createdAt)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-mono text-muted-foreground/60", children: [
                  "ID: #",
                  booking.id.toString()
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 shrink-0", children: [
              canConfirm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => handleConfirm(booking.id),
                  disabled: isPending,
                  className: "flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-600 border border-blue-500/20 text-xs font-semibold hover:bg-blue-500/20 disabled:opacity-50 transition-colors",
                  "data-ocid": `provider.bookings.confirm_button.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
                    "Confirm"
                  ]
                }
              ),
              canComplete && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => handleComplete(booking.id),
                  disabled: isPending,
                  className: "flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-500/10 text-green-600 border border-green-500/20 text-xs font-semibold hover:bg-green-500/20 disabled:opacity-50 transition-colors",
                  "data-ocid": `provider.bookings.complete_button.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
                    "Mark Complete"
                  ]
                }
              ),
              !canConfirm && !canComplete && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground px-1", children: booking.status === BookingStatus.completed ? "✓ Done" : "—" })
            ] })
          ] })
        },
        booking.id.toString()
      );
    }) })
  ] }) });
}
export {
  ProviderBookings as default
};
