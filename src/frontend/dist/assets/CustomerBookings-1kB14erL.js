import { c as createLucideIcon, j as jsxRuntimeExports, r as reactExports, a as LoaderCircle, b as ue } from "./index-DKMRbBe8.js";
import { C as CustomerLayout } from "./CustomerLayout-CvcDTNUo.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dd8jANSY.js";
import { B as Badge } from "./badge-DvYO4XVT.js";
import { c as cn, B as Button, b as BookingStatus } from "./backend-BrLy4alg.js";
import { C as Card, a as CardContent } from "./card-Dw5Ms32K.js";
import { S as Skeleton } from "./skeleton-BUXvVxMi.js";
import { e as useSubmitReview, f as useMyBookings } from "./useBackend-Ddhhf-b2.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-DdUP-4Fn.js";
import { L as Label } from "./label-CXa6s6hQ.js";
import { S as Star } from "./star-DlKyj5-F.js";
import { C as CalendarCheck } from "./calendar-check-DJvl6q-2.js";
import { C as Clock } from "./clock-COIPrMK6.js";
import "./house-MnBHrwpF.js";
import "./index-Cu-_QIs9.js";
import "./index-Dfmu8Cm2.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m14 14-4 4", key: "rymu2i" }],
  ["path", { d: "m10 14 4 4", key: "3sz06r" }]
];
const CalendarX = createLucideIcon("calendar-x", __iconNode);
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
function ReviewModal({
  bookingId,
  providerName,
  open,
  onClose
}) {
  const [rating, setRating] = reactExports.useState(0);
  const [hovered, setHovered] = reactExports.useState(0);
  const [comment, setComment] = reactExports.useState("");
  const submitReview = useSubmitReview();
  async function handleSubmit(e) {
    e.preventDefault();
    if (rating === 0) {
      ue.error("Please select a star rating.");
      return;
    }
    try {
      await submitReview.mutateAsync({
        bookingId,
        rating: BigInt(rating),
        comment
      });
      ue.success("Review submitted! Thank you for your feedback.");
      setRating(0);
      setComment("");
      onClose();
    } catch {
      ue.error("Failed to submit review. Please try again.");
    }
  }
  function handleClose() {
    setRating(0);
    setHovered(0);
    setComment("");
    onClose();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && handleClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", "data-ocid": "review.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Rate Your Experience" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
        "How was your service with",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: providerName }),
        "?"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Your Rating" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", "data-ocid": "review.rating_stars", children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setRating(star),
            onMouseEnter: () => setHovered(star),
            onMouseLeave: () => setHovered(0),
            className: "p-1 transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded",
            "aria-label": `Rate ${star} star${star > 1 ? "s" : ""}`,
            "data-ocid": `review.star_${star}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                className: `w-8 h-8 transition-colors ${star <= (hovered || rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`
              }
            )
          },
          star
        )) }),
        rating > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: ["Poor", "Fair", "Good", "Very Good", "Excellent"][rating - 1] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "review-comment", children: "Comment (optional)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "review-comment",
            placeholder: "Share details about your experience…",
            rows: 3,
            value: comment,
            onChange: (e) => setComment(e.target.value),
            className: "resize-none",
            "data-ocid": "review.comment_textarea"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: handleClose,
            "data-ocid": "review.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: submitReview.isPending || rating === 0,
            "data-ocid": "review.submit_button",
            children: submitReview.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
              "Submitting…"
            ] }) : "Submit Review"
          }
        )
      ] })
    ] })
  ] }) });
}
const STATUS_CONFIG = {
  [BookingStatus.pending]: { label: "Pending", variant: "secondary" },
  [BookingStatus.confirmed]: { label: "Confirmed", variant: "default" },
  [BookingStatus.completed]: { label: "Completed", variant: "outline" },
  [BookingStatus.cancelled]: { label: "Cancelled", variant: "destructive" }
};
const CATEGORY_LABELS = {
  vehicleServices: "Vehicle Services",
  homeServices: "Home Services",
  applianceServices: "Appliance Services",
  careServices: "Care Services",
  utilityServices: "Utility Services",
  beautyServices: "Beauty Services"
};
function BookingCard({
  booking,
  idx,
  onRate
}) {
  const statusConfig = STATUS_CONFIG[booking.status] ?? STATUS_CONFIG[BookingStatus.pending];
  const isCompleted = booking.status === BookingStatus.completed;
  const bookingDate = new Date(Number(booking.bookingDate));
  const createdDate = new Date(Number(booking.createdAt));
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", "data-ocid": `customer.bookings.item.${idx}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: CATEGORY_LABELS[booking.serviceCategory] ?? booking.serviceCategory }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: statusConfig.variant, className: "text-xs", children: statusConfig.label })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-3.5 h-3.5 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Service date:",
            " ",
            bookingDate.toLocaleDateString("en-IN", {
              weekday: "short",
              day: "numeric",
              month: "short",
              year: "numeric"
            })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Booked on:",
            " ",
            createdDate.toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric"
            })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 font-mono text-[10px]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Booking #",
          booking.id.toString()
        ] }) })
      ] })
    ] }),
    isCompleted && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        size: "sm",
        variant: "outline",
        onClick: () => onRate(booking),
        className: "shrink-0 gap-1.5",
        "data-ocid": `customer.bookings.rate_button.${idx}`,
        children: "⭐ Rate"
      }
    )
  ] }) }) });
}
function CustomerBookings() {
  const { data: bookings, isLoading } = useMyBookings();
  const [reviewBooking, setReviewBooking] = reactExports.useState(null);
  const grouped = {
    active: (bookings == null ? void 0 : bookings.filter(
      (b) => b.status === BookingStatus.pending || b.status === BookingStatus.confirmed
    )) ?? [],
    completed: (bookings == null ? void 0 : bookings.filter((b) => b.status === BookingStatus.completed)) ?? [],
    cancelled: (bookings == null ? void 0 : bookings.filter((b) => b.status === BookingStatus.cancelled)) ?? []
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CustomerLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(ProtectedRoute, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "customer.bookings_page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground mb-1", children: "My Bookings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Track all your service appointments." })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" }, i)) }) : !bookings || bookings.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-16 bg-muted/30 rounded-xl",
          "data-ocid": "customer.bookings.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarX, { className: "w-12 h-12 text-muted-foreground mx-auto mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-1", children: "No bookings yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "Browse services and book your first professional." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => window.location.assign("/customer/browse"),
                "data-ocid": "customer.bookings.browse_button",
                children: "Browse Services"
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
        grouped.active.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground mb-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-primary inline-block" }),
            "Active (",
            grouped.active.length,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: grouped.active.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            BookingCard,
            {
              booking: b,
              idx: i + 1,
              onRate: setReviewBooking
            },
            b.id.toString()
          )) })
        ] }),
        grouped.completed.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground mb-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-green-500 inline-block" }),
            "Completed (",
            grouped.completed.length,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: grouped.completed.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            BookingCard,
            {
              booking: b,
              idx: i + 1,
              onRate: setReviewBooking
            },
            b.id.toString()
          )) })
        ] }),
        grouped.cancelled.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground mb-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-destructive inline-block" }),
            "Cancelled (",
            grouped.cancelled.length,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: grouped.cancelled.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            BookingCard,
            {
              booking: b,
              idx: i + 1,
              onRate: setReviewBooking
            },
            b.id.toString()
          )) })
        ] })
      ] })
    ] }),
    reviewBooking && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ReviewModal,
      {
        bookingId: reviewBooking.id,
        providerName: "Service Provider",
        open: !!reviewBooking,
        onClose: () => setReviewBooking(null)
      }
    )
  ] }) });
}
export {
  CustomerBookings as default
};
