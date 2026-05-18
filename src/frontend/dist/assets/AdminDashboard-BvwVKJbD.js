import { j as jsxRuntimeExports, L as Link } from "./index-DKMRbBe8.js";
import { A as AdminLayout, S as ShieldAlert, B as BookOpen } from "./AdminLayout-DRqdRtQT.js";
import { C as Card, a as CardContent } from "./card-Dw5Ms32K.js";
import { S as Skeleton } from "./skeleton-BUXvVxMi.js";
import { j as useIsAdmin, k as useAdminDashboardStats } from "./useBackend-Ddhhf-b2.js";
import { U as Users } from "./users-CgNFCnnY.js";
import { W as Wrench } from "./backend-BrLy4alg.js";
import { C as Clock } from "./clock-COIPrMK6.js";
import { C as CircleCheck } from "./circle-check-jLqz14oZ.js";
import "./shield-check-CxyTQMaI.js";
const QUICK_ACTIONS = [
  {
    title: "Pending Approvals",
    description: "Review and approve new provider applications",
    href: "/admin/providers?filter=pending",
    icon: Clock,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    ocid: "admin.dashboard.pending_approvals_link"
  },
  {
    title: "All Providers",
    description: "Manage all service providers on the platform",
    href: "/admin/providers",
    icon: Wrench,
    color: "text-primary",
    bg: "bg-primary/10",
    ocid: "admin.dashboard.all_providers_link"
  },
  {
    title: "All Customers",
    description: "View and manage registered customer accounts",
    href: "/admin/customers",
    icon: Users,
    color: "text-green-500",
    bg: "bg-green-500/10",
    ocid: "admin.dashboard.all_customers_link"
  },
  {
    title: "All Bookings",
    description: "Track service bookings across the platform",
    href: "/admin/bookings",
    icon: BookOpen,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    ocid: "admin.dashboard.all_bookings_link"
  }
];
function AdminDashboard() {
  const { data: isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const { data: stats, isLoading: statsLoading } = useAdminDashboardStats();
  if (isAdminLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center h-64",
        "data-ocid": "admin.dashboard.loading_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-spin rounded-full h-8 w-8 border-b-2 border-primary" })
      }
    ) });
  }
  if (!isAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center h-64 gap-4",
        "data-ocid": "admin.dashboard.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "w-16 h-16 text-destructive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold text-foreground", children: "Not authorized — Admin access only" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "You do not have permission to view this page." })
        ]
      }
    ) });
  }
  const statCards = [
    {
      label: "Total Customers",
      value: stats ? Number(stats.totalCustomers) : 0,
      icon: Users,
      color: "text-green-500",
      bg: "bg-green-500/10",
      ocid: "admin.dashboard.total_customers_card"
    },
    {
      label: "Total Providers",
      value: stats ? Number(stats.totalProviders) : 0,
      icon: Wrench,
      color: "text-primary",
      bg: "bg-primary/10",
      ocid: "admin.dashboard.total_providers_card"
    },
    {
      label: "Pending Approvals",
      value: stats ? Number(stats.pendingApprovals) : 0,
      icon: Clock,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      ocid: "admin.dashboard.pending_approvals_card"
    },
    {
      label: "Total Bookings",
      value: stats ? Number(stats.totalBookings) : 0,
      icon: BookOpen,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      ocid: "admin.dashboard.total_bookings_card"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: "Admin Dashboard" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Overview of platform activity" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4", children: statCards.map(({ label, value, icon: Icon, color, bg, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", "data-ocid": ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `${bg} rounded-xl p-3 shrink-0`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-6 h-6 ${color}` }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        statsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-16 mb-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold text-foreground", children: value.toLocaleString() }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate", children: label })
      ] })
    ] }) }, label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-foreground mb-4", children: "Quick Actions" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: QUICK_ACTIONS.map(
        ({ title, description, href, icon: Icon, color, bg, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: href, "data-ocid": ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border hover:border-primary/50 hover:shadow-md transition-all duration-200 cursor-pointer group", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex items-start gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `${bg} rounded-xl p-3 shrink-0 group-hover:scale-105 transition-transform`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-5 h-5 ${color}` })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground group-hover:text-primary transition-colors", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5 line-clamp-2", children: description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-muted-foreground/40 group-hover:text-primary transition-colors ml-auto mt-0.5 shrink-0" })
        ] }) }) }, href)
      ) })
    ] })
  ] }) });
}
export {
  AdminDashboard as default
};
