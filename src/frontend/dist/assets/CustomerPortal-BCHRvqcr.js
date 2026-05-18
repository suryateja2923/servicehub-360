import { u as useNavigate, j as jsxRuntimeExports } from "./index-DKMRbBe8.js";
import { C as CustomerLayout } from "./CustomerLayout-CvcDTNUo.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dd8jANSY.js";
import { S as ServiceCategoryBadge, a as SERVICE_CATEGORY_CONFIG } from "./ServiceCategoryBadge-pUeh5m5z.js";
import { B as Button } from "./backend-BrLy4alg.js";
import { C as Card, a as CardContent } from "./card-Dw5Ms32K.js";
import { S as Skeleton } from "./skeleton-BUXvVxMi.js";
import { u as useMyCustomerProfile, a as useApprovedProviders } from "./useBackend-Ddhhf-b2.js";
import { U as UserPlus } from "./user-plus-BF_MNhD9.js";
import { a as Search } from "./zap-ByibjHqy.js";
import { C as CalendarCheck } from "./calendar-check-DJvl6q-2.js";
import { S as Star } from "./star-DlKyj5-F.js";
import { A as ArrowRight } from "./arrow-right-CixYoNNB.js";
import "./house-MnBHrwpF.js";
import "./badge-DvYO4XVT.js";
function CustomerPortal() {
  const navigate = useNavigate();
  const { data: profile, isLoading: profileLoading } = useMyCustomerProfile();
  const { data: providers, isLoading: providersLoading } = useApprovedProviders();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CustomerLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    profileLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-xl" }) : profile ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gradient-to-r from-primary/10 to-accent/5 rounded-xl p-5 border border-primary/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl font-bold text-foreground", children: [
        "Welcome back, ",
        profile.name,
        "!"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Find and book services from verified professionals." })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-xl p-6 border border-border",
        "data-ocid": "customer.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Welcome to ServiceHub 360" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-4", children: "Complete your customer profile to start booking services." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => navigate({ to: "/customer/register" }),
              className: "gap-2",
              "data-ocid": "customer.register_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4" }),
                " Complete Registration"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
      {
        icon: Search,
        title: "Browse Services",
        desc: "Find verified professionals",
        href: "/customer/browse",
        ocid: "customer.browse_button"
      },
      {
        icon: CalendarCheck,
        title: "My Bookings",
        desc: "Track your appointments",
        href: "/customer/bookings",
        ocid: "customer.bookings_button"
      },
      {
        icon: Star,
        title: "My Reviews",
        desc: "Rate completed services",
        href: "/customer/bookings",
        ocid: "customer.reviews_button"
      }
    ].map(({ icon: Icon, title, desc, href, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "cursor-pointer hover:shadow-md transition-shadow hover:border-primary/30",
        onClick: () => navigate({ to: href }),
        "data-ocid": ocid,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: desc })
          ] })
        ] })
      },
      href
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground", children: "Available Providers" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "gap-1",
            onClick: () => navigate({ to: "/customer/browse" }),
            "data-ocid": "customer.view_all_button",
            children: [
              "View all ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
            ]
          }
        )
      ] }),
      providersLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-xl" }, i)) }) : providers && providers.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: providers.slice(0, 6).map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "border-border",
          "data-ocid": `customer.provider.item.${idx + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground truncate", children: p.fullName }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
                p.city,
                ", ",
                p.state
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 mt-2", children: p.jobRoles.slice(0, 2).map((role) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground",
                  children: role
                },
                role
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-primary", children: [
                "₹",
                p.labourCharges.perDay.toString(),
                "/day"
              ] }),
              p.jobRoles.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                ServiceCategoryBadge,
                {
                  category: Object.values(SERVICE_CATEGORY_CONFIG).find(
                    (c) => c
                  ) ? Object.keys(
                    SERVICE_CATEGORY_CONFIG
                  )[0] : "vehicleServices",
                  showIcon: false,
                  size: "sm"
                }
              )
            ] })
          ] }) })
        },
        p.principal.toString()
      )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-12 bg-muted/30 rounded-xl",
          "data-ocid": "customer.providers.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "No approved providers yet. Check back soon!" })
          ]
        }
      )
    ] })
  ] }) }) });
}
export {
  CustomerPortal as default
};
