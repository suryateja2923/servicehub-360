import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-DKMRbBe8.js";
import { c as cn, L as Layout, B as Button, W as Wrench, a as LayoutDashboard, S as ServiceCategory, U as User } from "./backend-BrLy4alg.js";
import { C as Card, a as CardContent } from "./card-Dw5Ms32K.js";
import { P as Primitive } from "./index-Dfmu8Cm2.js";
import { A as ArrowRight } from "./arrow-right-CixYoNNB.js";
import { S as ShieldCheck } from "./shield-check-CxyTQMaI.js";
import { C as Car, H as Heart, Z as Zap, S as Scissors, a as Search } from "./zap-ByibjHqy.js";
import { H as House } from "./house-MnBHrwpF.js";
import { C as Clock } from "./clock-COIPrMK6.js";
import { S as Star } from "./star-DlKyj5-F.js";
import { M as MapPin } from "./map-pin-DBKfMT4s.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
const SERVICE_CATEGORIES = [
  {
    key: ServiceCategory.vehicleServices,
    label: "Vehicle Services",
    icon: Car,
    colorClass: "bg-primary/10 text-primary",
    borderClass: "hover:border-primary/40",
    roles: [
      "Bike Mechanic",
      "Car Mechanic",
      "Battery Repair",
      "Puncture Repair"
    ]
  },
  {
    key: ServiceCategory.homeServices,
    label: "Home Services",
    icon: House,
    colorClass: "bg-accent/15 text-accent",
    borderClass: "hover:border-accent/40",
    roles: ["House Cleaning", "Kitchen Cleaning", "Bathroom Cleaning"]
  },
  {
    key: ServiceCategory.applianceServices,
    label: "Appliance Services",
    icon: Wrench,
    colorClass: "bg-primary/10 text-primary",
    borderClass: "hover:border-primary/40",
    roles: [
      "AC Repair",
      "AC Cleaning",
      "Refrigerator Repair",
      "Washing Machine Repair"
    ]
  },
  {
    key: ServiceCategory.careServices,
    label: "Care Services",
    icon: Heart,
    colorClass: "bg-accent/15 text-accent",
    borderClass: "hover:border-accent/40",
    roles: ["Baby Caretaker", "Pet Caretaker", "Elder Caretaker"]
  },
  {
    key: ServiceCategory.utilityServices,
    label: "Utility Services",
    icon: Zap,
    colorClass: "bg-primary/10 text-primary",
    borderClass: "hover:border-primary/40",
    roles: ["Electrician", "Plumber", "Carpenter"]
  },
  {
    key: ServiceCategory.beautyServices,
    label: "Beauty Services",
    icon: Scissors,
    colorClass: "bg-accent/15 text-accent",
    borderClass: "hover:border-accent/40",
    roles: ["Male Grooming", "Female Beauty Services"]
  }
];
const HOW_IT_WORKS = [
  {
    step: 1,
    icon: Search,
    title: "Search Services",
    desc: "Browse verified professionals by service category and location. Compare profiles, ratings, and transparent pricing."
  },
  {
    step: 2,
    icon: Clock,
    title: "Book Instantly",
    desc: "Select your preferred provider, choose a date, and confirm your booking — all in minutes. No back-and-forth needed."
  },
  {
    step: 3,
    icon: CircleCheckBig,
    title: "Service Done",
    desc: "Your verified professional arrives, completes the job, and you rate the experience. Simple, transparent, hassle-free."
  }
];
const WHY_US = [
  {
    icon: ShieldCheck,
    title: "Verified Professionals",
    desc: "Every service provider undergoes thorough background checks and admin approval before appearing on the platform."
  },
  {
    icon: Star,
    title: "Transparent Pricing",
    desc: "Labour charges are set by providers and shown upfront. Fixed material pricing means zero surprise bills."
  },
  {
    icon: Lock,
    title: "Secure Platform",
    desc: "All communication happens inside ServiceHub 360. Your phone number and address are never shared with providers."
  },
  {
    icon: MapPin,
    title: "Local Experts",
    desc: "Find skilled professionals near you. Our network covers all major cities across India with growing reach."
  }
];
const PORTALS = [
  {
    to: "/customer",
    label: "Customer Portal",
    icon: User,
    desc: "Register, browse approved providers, book services, and manage your appointments.",
    cta: "Book a Service",
    ocid: "landing.customer_portal_button",
    variant: "default"
  },
  {
    to: "/provider",
    label: "Provider Portal",
    icon: Wrench,
    desc: "Register as a service partner, set your rates, upload proof of work, and manage bookings.",
    cta: "Join as Provider",
    ocid: "landing.provider_portal_button",
    variant: "outline"
  },
  {
    to: "/admin",
    label: "Admin Portal",
    icon: LayoutDashboard,
    desc: "Approve providers, manage users, handle disputes, and oversee all platform operations.",
    cta: "Admin Login",
    ocid: "landing.admin_portal_button",
    variant: "outline"
  }
];
function Landing() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden bg-gradient-to-br from-primary/8 via-background to-accent/8 py-20 px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl translate-x-1/3 -translate-y-1/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl -translate-x-1/4 translate-y-1/4" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative max-w-6xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-sm font-medium mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3.5 h-3.5" }),
            "India's Trusted On-Demand Service Platform"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl sm:text-5xl lg:text-5xl font-bold text-foreground mb-5 leading-[1.1]", children: [
            "Find Reliable",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: " Service Providers" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            "for Any Task"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg max-w-xl mb-8 leading-relaxed", children: "ServiceHub 360 connects you with admin-verified professionals for home services, vehicle repairs, appliance fixes, care services, and more — at transparent, upfront prices." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "lg",
                asChild: true,
                className: "gap-2 font-semibold",
                "data-ocid": "hero.book_service_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/customer", children: [
                  "Book a Service",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "lg",
                variant: "outline",
                asChild: true,
                className: "gap-2",
                "data-ocid": "hero.join_provider_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/provider", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { className: "w-4 h-4" }),
                  "Join as Provider"
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "lg",
                variant: "ghost",
                asChild: true,
                className: "gap-2 text-muted-foreground",
                "data-ocid": "hero.admin_login_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/admin", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "w-4 h-4" }),
                  "Admin Login"
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6 mt-8 pt-6 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-foreground", children: "500+" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Verified Providers" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { orientation: "vertical", className: "h-10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-foreground", children: "12K+" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Services Completed" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { orientation: "vertical", className: "h-10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-foreground", children: "4.8★" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Average Rating" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl overflow-hidden shadow-2xl border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/generated/hero-servicehub.dim_1200x600.jpg",
              alt: "ServiceHub 360 — professional home services marketplace",
              className: "w-full h-[380px] object-cover"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg border border-border flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: "Admin-Verified" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Every provider is approved" })
            ] })
          ] })
        ] }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "services",
        className: "py-20 px-4 bg-background",
        "data-ocid": "categories.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center gap-2 bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm mb-4", children: "All Service Categories" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-4xl font-bold text-foreground mb-3", children: "What Do You Need Help With?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base max-w-xl mx-auto", children: "Browse our 6 service categories with 20+ specializations — all staffed by admin-verified professionals." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: SERVICE_CATEGORIES.map(
            ({ key, label, icon: Icon, colorClass, borderClass, roles }, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/customer",
                className: "group block",
                "data-ocid": `categories.item.${idx + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Card,
                  {
                    className: `h-full border-2 border-border ${borderClass} transition-all duration-200 hover:shadow-md hover:-translate-y-0.5`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 mb-4", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: `w-11 h-11 rounded-xl ${colorClass} flex items-center justify-center shrink-0`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground text-base leading-snug", children: label }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                            roles.length,
                            " specializations"
                          ] })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: roles.map((role) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "li",
                        {
                          className: "flex items-center gap-2 text-sm text-muted-foreground",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" }),
                            role
                          ]
                        },
                        role
                      )) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-primary text-sm font-medium mt-4 group-hover:gap-2.5 transition-all", children: [
                        "Book now ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
                      ] })
                    ] })
                  }
                )
              },
              key
            )
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-4 bg-muted/30",
        "data-ocid": "how-it-works.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm mb-4", children: "Simple Process" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-4xl font-bold text-foreground mb-3", children: "How It Works" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base max-w-xl mx-auto", children: "Getting professional help has never been this easy. Three simple steps to a completed job." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block absolute top-12 left-[calc(50%/3+1.5rem)] right-[calc(50%/3+1.5rem)] h-0.5 bg-gradient-to-r from-primary/30 to-primary/30" }),
            HOW_IT_WORKS.map(({ step, icon: Icon, title, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center text-center",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl bg-card border-2 border-primary/20 flex items-center justify-center shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-8 h-8 text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shadow", children: step })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground text-lg mb-2", children: title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: desc })
                ]
              },
              step
            ))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "lg",
              asChild: true,
              className: "gap-2",
              "data-ocid": "how-it-works.get_started_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/customer", children: [
                "Get Started Now ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ] })
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-background", "data-ocid": "why-us.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center gap-2 bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm mb-4", children: "Our Promise" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-4xl font-bold text-foreground mb-3", children: "Why Choose ServiceHub 360" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base max-w-xl mx-auto", children: "Built on trust, transparency, and professional excellence." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: WHY_US.map(({ icon: Icon, title, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "group text-center p-6 rounded-2xl border border-border hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 hover:shadow-sm",
          "data-ocid": `why-us.${title.toLowerCase().replace(/\s+/g, "-")}_card`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/15 transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-7 h-7 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mb-2 text-base", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: desc })
          ]
        },
        title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-muted/40", "data-ocid": "portals.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-4xl font-bold text-foreground mb-3", children: "Choose Your Portal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base max-w-xl mx-auto", children: "Customer, service provider, or platform admin — we have the right experience for you." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-6", children: PORTALS.map(
        ({ to, label, icon: Icon, desc, cta, ocid, variant }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "border-2 border-border hover:border-primary/30 hover:shadow-md transition-all duration-200 group",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 text-center flex flex-col items-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-7 h-7 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground text-base mb-2", children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5 leading-relaxed flex-1", children: desc }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant,
                  size: "sm",
                  asChild: true,
                  className: "w-full gap-1.5",
                  "data-ocid": ocid,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to, children: [
                    cta,
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
                  ] })
                }
              )
            ] })
          },
          to
        )
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 px-4 bg-card border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row items-center justify-between gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { className: "w-4 h-4 text-primary-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-lg text-foreground", children: [
          "ServiceHub",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: " 360" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "nav",
        {
          className: "flex flex-wrap items-center gap-1",
          "aria-label": "Footer portal navigation",
          children: [
            {
              to: "/customer",
              label: "Customer Portal",
              ocid: "footer.customer_link"
            },
            {
              to: "/provider",
              label: "Provider Portal",
              ocid: "footer.provider_link"
            },
            {
              to: "/admin",
              label: "Admin Portal",
              ocid: "footer.admin_link"
            }
          ].map(({ to, label, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "sm",
              asChild: true,
              "data-ocid": ocid,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to, children: label })
            },
            to
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground text-center", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        ". Built with love using",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "underline hover:text-foreground transition-colors",
            children: "caffeine.ai"
          }
        )
      ] })
    ] }) }) })
  ] });
}
export {
  Landing as default
};
