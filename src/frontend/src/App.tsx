import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { Suspense, lazy } from "react";

// Lazy-load page components
const LandingPage = lazy(() => import("@/pages/Landing"));
const CustomerPage = lazy(() => import("@/pages/CustomerPortal"));
const CustomerRegisterPage = lazy(
  () => import("@/pages/customer/CustomerRegister"),
);
const CustomerBrowsePage = lazy(
  () => import("@/pages/customer/CustomerBrowse"),
);
const CustomerBookingsPage = lazy(
  () => import("@/pages/customer/CustomerBookings"),
);
const ProviderPage = lazy(() => import("@/pages/ProviderPortal"));
const ProviderRegisterPage = lazy(
  () => import("@/pages/provider/ProviderRegister"),
);
const ProviderDashboardPage = lazy(
  () => import("@/pages/provider/ProviderDashboard"),
);
const ProviderBookingsPage = lazy(
  () => import("@/pages/provider/ProviderBookings"),
);
const AdminPage = lazy(() => import("@/pages/AdminPortal"));
const AdminDashboard = lazy(() => import("@/pages/admin/AdminDashboard"));
const AdminProviders = lazy(() => import("@/pages/admin/AdminProviders"));
const AdminCustomers = lazy(() => import("@/pages/admin/AdminCustomers"));
const AdminBookings = lazy(() => import("@/pages/admin/AdminBookings"));

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <Loader2 className="w-8 h-8 animate-spin text-primary" />
  </div>
);

const rootRoute = createRootRoute({ component: Outlet });

const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LandingPage />
    </Suspense>
  ),
});

const customerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/customer",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CustomerPage />
    </Suspense>
  ),
});

const customerRegisterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/customer/register",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CustomerRegisterPage />
    </Suspense>
  ),
});

const customerBrowseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/customer/browse",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CustomerBrowsePage />
    </Suspense>
  ),
});

const customerBookingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/customer/bookings",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CustomerBookingsPage />
    </Suspense>
  ),
});

const providerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/provider",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProviderPage />
    </Suspense>
  ),
});

const providerRegisterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/provider/register",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProviderRegisterPage />
    </Suspense>
  ),
});

const providerDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/provider/dashboard",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProviderDashboardPage />
    </Suspense>
  ),
});

const providerBookingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/provider/bookings",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProviderBookingsPage />
    </Suspense>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminPage />
    </Suspense>
  ),
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/dashboard",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminDashboard />
    </Suspense>
  ),
});

const adminProvidersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/providers",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminProviders />
    </Suspense>
  ),
});

const adminCustomersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/customers",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminCustomers />
    </Suspense>
  ),
});

const adminBookingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/bookings",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminBookings />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  landingRoute,
  customerRoute,
  customerRegisterRoute,
  customerBrowseRoute,
  customerBookingsRoute,
  providerRoute,
  providerRegisterRoute,
  providerDashboardRoute,
  providerBookingsRoute,
  adminRoute,
  adminDashboardRoute,
  adminProvidersRoute,
  adminCustomersRoute,
  adminBookingsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2,
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster richColors closeButton />
    </QueryClientProvider>
  );
}
