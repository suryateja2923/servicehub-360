import { AdminLayout } from "@/components/AdminLayout";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminAllCustomers, useIsAdmin } from "@/hooks/useBackend";
import { ShieldAlert } from "lucide-react";

export default function AdminCustomers() {
  const { data: isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const { data: customers = [], isLoading } = useAdminAllCustomers();

  if (isAdminLoading) {
    return (
      <AdminLayout>
        <div
          className="flex items-center justify-center h-64"
          data-ocid="admin.customers.loading_state"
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
          data-ocid="admin.customers.error_state"
        >
          <ShieldAlert className="w-16 h-16 text-destructive" />
          <h2 className="text-xl font-semibold text-foreground">
            Not authorized — Admin access only
          </h2>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Customers</h1>
          <p className="text-muted-foreground mt-1">
            {customers.length} registered customer
            {customers.length !== 1 ? "s" : ""}
          </p>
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
                    Email
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">
                    City
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">
                    Aadhaar Number
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-foreground">
                    Age
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">
                    Registered
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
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
                ) : customers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-12 text-center text-muted-foreground"
                      data-ocid="admin.customers.empty_state"
                    >
                      No customers registered yet.
                    </td>
                  </tr>
                ) : (
                  customers.map((customer, i) => (
                    <tr
                      key={customer.principal.toString()}
                      className="border-b border-border hover:bg-muted/30 transition-colors"
                      data-ocid={`admin.customers.item.${i + 1}`}
                    >
                      <td className="px-4 py-3 font-medium text-foreground">
                        {customer.name}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {customer.phone}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {customer.email || "—"}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {customer.city}
                      </td>
                      <td className="px-4 py-3 font-mono text-muted-foreground text-xs">
                        {customer.aadhaarNumber}
                      </td>
                      <td className="px-4 py-3 text-right text-muted-foreground">
                        {Number(customer.age)}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {new Date(
                          Number(customer.registeredAt),
                        ).toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </td>
                    </tr>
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
