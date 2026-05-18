import { AdminLayout } from "@/components/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ApprovalStatus,
  ViolationStatus,
  useAdminAllProviders,
  useAdminApproveProvider,
  useAdminRejectProvider,
  useAdminUpdateViolationStatus,
  useIsAdmin,
} from "@/hooks/useBackend";
import type { ProviderProfile } from "@/types";
import { ShieldAlert } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type FilterTab = "all" | "pending" | "approved" | "rejected";

const FILTER_TABS: { label: string; value: FilterTab }[] = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
];

function approvalBadge(status: ApprovalStatus) {
  switch (status) {
    case ApprovalStatus.pending:
      return (
        <Badge className="bg-blue-500/15 text-blue-600 border-blue-500/30 hover:bg-blue-500/20">
          Pending
        </Badge>
      );
    case ApprovalStatus.approved:
      return (
        <Badge className="bg-green-500/15 text-green-600 border-green-500/30 hover:bg-green-500/20">
          Approved
        </Badge>
      );
    case ApprovalStatus.rejected:
      return (
        <Badge className="bg-destructive/15 text-destructive border-destructive/30 hover:bg-destructive/20">
          Rejected
        </Badge>
      );
  }
}

function violationBadge(status: ViolationStatus) {
  switch (status) {
    case ViolationStatus.none:
      return (
        <Badge className="bg-green-500/15 text-green-600 border-green-500/30 hover:bg-green-500/20">
          None
        </Badge>
      );
    case ViolationStatus.warning:
      return (
        <Badge className="bg-yellow-500/15 text-yellow-600 border-yellow-500/30 hover:bg-yellow-500/20">
          Warning
        </Badge>
      );
    case ViolationStatus.suspended:
      return (
        <Badge className="bg-orange-500/15 text-orange-600 border-orange-500/30 hover:bg-orange-500/20">
          Suspended
        </Badge>
      );
    case ViolationStatus.banned:
      return (
        <Badge className="bg-destructive/15 text-destructive border-destructive/30 hover:bg-destructive/20">
          Banned
        </Badge>
      );
  }
}

function formatJobRole(role: string) {
  return role
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

function ProviderRow({
  provider,
  index,
}: { provider: ProviderProfile; index: number }) {
  const approve = useAdminApproveProvider();
  const reject = useAdminRejectProvider();
  const updateViolation = useAdminUpdateViolationStatus();
  const [violationValue, setViolationValue] = useState<ViolationStatus>(
    provider.violationStatus,
  );

  const isPending = provider.approvalStatus === ApprovalStatus.pending;
  const isApproved = provider.approvalStatus === ApprovalStatus.approved;

  const displayedRoles =
    provider.jobRoles.slice(0, 3).map(formatJobRole).join(", ") +
    (provider.jobRoles.length > 3 ? ` +${provider.jobRoles.length - 3}` : "");

  const handleApprove = async () => {
    try {
      await approve.mutateAsync(provider.principal);
      toast.success(`${provider.fullName} approved successfully`);
    } catch {
      toast.error("Failed to approve provider");
    }
  };

  const handleReject = async () => {
    try {
      await reject.mutateAsync(provider.principal);
      toast.success(`${provider.fullName} rejected`);
    } catch {
      toast.error("Failed to reject provider");
    }
  };

  const handleViolationChange = async (value: string) => {
    const newStatus = value as ViolationStatus;
    setViolationValue(newStatus);
    try {
      await updateViolation.mutateAsync({
        providerId: provider.principal,
        status: newStatus,
      });
      toast.success("Violation status updated");
    } catch {
      toast.error("Failed to update violation status");
      setViolationValue(provider.violationStatus);
    }
  };

  return (
    <tr
      className="border-b border-border hover:bg-muted/30 transition-colors"
      data-ocid={`admin.providers.item.${index}`}
    >
      <td className="px-4 py-3 font-medium text-foreground">
        {provider.fullName}
      </td>
      <td className="px-4 py-3 text-muted-foreground">{provider.phone}</td>
      <td className="px-4 py-3 text-muted-foreground">{provider.city}</td>
      <td className="px-4 py-3 text-muted-foreground text-sm max-w-[200px] truncate">
        {displayedRoles}
      </td>
      <td className="px-4 py-3">{approvalBadge(provider.approvalStatus)}</td>
      <td className="px-4 py-3">{violationBadge(provider.violationStatus)}</td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2 flex-wrap">
          {isPending && (
            <Button
              size="sm"
              variant="outline"
              className="border-green-500/50 text-green-600 hover:bg-green-500/10 h-7 text-xs"
              onClick={handleApprove}
              disabled={approve.isPending}
              data-ocid={`admin.providers.approve_button.${index}`}
            >
              Approve
            </Button>
          )}
          {(isPending || isApproved) && (
            <Button
              size="sm"
              variant="outline"
              className="border-destructive/50 text-destructive hover:bg-destructive/10 h-7 text-xs"
              onClick={handleReject}
              disabled={reject.isPending}
              data-ocid={`admin.providers.reject_button.${index}`}
            >
              Reject
            </Button>
          )}
          <Select value={violationValue} onValueChange={handleViolationChange}>
            <SelectTrigger
              className="h-7 text-xs w-[110px]"
              data-ocid={`admin.providers.violation_select.${index}`}
            >
              <SelectValue placeholder="Violation" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ViolationStatus.none}>None</SelectItem>
              <SelectItem value={ViolationStatus.warning}>Warning</SelectItem>
              <SelectItem value={ViolationStatus.suspended}>
                Suspended
              </SelectItem>
              <SelectItem value={ViolationStatus.banned}>Banned</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </td>
    </tr>
  );
}

export default function AdminProviders() {
  const { data: isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const { data: providers = [], isLoading } = useAdminAllProviders();
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");

  if (isAdminLoading) {
    return (
      <AdminLayout>
        <div
          className="flex items-center justify-center h-64"
          data-ocid="admin.providers.loading_state"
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
          data-ocid="admin.providers.error_state"
        >
          <ShieldAlert className="w-16 h-16 text-destructive" />
          <h2 className="text-xl font-semibold text-foreground">
            Not authorized — Admin access only
          </h2>
        </div>
      </AdminLayout>
    );
  }

  const filtered = providers.filter((p) => {
    if (activeFilter === "all") return true;
    return p.approvalStatus === activeFilter;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Providers</h1>
          <p className="text-muted-foreground mt-1">
            Manage all service providers
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          className="flex gap-2 flex-wrap"
          data-ocid="admin.providers.filter_tabs"
        >
          {FILTER_TABS.map(({ label, value }) => (
            <button
              key={value}
              type="button"
              onClick={() => setActiveFilter(value)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
                activeFilter === value
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-muted-foreground border-border hover:bg-muted"
              }`}
              data-ocid={`admin.providers.${value}_tab`}
            >
              {label}{" "}
              <span className="ml-1 opacity-70">
                (
                {value === "all"
                  ? providers.length
                  : providers.filter((p) => p.approvalStatus === value).length}
                )
              </span>
            </button>
          ))}
        </div>

        <Card className="border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  <th className="px-4 py-3 text-left font-semibold text-foreground">
                    Name
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">
                    Phone
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">
                    City
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">
                    Job Roles
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">
                    Approval
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">
                    Violation
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton rows
                    <tr key={`row-${i}`} className="border-b border-border">
                      {Array.from({ length: 7 }).map((_, j) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton cells
                        <td key={`cell-${i}-${j}`} className="px-4 py-3">
                          <Skeleton className="h-4 w-full" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-12 text-center text-muted-foreground"
                      data-ocid="admin.providers.empty_state"
                    >
                      No providers found for this filter.
                    </td>
                  </tr>
                ) : (
                  filtered.map((provider, i) => (
                    <ProviderRow
                      key={provider.principal.toString()}
                      provider={provider}
                      index={i + 1}
                    />
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
