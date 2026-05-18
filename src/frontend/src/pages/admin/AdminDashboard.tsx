import { AdminLayout } from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminDashboardStats, useIsAdmin } from "@/hooks/useBackend";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Users,
  Wrench,
} from "lucide-react";

const QUICK_ACTIONS = [
  {
    title: "Pending Approvals",
    description: "Review and approve new provider applications",
    href: "/admin/providers?filter=pending",
    icon: Clock,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    ocid: "admin.dashboard.pending_approvals_link",
  },
  {
    title: "All Providers",
    description: "Manage all service providers on the platform",
    href: "/admin/providers",
    icon: Wrench,
    color: "text-primary",
    bg: "bg-primary/10",
    ocid: "admin.dashboard.all_providers_link",
  },
  {
    title: "All Customers",
    description: "View and manage registered customer accounts",
    href: "/admin/customers",
    icon: Users,
    color: "text-green-500",
    bg: "bg-green-500/10",
    ocid: "admin.dashboard.all_customers_link",
  },
  {
    title: "All Bookings",
    description: "Track service bookings across the platform",
    href: "/admin/bookings",
    icon: BookOpen,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    ocid: "admin.dashboard.all_bookings_link",
  },
];

export default function AdminDashboard() {
  const { data: isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const { data: stats, isLoading: statsLoading } = useAdminDashboardStats();

  if (isAdminLoading) {
    return (
      <AdminLayout>
        <div
          className="flex items-center justify-center h-64"
          data-ocid="admin.dashboard.loading_state"
        >
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      </AdminLayout>
    );
  }

  if (!isAdmin) {
    return (
      <AdminLayout>
        <div
          className="flex flex-col items-center justify-center h-64 gap-4"
          data-ocid="admin.dashboard.error_state"
        >
          <ShieldAlert className="w-16 h-16 text-destructive" />
          <h2 className="text-xl font-semibold text-foreground">
            Not authorized — Admin access only
          </h2>
          <p className="text-muted-foreground">
            You do not have permission to view this page.
          </p>
        </div>
      </AdminLayout>
    );
  }

  const statCards = [
    {
      label: "Total Customers",
      value: stats ? Number(stats.totalCustomers) : 0,
      icon: Users,
      color: "text-green-500",
      bg: "bg-green-500/10",
      ocid: "admin.dashboard.total_customers_card",
    },
    {
      label: "Total Providers",
      value: stats ? Number(stats.totalProviders) : 0,
      icon: Wrench,
      color: "text-primary",
      bg: "bg-primary/10",
      ocid: "admin.dashboard.total_providers_card",
    },
    {
      label: "Pending Approvals",
      value: stats ? Number(stats.pendingApprovals) : 0,
      icon: Clock,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      ocid: "admin.dashboard.pending_approvals_card",
    },
    {
      label: "Total Bookings",
      value: stats ? Number(stats.totalBookings) : 0,
      icon: BookOpen,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      ocid: "admin.dashboard.total_bookings_card",
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Overview of platform activity
          </p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {statCards.map(({ label, value, icon: Icon, color, bg, ocid }) => (
            <Card key={label} className="border-border" data-ocid={ocid}>
              <CardContent className="p-5 flex items-center gap-4">
                <div className={`${bg} rounded-xl p-3 shrink-0`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <div className="min-w-0">
                  {statsLoading ? (
                    <Skeleton className="h-8 w-16 mb-1" />
                  ) : (
                    <p className="text-3xl font-bold text-foreground">
                      {value.toLocaleString()}
                    </p>
                  )}
                  <p className="text-sm text-muted-foreground truncate">
                    {label}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {QUICK_ACTIONS.map(
              ({ title, description, href, icon: Icon, color, bg, ocid }) => (
                <Link key={href} to={href} data-ocid={ocid}>
                  <Card className="border-border hover:border-primary/50 hover:shadow-md transition-all duration-200 cursor-pointer group">
                    <CardContent className="p-5 flex items-start gap-4">
                      <div
                        className={`${bg} rounded-xl p-3 shrink-0 group-hover:scale-105 transition-transform`}
                      >
                        <Icon className={`w-5 h-5 ${color}`} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {title}
                        </p>
                        <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                          {description}
                        </p>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary transition-colors ml-auto mt-0.5 shrink-0" />
                    </CardContent>
                  </Card>
                </Link>
              ),
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
