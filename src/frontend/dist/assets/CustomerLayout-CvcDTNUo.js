import { e as useRouterState, j as jsxRuntimeExports, L as Link } from "./index-DKMRbBe8.js";
import { e as useAuth, L as Layout } from "./backend-BrLy4alg.js";
import { H as House } from "./house-MnBHrwpF.js";
import { C as CalendarCheck } from "./calendar-check-DJvl6q-2.js";
const CUSTOMER_NAV = [
  { href: "/customer", label: "Home", icon: House, exact: true },
  { href: "/customer/browse", label: "Browse Services", icon: CalendarCheck },
  { href: "/customer/bookings", label: "My Bookings", icon: CalendarCheck }
];
function CustomerLayout({ children }) {
  const { isAuthenticated } = useAuth();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6", children: [
    isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden lg:block w-56 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "bg-card rounded-xl border border-border p-3 sticky top-24 space-y-0.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 pb-2", children: "Customer Portal" }),
      CUSTOMER_NAV.map(({ href, label, icon: Icon, exact }) => {
        const isActive = exact ? currentPath === href : currentPath.startsWith(href);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: href,
            className: `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`,
            "data-ocid": `customer.sidebar.${label.toLowerCase().replace(/\s+/g, "_")}_link`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: label })
            ]
          },
          href
        );
      })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children })
  ] }) }) });
}
export {
  CustomerLayout as C
};
