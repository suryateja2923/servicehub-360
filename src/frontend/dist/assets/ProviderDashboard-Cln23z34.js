import { c as createLucideIcon, u as useNavigate, j as jsxRuntimeExports } from "./index-DKMRbBe8.js";
import { P as ProviderLayout, C as ClipboardList } from "./ProviderLayout-X9Cjtf8U.js";
import { e as useAuth, b as BookingStatus, A as ApprovalStatus } from "./backend-BrLy4alg.js";
import { g as useMyProviderProfile, f as useMyBookings } from "./useBackend-Ddhhf-b2.js";
import { C as CircleUser } from "./circle-user-C3y8cMfO.js";
import { C as Clock } from "./clock-COIPrMK6.js";
import { C as CircleCheck } from "./circle-check-jLqz14oZ.js";
import { C as CalendarCheck } from "./calendar-check-DJvl6q-2.js";
import { S as Star } from "./star-DlKyj5-F.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode);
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
const JOB_LABELS = {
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
function ProviderDashboard() {
  const { isAuthenticated, handleLogin } = useAuth();
  const navigate = useNavigate();
  const { data: profile, isLoading } = useMyProviderProfile();
  const { data: bookings = [] } = useMyBookings();
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-[50vh] gap-4",
        "data-ocid": "provider.dashboard.auth_prompt",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleUser, { className: "w-12 h-12 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Please sign in to view your dashboard." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleLogin,
              className: "px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors",
              "data-ocid": "provider.dashboard.login_button",
              children: "Sign In"
            }
          )
        ]
      }
    ) });
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center min-h-[40vh]",
        "data-ocid": "provider.dashboard.loading_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-6 h-6 animate-spin text-primary" })
      }
    ) });
  }
  if (!profile) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-[50vh] gap-4",
        "data-ocid": "provider.dashboard.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-12 h-12 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold", children: "No Registration Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center max-w-xs", children: "You haven't submitted your partner registration yet." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: "/provider/register" }),
              className: "px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors",
              "data-ocid": "provider.dashboard.register_button",
              children: "Register as Partner"
            }
          )
        ]
      }
    ) });
  }
  const confirmedCount = bookings.filter(
    (b) => b.status === BookingStatus.confirmed
  ).length;
  const completedCount = bookings.filter(
    (b) => b.status === BookingStatus.completed
  ).length;
  const pendingCount = bookings.filter(
    (b) => b.status === BookingStatus.pending
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "provider.dashboard.page", children: [
    profile.approvalStatus === ApprovalStatus.pending && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-start gap-3 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20",
        "data-ocid": "provider.dashboard.pending_banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5 text-yellow-500 mt-0.5 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-yellow-700 dark:text-yellow-400", children: "Application Under Review" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-yellow-600 dark:text-yellow-500 mt-0.5", children: "Your application is pending admin approval. You will be notified once reviewed." })
          ] })
        ]
      }
    ),
    profile.approvalStatus === ApprovalStatus.approved && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-start gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/20",
        "data-ocid": "provider.dashboard.approved_banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-green-500 mt-0.5 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-green-700 dark:text-green-400", children: "Profile Approved" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-green-600 dark:text-green-500 mt-0.5", children: "Your profile is visible to customers. Keep delivering great service!" })
          ] })
        ]
      }
    ),
    profile.approvalStatus === ApprovalStatus.rejected && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-start gap-3 p-4 rounded-xl bg-destructive/10 border border-destructive/20",
        "data-ocid": "provider.dashboard.rejected_banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-5 h-5 text-destructive mt-0.5 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-destructive", children: "Application Rejected" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive/80 mt-0.5", children: "Your application was not approved. Please contact support or re-submit with updated information." })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleUser, { className: "w-8 h-8 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold truncate", children: profile.fullName }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          profile.city,
          ", ",
          profile.state
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          profile.phone,
          profile.email ? ` · ${profile.email}` : ""
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 mt-2", children: profile.jobRoles.map((role) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "px-2 py-0.5 rounded-full text-xs bg-primary/10 text-primary font-medium",
            children: JOB_LABELS[role] ?? role
          },
          role
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Experience" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold", children: EXPERIENCE_LABELS[profile.workExperience] ?? profile.workExperience }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Per Day" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold", children: [
          "₹",
          profile.labourCharges.perDay.toString()
        ] }),
        profile.labourCharges.perHour !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Per Hour" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold", children: [
            "₹",
            profile.labourCharges.perHour.toString()
          ] })
        ] })
      ] })
    ] }) }),
    profile.approvalStatus === ApprovalStatus.approved && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
      {
        icon: CalendarCheck,
        label: "Confirmed",
        value: confirmedCount,
        color: "text-blue-500"
      },
      {
        icon: CircleCheck,
        label: "Completed",
        value: completedCount,
        color: "text-green-500"
      },
      {
        icon: Clock,
        label: "Pending",
        value: pendingCount,
        color: "text-yellow-500"
      },
      {
        icon: Star,
        label: "Total Bookings",
        value: bookings.length,
        color: "text-primary"
      }
    ].map(({ icon: Icon, label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-xl p-4 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-5 h-5 ${color} mx-auto mb-1` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label })
        ]
      },
      label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => navigate({ to: "/provider/bookings" }),
          className: "flex items-center gap-3 p-4 bg-card border border-border rounded-xl hover:bg-muted/50 transition-colors text-left",
          "data-ocid": "provider.dashboard.bookings_link",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-5 h-5 text-primary shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm", children: "My Bookings" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "View and manage service requests" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => navigate({ to: "/provider/register" }),
          className: "flex items-center gap-3 p-4 bg-card border border-border rounded-xl hover:bg-muted/50 transition-colors text-left",
          "data-ocid": "provider.dashboard.edit_profile_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-5 h-5 text-primary shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm", children: "Update Profile" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Edit your service information" })
            ] })
          ]
        }
      )
    ] })
  ] }) });
}
export {
  ProviderDashboard as default
};
