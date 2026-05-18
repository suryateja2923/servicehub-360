import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateBooking } from "@/hooks/useBackend";
import type { ProviderProfile } from "@/types";
import { ServiceCategory } from "@/types";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface BookingModalProps {
  provider: ProviderProfile;
  open: boolean;
  onClose: () => void;
}

export function BookingModal({ provider, open, onClose }: BookingModalProps) {
  const [date, setDate] = useState("");
  const createBooking = useCreateBooking();

  // Determine primary category from provider's first job role
  function getPrimaryCategory(): ServiceCategory {
    const role = provider.jobRoles[0];
    const vehicleRoles = [
      "bikeMechanic",
      "carMechanic",
      "batteryRepair",
      "punctureRepair",
    ];
    const homeRoles = ["houseCleaning", "kitchenCleaning", "bathroomCleaning"];
    const applianceRoles = [
      "acRepair",
      "acCleaning",
      "refrigeratorRepair",
      "washingMachineRepair",
    ];
    const careRoles = ["babyCare", "petCare", "elderCare"];
    const utilityRoles = ["electrician", "plumber", "carpenter"];

    if (vehicleRoles.includes(role)) return ServiceCategory.vehicleServices;
    if (homeRoles.includes(role)) return ServiceCategory.homeServices;
    if (applianceRoles.includes(role)) return ServiceCategory.applianceServices;
    if (careRoles.includes(role)) return ServiceCategory.careServices;
    if (utilityRoles.includes(role)) return ServiceCategory.utilityServices;
    return ServiceCategory.beautyServices;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!date) {
      toast.error("Please select a service date.");
      return;
    }
    const dateMs = new Date(date).getTime();
    if (Number.isNaN(dateMs)) {
      toast.error("Invalid date selected.");
      return;
    }
    try {
      await createBooking.mutateAsync({
        providerId: provider.principal,
        serviceCategory: getPrimaryCategory(),
        bookingDate: BigInt(dateMs),
      });
      toast.success("Booking confirmed! The provider will be in touch.");
      setDate("");
      onClose();
    } catch {
      toast.error("Failed to create booking. Please try again.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-md" data-ocid="booking.dialog">
        <DialogHeader>
          <DialogTitle className="font-display">
            Book {provider.fullName}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-muted/40 rounded-lg p-4 space-y-1">
            <p className="text-sm text-muted-foreground">Provider</p>
            <p className="font-semibold text-foreground">{provider.fullName}</p>
            <p className="text-sm text-muted-foreground">
              {provider.city}, {provider.state}
            </p>
            <p className="text-sm font-medium text-primary">
              ₹{provider.labourCharges.perDay.toString()}/day
              {provider.labourCharges.perHour
                ? ` · ₹${provider.labourCharges.perHour.toString()}/hr`
                : ""}
            </p>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="booking-date">Service Date</Label>
            <Input
              id="booking-date"
              type="date"
              value={date}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setDate(e.target.value)}
              required
              data-ocid="booking.date_input"
            />
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="booking.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createBooking.isPending}
              data-ocid="booking.confirm_button"
            >
              {createBooking.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Booking…
                </>
              ) : (
                "Confirm Booking"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
