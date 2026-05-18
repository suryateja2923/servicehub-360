import { ProviderLayout } from "@/components/ProviderLayout";
import { useAuth } from "@/hooks/useAuth";
import { useMyProviderProfile } from "@/hooks/useBackend";
import { ApprovalStatus } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Clock,
  UserCircle,
  UserPlus,
} from "lucide-react";
import { useEffect } from "react";

export default function ProviderPortal() {
  const { isAuthenticated, isInitializing, handleLogin } = useAuth();
  const navigate = useNavigate();
  const { data: profile, isLoading } = useMyProviderProfile();

  useEffect(() => {
    if (!isInitializing && isAuthenticated && profile) {
      navigate({ to: "/provider/dashboard" });
    }
  }, [isInitializing, isAuthenticated, profile, navigate]);

  if (!isAuthenticated) {
    return (
      <ProviderLayout>
        <div
          className="flex flex-col items-center justify-center min-h-[60vh] gap-6"
          data-ocid="provider.landing.section"
        >
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Briefcase className="w-8 h-8 text-primary" />
          </div>
          <div className="text-center max-w-md">
            <h1 className="text-2xl font-bold font-display mb-2">
              Provider Portal
            </h1>
            <p className="text-muted-foreground">
              Sign in with Internet Identity to manage your service profile,
              view bookings, and grow your business on ServiceHub 360.
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogin}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
            data-ocid="provider.landing.login_button"
          >
            <UserPlus className="w-4 h-4" />
            Sign In / Register
          </button>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2 w-full max-w-2xl">
            {[
              {
                icon: ClipboardList,
                title: "Easy Registration",
                desc: "Fill out the partner form and get verified",
              },
              {
                icon: CalendarCheck,
                title: "Manage Bookings",
                desc: "Accept and complete service bookings",
              },
              {
                icon: CheckCircle2,
                title: "Grow Your Business",
                desc: "Reach thousands of customers in your area",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-card border border-border rounded-xl p-4 text-center"
              >
                <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="font-semibold text-sm">{title}</p>
                <p className="text-xs text-muted-foreground mt-1">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </ProviderLayout>
    );
  }

  if (isLoading) {
    return (
      <ProviderLayout>
        <div
          className="flex items-center justify-center min-h-[40vh]"
          data-ocid="provider.loading_state"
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
          data-ocid="provider.no_profile.section"
        >
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <ClipboardList className="w-7 h-7 text-primary" />
          </div>
          <div className="text-center">
            <h2 className="text-xl font-bold mb-1">
              Complete Your Registration
            </h2>
            <p className="text-muted-foreground text-sm">
              Submit your partner collaboration form to get started.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ to: "/provider/register" })}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
            data-ocid="provider.no_profile.register_button"
          >
            <UserPlus className="w-4 h-4" />
            Start Registration
          </button>
        </div>
      </ProviderLayout>
    );
  }

  return (
    <ProviderLayout>
      <div
        className="flex items-center justify-center min-h-[40vh]"
        data-ocid="provider.redirect.loading_state"
      >
        <Clock className="w-6 h-6 animate-spin text-primary" />
      </div>
    </ProviderLayout>
  );
}
