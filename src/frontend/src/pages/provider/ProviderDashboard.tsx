import { ProviderLayout } from "@/components/ProviderLayout";
import { useAuth } from "@/hooks/useAuth";
import { useMyBookings, useMyProviderProfile } from "@/hooks/useBackend";
import { ApprovalStatus, BookingStatus } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Clock,
  Star,
  UserCircle,
  XCircle,
} from "lucide-react";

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

const JOB_LABELS: Record<string, string> = {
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

export default function ProviderDashboard() {
  const { isAuthenticated, handleLogin } = useAuth();
  const navigate = useNavigate();
  const { data: profile, isLoading } = useMyProviderProfile();
  const { data: bookings = [] } = useMyBookings();

  if (!isAuthenticated) {
    return (
      <ProviderLayout>
        <div
          className="flex flex-col items-center justify-center min-h-[50vh] gap-4"
          data-ocid="provider.dashboard.auth_prompt"
        >
          <UserCircle className="w-12 h-12 text-muted-foreground" />
          <p className="text-muted-foreground">
            Please sign in to view your dashboard.
          </p>
          <button
            type="button"
            onClick={handleLogin}
            className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            data-ocid="provider.dashboard.login_button"
          >
            Sign In
          </button>
        </div>
      </ProviderLayout>
    );
  }

  if (isLoading) {
    return (
      <ProviderLayout>
        <div
          className="flex items-center justify-center min-h-[40vh]"
          data-ocid="provider.dashboard.loading_state"
        >
          <Clock className="w-6 h-6 animate-spin text-primary" />
        </div>
      </ProviderLayout>
    );
  }

  if (!profile) {
    return (
      <ProviderLayout>
        <div
          className="flex flex-col items-center justify-center min-h-[50vh] gap-4"
          data-ocid="provider.dashboard.empty_state"
        >
          <ClipboardList className="w-12 h-12 text-muted-foreground" />
          <h2 className="text-lg font-semibold">No Registration Found</h2>
          <p className="text-muted-foreground text-sm text-center max-w-xs">
            You haven't submitted your partner registration yet.
          </p>
          <button
            type="button"
            onClick={() => navigate({ to: "/provider/register" })}
            className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            data-ocid="provider.dashboard.register_button"
          >
            Register as Partner
          </button>
        </div>
      </ProviderLayout>
    );
  }

  const confirmedCount = bookings.filter(
    (b) => b.status === BookingStatus.confirmed,
  ).length;
  const completedCount = bookings.filter(
    (b) => b.status === BookingStatus.completed,
  ).length;
  const pendingCount = bookings.filter(
    (b) => b.status === BookingStatus.pending,
  ).length;

  return (
    <ProviderLayout>
      <div className="space-y-6" data-ocid="provider.dashboard.page">
        {/* Approval Status Banner */}
        {profile.approvalStatus === ApprovalStatus.pending && (
          <div
            className="flex items-start gap-3 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20"
            data-ocid="provider.dashboard.pending_banner"
          >
            <Clock className="w-5 h-5 text-yellow-500 mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-yellow-700 dark:text-yellow-400">
                Application Under Review
              </p>
              <p className="text-sm text-yellow-600 dark:text-yellow-500 mt-0.5">
                Your application is pending admin approval. You will be notified
                once reviewed.
              </p>
            </div>
          </div>
        )}
        {profile.approvalStatus === ApprovalStatus.approved && (
          <div
            className="flex items-start gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/20"
            data-ocid="provider.dashboard.approved_banner"
          >
            <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-green-700 dark:text-green-400">
                Profile Approved
              </p>
              <p className="text-sm text-green-600 dark:text-green-500 mt-0.5">
                Your profile is visible to customers. Keep delivering great
                service!
              </p>
            </div>
          </div>
        )}
        {profile.approvalStatus === ApprovalStatus.rejected && (
          <div
            className="flex items-start gap-3 p-4 rounded-xl bg-destructive/10 border border-destructive/20"
            data-ocid="provider.dashboard.rejected_banner"
          >
            <XCircle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-destructive">
                Application Rejected
              </p>
              <p className="text-sm text-destructive/80 mt-0.5">
                Your application was not approved. Please contact support or
                re-submit with updated information.
              </p>
            </div>
          </div>
        )}

        {/* Profile Card */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <UserCircle className="w-8 h-8 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-bold truncate">{profile.fullName}</h2>
              <p className="text-sm text-muted-foreground">
                {profile.city}, {profile.state}
              </p>
              <p className="text-sm text-muted-foreground">
                {profile.phone}
                {profile.email ? ` · ${profile.email}` : ""}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {profile.jobRoles.map((role) => (
                  <span
                    key={role}
                    className="px-2 py-0.5 rounded-full text-xs bg-primary/10 text-primary font-medium"
                  >
                    {JOB_LABELS[role] ?? role}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs text-muted-foreground">Experience</p>
              <p className="text-sm font-semibold">
                {EXPERIENCE_LABELS[profile.workExperience] ??
                  profile.workExperience}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Per Day</p>
              <p className="text-sm font-semibold">
                ₹{profile.labourCharges.perDay.toString()}
              </p>
              {profile.labourCharges.perHour !== undefined && (
                <>
                  <p className="text-xs text-muted-foreground mt-1">Per Hour</p>
                  <p className="text-sm font-semibold">
                    ₹{profile.labourCharges.perHour.toString()}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        {profile.approvalStatus === ApprovalStatus.approved && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              {
                icon: CalendarCheck,
                label: "Confirmed",
                value: confirmedCount,
                color: "text-blue-500",
              },
              {
                icon: CheckCircle2,
                label: "Completed",
                value: completedCount,
                color: "text-green-500",
              },
              {
                icon: Clock,
                label: "Pending",
                value: pendingCount,
                color: "text-yellow-500",
              },
              {
                icon: Star,
                label: "Total Bookings",
                value: bookings.length,
                color: "text-primary",
              },
            ].map(({ icon: Icon, label, value, color }) => (
              <div
                key={label}
                className="bg-card border border-border rounded-xl p-4 text-center"
              >
                <Icon className={`w-5 h-5 ${color} mx-auto mb-1`} />
                <p className="text-xl font-bold">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => navigate({ to: "/provider/bookings" })}
            className="flex items-center gap-3 p-4 bg-card border border-border rounded-xl hover:bg-muted/50 transition-colors text-left"
            data-ocid="provider.dashboard.bookings_link"
          >
            <CalendarCheck className="w-5 h-5 text-primary shrink-0" />
            <div>
              <p className="font-semibold text-sm">My Bookings</p>
              <p className="text-xs text-muted-foreground">
                View and manage service requests
              </p>
            </div>
          </button>
          <button
            type="button"
            onClick={() => navigate({ to: "/provider/register" })}
            className="flex items-center gap-3 p-4 bg-card border border-border rounded-xl hover:bg-muted/50 transition-colors text-left"
            data-ocid="provider.dashboard.edit_profile_button"
          >
            <ClipboardList className="w-5 h-5 text-primary shrink-0" />
            <div>
              <p className="font-semibold text-sm">Update Profile</p>
              <p className="text-xs text-muted-foreground">
                Edit your service information
              </p>
            </div>
          </button>
        </div>
      </div>
    </ProviderLayout>
  );
}
