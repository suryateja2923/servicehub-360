import { c as createLucideIcon, e as useRouterState, j as jsxRuntimeExports, L as Link } from "./index-DKMRbBe8.js";
import { e as useAuth, L as Layout } from "./backend-BrLy4alg.js";
import { C as CalendarCheck } from "./calendar-check-DJvl6q-2.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
  ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
];
const Briefcase = createLucideIcon("briefcase", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ],
  ["path", { d: "M12 11h4", key: "1jrz19" }],
  ["path", { d: "M12 16h4", key: "n85exb" }],
  ["path", { d: "M8 11h.01", key: "1dfujw" }],
  ["path", { d: "M8 16h.01", key: "18s6g9" }]
];
const ClipboardList = createLucideIcon("clipboard-list", __iconNode);
const PROVIDER_NAV = [
  { href: "/provider", label: "Dashboard", icon: Briefcase, exact: true },
  { href: "/provider/register", label: "Registration", icon: ClipboardList },
  { href: "/provider/bookings", label: "My Bookings", icon: CalendarCheck }
];
function ProviderLayout({ children }) {
  const { isAuthenticated } = useAuth();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6", children: [
    isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden lg:block w-56 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "bg-card rounded-xl border border-border p-3 sticky top-24 space-y-0.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 pb-2", children: "Provider Portal" }),
      PROVIDER_NAV.map(({ href, label, icon: Icon, exact }) => {
        const isActive = exact ? currentPath === href : currentPath.startsWith(href);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: href,
            className: `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`,
            "data-ocid": `provider.sidebar.${label.toLowerCase().replace(/\s+/g, "_")}_link`,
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
  Briefcase as B,
  ClipboardList as C,
  ProviderLayout as P
};
