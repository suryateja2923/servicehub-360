import { CustomerLayout } from "@/components/CustomerLayout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { ServiceCategoryBadge } from "@/components/ServiceCategoryBadge";
import { SERVICE_CATEGORY_CONFIG } from "@/components/ServiceCategoryBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useApprovedProviders, useMyCustomerProfile } from "@/hooks/useBackend";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarCheck,
  Search,
  Star,
  UserPlus,
} from "lucide-react";

export default function CustomerPortal() {
  const navigate = useNavigate();
  const { data: profile, isLoading: profileLoading } = useMyCustomerProfile();
  const { data: providers, isLoading: providersLoading } =
    useApprovedProviders();

  return (
    <CustomerLayout>
      <ProtectedRoute>
        <div className="space-y-6">
          {/* Welcome banner */}
          {profileLoading ? (
            <Skeleton className="h-24 w-full rounded-xl" />
          ) : profile ? (
            <div className="bg-gradient-to-r from-primary/10 to-accent/5 rounded-xl p-5 border border-primary/20">
              <h1 className="font-display text-2xl font-bold text-foreground">
                Welcome back, {profile.name}!
              </h1>
              <p className="text-muted-foreground mt-1">
                Find and book services from verified professionals.
              </p>
            </div>
          ) : (
            <div
              className="bg-card rounded-xl p-6 border border-border"
              data-ocid="customer.empty_state"
            >
              <h1 className="font-display text-2xl font-bold text-foreground mb-2">
                Welcome to ServiceHub 360
              </h1>
              <p className="text-muted-foreground mb-4">
                Complete your customer profile to start booking services.
              </p>
              <Button
                onClick={() => navigate({ to: "/customer/register" as never })}
                className="gap-2"
                data-ocid="customer.register_button"
              >
                <UserPlus className="w-4 h-4" /> Complete Registration
              </Button>
            </div>
          )}

          {/* Quick actions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: Search,
                title: "Browse Services",
                desc: "Find verified professionals",
                href: "/customer/browse",
                ocid: "customer.browse_button",
              },
              {
                icon: CalendarCheck,
                title: "My Bookings",
                desc: "Track your appointments",
                href: "/customer/bookings",
                ocid: "customer.bookings_button",
              },
              {
                icon: Star,
                title: "My Reviews",
                desc: "Rate completed services",
                href: "/customer/bookings",
                ocid: "customer.reviews_button",
              },
            ].map(({ icon: Icon, title, desc, href, ocid }) => (
              <Card
                key={href}
                className="cursor-pointer hover:shadow-md transition-shadow hover:border-primary/30"
                onClick={() => navigate({ to: href as never })}
                data-ocid={ocid}
              >
                <CardContent className="p-4 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {title}
                    </p>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Featured providers */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-bold text-foreground">
                Available Providers
              </h2>
              <Button
                variant="ghost"
                size="sm"
                className="gap-1"
                onClick={() => navigate({ to: "/customer/browse" as never })}
                data-ocid="customer.view_all_button"
              >
                View all <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>
            {providersLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-32 w-full rounded-xl" />
                ))}
              </div>
            ) : providers && providers.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {providers.slice(0, 6).map((p, idx) => (
                  <Card
                    key={p.principal.toString()}
                    className="border-border"
                    data-ocid={`customer.provider.item.${idx + 1}`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-semibold text-foreground truncate">
                            {p.fullName}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {p.city}, {p.state}
                          </p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {p.jobRoles.slice(0, 2).map((role) => (
                              <span
                                key={role}
                                className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground"
                              >
                                {role}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold text-primary">
                            ₹{p.labourCharges.perDay.toString()}/day
                          </p>
                          {p.jobRoles.length > 0 && (
                            <ServiceCategoryBadge
                              category={
                                Object.values(SERVICE_CATEGORY_CONFIG).find(
                                  (c) => c,
                                )
                                  ? (Object.keys(
                                      SERVICE_CATEGORY_CONFIG,
                                    )[0] as never)
                                  : ("vehicleServices" as never)
                              }
                              showIcon={false}
                              size="sm"
                            />
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div
                className="text-center py-12 bg-muted/30 rounded-xl"
                data-ocid="customer.providers.empty_state"
              >
                <Search className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">
                  No approved providers yet. Check back soon!
                </p>
              </div>
            )}
          </div>
        </div>
      </ProtectedRoute>
    </CustomerLayout>
  );
}
