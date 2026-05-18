import { r as reactExports, j as jsxRuntimeExports, a as LoaderCircle, b as ue } from "./index-DKMRbBe8.js";
import { C as CustomerLayout } from "./CustomerLayout-CvcDTNUo.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dd8jANSY.js";
import { a as SERVICE_CATEGORY_CONFIG, S as ServiceCategoryBadge } from "./ServiceCategoryBadge-pUeh5m5z.js";
import { B as Button, S as ServiceCategory } from "./backend-BrLy4alg.js";
import { C as Card, a as CardContent } from "./card-Dw5Ms32K.js";
import { I as Input } from "./input-D_F8wHgH.js";
import { S as Skeleton } from "./skeleton-BUXvVxMi.js";
import { c as useCreateBooking, d as useProvidersByCategory } from "./useBackend-Ddhhf-b2.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-DdUP-4Fn.js";
import { L as Label } from "./label-CXa6s6hQ.js";
import { a as Search } from "./zap-ByibjHqy.js";
import { M as MapPin } from "./map-pin-DBKfMT4s.js";
import { C as Clock } from "./clock-COIPrMK6.js";
import { U as Users } from "./users-CgNFCnnY.js";
import { S as Star } from "./star-DlKyj5-F.js";
import "./house-MnBHrwpF.js";
import "./calendar-check-DJvl6q-2.js";
import "./badge-DvYO4XVT.js";
import "./index-Cu-_QIs9.js";
import "./index-Dfmu8Cm2.js";
function BookingModal({ provider, open, onClose }) {
  const [date, setDate] = reactExports.useState("");
  const createBooking = useCreateBooking();
  function getPrimaryCategory() {
    const role = provider.jobRoles[0];
    const vehicleRoles = [
      "bikeMechanic",
      "carMechanic",
      "batteryRepair",
      "punctureRepair"
    ];
    const homeRoles = ["houseCleaning", "kitchenCleaning", "bathroomCleaning"];
    const applianceRoles = [
      "acRepair",
      "acCleaning",
      "refrigeratorRepair",
      "washingMachineRepair"
    ];
    const careRoles = ["babyCare", "petCare", "elderCare"];
    const utilityRoles = ["electrician", "plumber", "carpenter"];
    if (vehicleRoles.includes(role)) return ServiceCategory.vehicleServices;
    if (homeRoles.includes(role)) return ServiceCategory.homeServices;
    if (applianceRoles.includes(role)) return ServiceCategory.applianceServices;
    if (careRoles.includes(role)) return ServiceCategory.careServices;
    if (utilityRoles.includes(role)) return ServiceCategory.utilityServices;
    return ServiceCategory.beautyServices;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!date) {
      ue.error("Please select a service date.");
      return;
    }
    const dateMs = new Date(date).getTime();
    if (Number.isNaN(dateMs)) {
      ue.error("Invalid date selected.");
      return;
    }
    try {
      await createBooking.mutateAsync({
        providerId: provider.principal,
        serviceCategory: getPrimaryCategory(),
        bookingDate: BigInt(dateMs)
      });
      ue.success("Booking confirmed! The provider will be in touch.");
      setDate("");
      onClose();
    } catch {
      ue.error("Failed to create booking. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", "data-ocid": "booking.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display", children: [
      "Book ",
      provider.fullName
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-lg p-4 space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Provider" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: provider.fullName }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          provider.city,
          ", ",
          provider.state
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-primary", children: [
          "₹",
          provider.labourCharges.perDay.toString(),
          "/day",
          provider.labourCharges.perHour ? ` · ₹${provider.labourCharges.perHour.toString()}/hr` : ""
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "booking-date", children: "Service Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "booking-date",
            type: "date",
            value: date,
            min: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
            onChange: (e) => setDate(e.target.value),
            required: true,
            "data-ocid": "booking.date_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: onClose,
            "data-ocid": "booking.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: createBooking.isPending,
            "data-ocid": "booking.confirm_button",
            children: createBooking.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
              "Booking…"
            ] }) : "Confirm Booking"
          }
        )
      ] })
    ] })
  ] }) });
}
const CATEGORIES = Object.values(ServiceCategory);
const EXPERIENCE_LABELS = {
  oneToTwo: "1–2 Years",
  threeToFive: "3–5 Years",
  sixToTen: "6–10 Years",
  elevenToFifteen: "11–15 Years",
  sixteenToTwenty: "16–20 Years",
  twentyOneToThirty: "21–30 Years",
  thirtyOnePlus: "31+ Years",
  fortyFivePlus: "45+ Years"
};
const JOB_ROLE_LABELS = {
  bikeMechanic: "Bike Mechanic",
  carMechanic: "Car Mechanic",
  batteryRepair: "Battery Repair",
  punctureRepair: "Puncture Repair",
  houseCleaning: "House Cleaning",
  kitchenCleaning: "Kitchen Cleaning",
  bathroomCleaning: "Bathroom Cleaning",
  acCleaning: "AC Cleaning",
  acRepair: "AC Repair",
  refrigeratorRepair: "Refrigerator Repair",
  washingMachineRepair: "Washing Machine Repair",
  babyCare: "Baby Caretaker",
  petCare: "Pet Caretaker",
  elderCare: "Elder Caretaker",
  electrician: "Electrician",
  plumber: "Plumber",
  carpenter: "Carpenter",
  maleGrooming: "Male Grooming",
  femaleBeauty: "Female Beauty"
};
function ProviderCard({
  provider,
  idx,
  onBook
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: "border-border hover:shadow-md transition-shadow",
      "data-ocid": `customer.provider.item.${idx}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground truncate text-base", children: provider.fullName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-0.5 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "truncate", children: [
                provider.city,
                ", ",
                provider.state
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base font-bold text-primary", children: [
              "₹",
              provider.labourCharges.perDay.toString(),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-normal text-muted-foreground", children: "/day" })
            ] }),
            provider.labourCharges.perHour && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "₹",
              provider.labourCharges.perHour.toString(),
              "/hr"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1 mb-3", children: [
          provider.jobRoles.slice(0, 3).map((role) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full",
              children: JOB_ROLE_LABELS[role] ?? role
            },
            role
          )),
          provider.jobRoles.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground px-2 py-0.5", children: [
            "+",
            provider.jobRoles.length - 3,
            " more"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
              EXPERIENCE_LABELS[provider.workExperience] ?? provider.workExperience
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3 h-3" }),
              provider.languages.map((l) => l.charAt(0).toUpperCase() + l.slice(1)).join(", ")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              onClick: () => onBook(provider),
              className: "shrink-0 gap-1.5",
              "data-ocid": `customer.provider.book_button.${idx}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5" }),
                " Book Now"
              ]
            }
          )
        ] })
      ] })
    }
  );
}
function CategoryProviderList({
  category,
  search,
  onBook
}) {
  const { data: providers, isLoading } = useProvidersByCategory(category);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 rounded-xl" }, i)) });
  }
  const filtered = (providers == null ? void 0 : providers.filter((p) => {
    const q = search.toLowerCase();
    return !q || p.fullName.toLowerCase().includes(q) || p.city.toLowerCase().includes(q) || p.jobRoles.some(
      (r) => (JOB_ROLE_LABELS[r] ?? r).toLowerCase().includes(q)
    );
  })) ?? [];
  if (filtered.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-14 bg-muted/30 rounded-xl",
        "data-ocid": "customer.browse.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-1", children: "No providers found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: search ? "Try a different search term." : "No approved providers in this category yet." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: filtered.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    ProviderCard,
    {
      provider: p,
      idx: i + 1,
      onBook
    },
    p.principal.toString()
  )) });
}
function CustomerBrowse() {
  const [activeCategory, setActiveCategory] = reactExports.useState(
    ServiceCategory.vehicleServices
  );
  const [search, setSearch] = reactExports.useState("");
  const [bookingProvider, setBookingProvider] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CustomerLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(ProtectedRoute, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "customer.browse_page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground mb-1", children: "Browse Services" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Find verified professionals across all categories." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Search by name, city or skill…",
            className: "pl-9",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            "data-ocid": "customer.browse.search_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex flex-wrap gap-2",
          role: "tablist",
          "aria-label": "Service categories",
          children: CATEGORIES.map((cat) => {
            const config = SERVICE_CATEGORY_CONFIG[cat];
            const Icon = config.icon;
            const isActive = activeCategory === cat;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": isActive,
                onClick: () => setActiveCategory(cat),
                className: `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${isActive ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"}`,
                "data-ocid": `customer.browse.category_tab.${cat}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5" }),
                  config.label
                ]
              },
              cat
            );
          })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceCategoryBadge, { category: activeCategory }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CategoryProviderList,
        {
          category: activeCategory,
          search,
          onBook: setBookingProvider
        }
      )
    ] }),
    bookingProvider && /* @__PURE__ */ jsxRuntimeExports.jsx(
      BookingModal,
      {
        provider: bookingProvider,
        open: !!bookingProvider,
        onClose: () => setBookingProvider(null)
      }
    )
  ] }) });
}
export {
  CustomerBrowse as default
};
