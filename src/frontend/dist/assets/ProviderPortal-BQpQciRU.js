import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-DKMRbBe8.js";
import { P as ProviderLayout, B as Briefcase, C as ClipboardList } from "./ProviderLayout-X9Cjtf8U.js";
import { e as useAuth } from "./backend-BrLy4alg.js";
import { g as useMyProviderProfile } from "./useBackend-Ddhhf-b2.js";
import { U as UserPlus } from "./user-plus-BF_MNhD9.js";
import { C as CalendarCheck } from "./calendar-check-DJvl6q-2.js";
import { C as CircleCheck } from "./circle-check-jLqz14oZ.js";
import { C as Clock } from "./clock-COIPrMK6.js";
function ProviderPortal() {
  const { isAuthenticated, isInitializing, handleLogin } = useAuth();
  const navigate = useNavigate();
  const { data: profile, isLoading } = useMyProviderProfile();
  reactExports.useEffect(() => {
    if (!isInitializing && isAuthenticated && profile) {
      navigate({ to: "/provider/dashboard" });
    }
  }, [isInitializing, isAuthenticated, profile, navigate]);
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-[60vh] gap-6",
        "data-ocid": "provider.landing.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-8 h-8 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-md", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display mb-2", children: "Provider Portal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Sign in with Internet Identity to manage your service profile, view bookings, and grow your business on ServiceHub 360." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: handleLogin,
              className: "inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors",
              "data-ocid": "provider.landing.login_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4" }),
                "Sign In / Register"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2 w-full max-w-2xl", children: [
            {
              icon: ClipboardList,
              title: "Easy Registration",
              desc: "Fill out the partner form and get verified"
            },
            {
              icon: CalendarCheck,
              title: "Manage Bookings",
              desc: "Accept and complete service bookings"
            },
            {
              icon: CircleCheck,
              title: "Grow Your Business",
              desc: "Reach thousands of customers in your area"
            }
          ].map(({ icon: Icon, title, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border rounded-xl p-4 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6 text-primary mx-auto mb-2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm", children: title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: desc })
              ]
            },
            title
          )) })
        ]
      }
    ) });
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center min-h-[40vh]",
        "data-ocid": "provider.loading_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-6 h-6 animate-spin text-primary" })
      }
    ) });
  }
  if (!profile) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-[50vh] gap-4",
        "data-ocid": "provider.no_profile.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-7 h-7 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold mb-1", children: "Complete Your Registration" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Submit your partner collaboration form to get started." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: "/provider/register" }),
              className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors",
              "data-ocid": "provider.no_profile.register_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4" }),
                "Start Registration"
              ]
            }
          )
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex items-center justify-center min-h-[40vh]",
      "data-ocid": "provider.redirect.loading_state",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-6 h-6 animate-spin text-primary" })
    }
  ) });
}
export {
  ProviderPortal as default
};
