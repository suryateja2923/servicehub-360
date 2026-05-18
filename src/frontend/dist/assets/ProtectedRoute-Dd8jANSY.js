import { d as useInternetIdentity, u as useNavigate, r as reactExports, j as jsxRuntimeExports, a as LoaderCircle } from "./index-DKMRbBe8.js";
function ProtectedRoute({
  children,
  requireAuth = true,
  redirectTo = "/"
}) {
  const { isAuthenticated, isInitializing } = useInternetIdentity();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (!isInitializing && requireAuth && !isAuthenticated) {
      navigate({ to: redirectTo });
    }
  }, [isAuthenticated, isInitializing, requireAuth, redirectTo, navigate]);
  if (isInitializing) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center min-h-[60vh]",
        "data-ocid": "protected.loading_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-8 h-8 animate-spin text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Authenticating…" })
        ] })
      }
    );
  }
  if (requireAuth && !isAuthenticated) {
    return null;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
}
export {
  ProtectedRoute as P
};
