import { CustomerLayout } from "@/components/CustomerLayout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import {
  SERVICE_CATEGORY_CONFIG,
  ServiceCategoryBadge,
} from "@/components/ServiceCategoryBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useProvidersByCategory } from "@/hooks/useBackend";
import { ServiceCategory } from "@/types";
import type { ProviderProfile } from "@/types";
import { Clock, MapPin, Search, Star, Users } from "lucide-react";
import { useState } from "react";
import { BookingModal } from "./BookingModal";

const CATEGORIES = Object.values(ServiceCategory);

const EXPERIENCE_LABELS: Record<string, string> = {
  oneToTwo: "1–2 Years",
  threeToFive: "3–5 Years",
  sixToTen: "6–10 Years",
  elevenToFifteen: "11–15 Years",
  sixteenToTwenty: "16–20 Years",
  twentyOneToThirty: "21–30 Years",
  thirtyOnePlus: "31+ Years",
  fortyFivePlus: "45+ Years",
};

const JOB_ROLE_LABELS: Record<string, string> = {
  bikeMechanic: "Bike Mechanic",
  carMechanic: "Car Mechanic",
  batteryRepair: "Battery Repair",
  punctureRepair: "Puncture Repair",
  houseCleaning: "House Cleaning",
  kitchenCleaning: "Kitchen Cleaning",
  bathroomCleaning: "Bathroom Cleaning",
  acCleaning: "AC Cleaning",
  acRepair: "AC Repair",
  refrigeratorRepair: "Refrigerator Repair",
  washingMachineRepair: "Washing Machine Repair",
  babyCare: "Baby Caretaker",
  petCare: "Pet Caretaker",
  elderCare: "Elder Caretaker",
  electrician: "Electrician",
  plumber: "Plumber",
  carpenter: "Carpenter",
  maleGrooming: "Male Grooming",
  femaleBeauty: "Female Beauty",
};

function ProviderCard({
  provider,
  idx,
  onBook,
}: {
  provider: ProviderProfile;
  idx: number;
  onBook: (p: ProviderProfile) => void;
}) {
  return (
    <Card
      className="border-border hover:shadow-md transition-shadow"
      data-ocid={`customer.provider.item.${idx}`}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="min-w-0">
            <h3 className="font-semibold text-foreground truncate text-base">
              {provider.fullName}
            </h3>
            <div className="flex items-center gap-1 mt-0.5 text-xs text-muted-foreground">
              <MapPin className="w-3 h-3 shrink-0" />
              <span className="truncate">
                {provider.city}, {provider.state}
              </span>
            </div>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-base font-bold text-primary">
              ₹{provider.labourCharges.perDay.toString()}
              <span className="text-xs font-normal text-muted-foreground">
                /day
              </span>
            </p>
            {provider.labourCharges.perHour && (
              <p className="text-xs text-muted-foreground">
                ₹{provider.labourCharges.perHour.toString()}/hr
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
          {provider.jobRoles.slice(0, 3).map((role) => (
            <span
              key={role}
              className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full"
            >
              {JOB_ROLE_LABELS[role] ?? role}
            </span>
          ))}
          {provider.jobRoles.length > 3 && (
            <span className="text-xs text-muted-foreground px-2 py-0.5">
              +{provider.jobRoles.length - 3} more
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {EXPERIENCE_LABELS[provider.workExperience] ??
                provider.workExperience}
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {provider.languages
                .map((l) => l.charAt(0).toUpperCase() + l.slice(1))
                .join(", ")}
            </span>
          </div>
          <Button
            size="sm"
            onClick={() => onBook(provider)}
            className="shrink-0 gap-1.5"
            data-ocid={`customer.provider.book_button.${idx}`}
          >
            <Star className="w-3.5 h-3.5" /> Book Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function CategoryProviderList({
  category,
  search,
  onBook,
}: {
  category: ServiceCategory;
  search: string;
  onBook: (p: ProviderProfile) => void;
}) {
  const { data: providers, isLoading } = useProvidersByCategory(category);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-40 rounded-xl" />
        ))}
      </div>
    );
  }

  const filtered =
    providers?.filter((p) => {
      const q = search.toLowerCase();
      return (
        !q ||
        p.fullName.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.jobRoles.some((r) =>
          (JOB_ROLE_LABELS[r] ?? r).toLowerCase().includes(q),
        )
      );
    }) ?? [];

  if (filtered.length === 0) {
    return (
      <div
        className="text-center py-14 bg-muted/30 rounded-xl"
        data-ocid="customer.browse.empty_state"
      >
        <Search className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
        <p className="font-medium text-foreground mb-1">No providers found</p>
        <p className="text-sm text-muted-foreground">
          {search
            ? "Try a different search term."
            : "No approved providers in this category yet."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {filtered.map((p, i) => (
        <ProviderCard
          key={p.principal.toString()}
          provider={p}
          idx={i + 1}
          onBook={onBook}
        />
      ))}
    </div>
  );
}

export default function CustomerBrowse() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>(
    ServiceCategory.vehicleServices,
  );
  const [search, setSearch] = useState("");
  const [bookingProvider, setBookingProvider] =
    useState<ProviderProfile | null>(null);

  return (
    <CustomerLayout>
      <ProtectedRoute>
        <div className="space-y-6" data-ocid="customer.browse_page">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground mb-1">
              Browse Services
            </h1>
            <p className="text-muted-foreground text-sm">
              Find verified professionals across all categories.
            </p>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, city or skill…"
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-ocid="customer.browse.search_input"
            />
          </div>

          {/* Category tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Service categories"
          >
            {CATEGORIES.map((cat) => {
              const config = SERVICE_CATEGORY_CONFIG[cat];
              const Icon = config.icon;
              const isActive = activeCategory === cat;
              return (
                <button
                  type="button"
                  key={cat}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                  }`}
                  data-ocid={`customer.browse.category_tab.${cat}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {config.label}
                </button>
              );
            })}
          </div>

          {/* Active category header */}
          <div className="flex items-center gap-2">
            <ServiceCategoryBadge category={activeCategory} />
          </div>

          {/* Provider list for selected category */}
          <CategoryProviderList
            category={activeCategory}
            search={search}
            onBook={setBookingProvider}
          />
        </div>

        {/* Booking Modal */}
        {bookingProvider && (
          <BookingModal
            provider={bookingProvider}
            open={!!bookingProvider}
            onClose={() => setBookingProvider(null)}
          />
        )}
      </ProtectedRoute>
    </CustomerLayout>
  );
}
