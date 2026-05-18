import { Layout } from "@/components/Layout";
import { useAuth } from "@/hooks/useAuth";
import { Link, useRouterState } from "@tanstack/react-router";
import { CalendarCheck, Home } from "lucide-react";
import type { ReactNode } from "react";

const CUSTOMER_NAV = [
  { href: "/customer", label: "Home", icon: Home, exact: true },
  { href: "/customer/browse", label: "Browse Services", icon: CalendarCheck },
  { href: "/customer/bookings", label: "My Bookings", icon: CalendarCheck },
];

interface CustomerLayoutProps {
  children: ReactNode;
}

export function CustomerLayout({ children }: CustomerLayoutProps) {
  const { isAuthenticated } = useAuth();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {isAuthenticated && (
            <aside className="hidden lg:block w-56 shrink-0">
              <nav className="bg-card rounded-xl border border-border p-3 sticky top-24 space-y-0.5">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 pb-2">
                  Customer Portal
                </p>
                {CUSTOMER_NAV.map(({ href, label, icon: Icon, exact }) => {
                  const isActive = exact
                    ? currentPath === href
                    : currentPath.startsWith(href);
                  return (
                    <Link
                      key={href}
                      to={href}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted"
                      }`}
                      data-ocid={`customer.sidebar.${label.toLowerCase().replace(/\s+/g, "_")}_link`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{label}</span>
                    </Link>
                  );
                })}
              </nav>
            </aside>
          )}
          <div className="flex-1 min-w-0">{children}</div>
        </div>
      </div>
    </Layout>
  );
}
