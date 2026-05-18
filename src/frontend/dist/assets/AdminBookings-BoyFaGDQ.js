import { j as jsxRuntimeExports } from "./index-DKMRbBe8.js";
import { A as AdminLayout, S as ShieldAlert } from "./AdminLayout-DRqdRtQT.js";
import { B as Badge } from "./badge-DvYO4XVT.js";
import { C as Card } from "./card-Dw5Ms32K.js";
import { S as Skeleton } from "./skeleton-BUXvVxMi.js";
import { j as useIsAdmin, q as useAdminAllBookings } from "./useBackend-Ddhhf-b2.js";
import { b as BookingStatus } from "./backend-BrLy4alg.js";
import "./shield-check-CxyTQMaI.js";
import "./users-CgNFCnnY.js";
function statusBadge(status) {
  switch (status) {
    case BookingStatus.pending:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-blue-500/15 text-blue-600 border-blue-500/30 hover:bg-blue-500/20", children: "Pending" });
    case BookingStatus.confirmed:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/15 text-primary border-primary/30 hover:bg-primary/20", children: "Confirmed" });
    case BookingStatus.completed:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-500/15 text-green-600 border-green-500/30 hover:bg-green-500/20", children: "Completed" });
    case BookingStatus.cancelled:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-destructive/15 text-destructive border-destructive/30 hover:bg-destructive/20", children: "Cancelled" });
  }
}
function formatServiceCategory(cat) {
  return cat.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase()).trim();
}
function AdminBookings() {
  const { data: isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const { data: bookings = [], isLoading } = useAdminAllBookings();
  if (isAdminLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center h-64",
        "data-ocid": "admin.bookings.loading_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-spin rounded-full h-8 w-8 border-b-2 border-primary" })
      }
    ) });
  }
  if (!isAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center h-64 gap-4",
        "data-ocid": "admin.bookings.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "w-16 h-16 text-destructive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold text-foreground", children: "Not authorized — Admin access only" })
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: "Bookings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mt-1", children: [
        bookings.length,
        " total booking",
        bookings.length !== 1 ? "s" : ""
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/50 border-b border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right font-semibold text-foreground", children: "ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground", children: "Service Category" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground", children: "Booking Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground", children: "Status" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? Array.from({ length: 5 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton rows
        /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border", children: Array.from({ length: 4 }).map((_2, j) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton cells
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, `cell-${i}-${j}`)
        )) }, `row-${i}`)
      )) : bookings.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "td",
        {
          colSpan: 4,
          className: "px-4 py-12 text-center text-muted-foreground",
          "data-ocid": "admin.bookings.empty_state",
          children: "No bookings found."
        }
      ) }) : bookings.map((booking, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          className: "border-b border-border hover:bg-muted/30 transition-colors",
          "data-ocid": `admin.bookings.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right font-mono text-muted-foreground text-xs", children: [
              "#",
              Number(booking.id)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground", children: formatServiceCategory(booking.serviceCategory) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: new Date(
              Number(booking.bookingDate)
            ).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "short",
              day: "numeric"
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: statusBadge(booking.status) })
          ]
        },
        booking.id.toString()
      )) })
    ] }) }) })
  ] }) });
}
export {
  AdminBookings as default
};
