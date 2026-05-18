import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  User,
  Wrench,
  X,
} from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";

const PORTAL_BADGES = {
  Customer: { label: "Customer Portal", color: "bg-teal-100 text-teal-800" },
  Provider: {
    label: "Provider Portal",
    color: "bg-orange-100 text-orange-800",
  },
  Admin: { label: "Admin Portal", color: "bg-red-100 text-red-800" },
};

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    portalRole,
    handleLogin,
    handleLogout,
  } = useAuth();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/customer", label: "Customer", icon: User },
    { href: "/provider", label: "Provider", icon: Wrench },
    { href: "/admin", label: "Admin", icon: LayoutDashboard },
  ];

  const portalBadge = portalRole ? PORTAL_BADGES[portalRole] : null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 shrink-0"
              data-ocid="nav.logo_link"
            >
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Wrench className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg text-foreground tracking-tight">
                ServiceHub
                <span className="text-primary"> 360</span>
              </span>
            </Link>

            {/* Portal badge */}
            {portalBadge && (
              <span
                className={`hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  portalBadge.color
                }`}
              >
                {portalBadge.label}
              </span>
            )}

            {/* Desktop nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Portal navigation"
            >
              {navLinks.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  to={href}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPath.startsWith(href)
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                  data-ocid={`nav.${label.toLowerCase()}_link`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              ))}
            </nav>

            {/* Auth button */}
            <div className="flex items-center gap-2">
              <Button
                onClick={isAuthenticated ? handleLogout : handleLogin}
                disabled={isInitializing || isLoggingIn}
                variant={isAuthenticated ? "outline" : "default"}
                size="sm"
                className="hidden sm:flex items-center gap-1.5"
                data-ocid="nav.auth_button"
              >
                {isInitializing || isLoggingIn ? (
                  <span className="animate-spin w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full inline-block" />
                ) : isAuthenticated ? (
                  <LogOut className="w-3.5 h-3.5" />
                ) : (
                  <LogIn className="w-3.5 h-3.5" />
                )}
                {isInitializing
                  ? "Loading…"
                  : isLoggingIn
                    ? "Signing in…"
                    : isAuthenticated
                      ? "Sign Out"
                      : "Sign In"}
              </Button>

              {/* Mobile menu button */}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
                data-ocid="nav.mobile_menu_button"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile nav */}
          {mobileOpen && (
            <div className="md:hidden pb-3 space-y-1 border-t border-border pt-3">
              {navLinks.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  to={href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPath.startsWith(href)
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                  data-ocid={`nav.mobile_${label.toLowerCase()}_link`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              ))}
              <div className="pt-2 px-3">
                <Button
                  onClick={() => {
                    setMobileOpen(false);
                    isAuthenticated ? handleLogout() : handleLogin();
                  }}
                  disabled={isInitializing || isLoggingIn}
                  variant={isAuthenticated ? "outline" : "default"}
                  size="sm"
                  className="w-full"
                  data-ocid="nav.mobile_auth_button"
                >
                  {isAuthenticated ? "Sign Out" : "Sign In"}
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
