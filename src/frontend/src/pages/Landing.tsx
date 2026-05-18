import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ServiceCategory } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bath,
  Car,
  CheckCircle,
  Clock,
  Heart,
  Home,
  LayoutDashboard,
  Lock,
  MapPin,
  Scissors,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  User,
  Wrench,
  Zap,
} from "lucide-react";

const SERVICE_CATEGORIES = [
  {
    key: ServiceCategory.vehicleServices,
    label: "Vehicle Services",
    icon: Car,
    colorClass: "bg-primary/10 text-primary",
    borderClass: "hover:border-primary/40",
    roles: [
      "Bike Mechanic",
      "Car Mechanic",
      "Battery Repair",
      "Puncture Repair",
    ],
  },
  {
    key: ServiceCategory.homeServices,
    label: "Home Services",
    icon: Home,
    colorClass: "bg-accent/15 text-accent",
    borderClass: "hover:border-accent/40",
    roles: ["House Cleaning", "Kitchen Cleaning", "Bathroom Cleaning"],
  },
  {
    key: ServiceCategory.applianceServices,
    label: "Appliance Services",
    icon: Wrench,
    colorClass: "bg-primary/10 text-primary",
    borderClass: "hover:border-primary/40",
    roles: [
      "AC Repair",
      "AC Cleaning",
      "Refrigerator Repair",
      "Washing Machine Repair",
    ],
  },
  {
    key: ServiceCategory.careServices,
    label: "Care Services",
    icon: Heart,
    colorClass: "bg-accent/15 text-accent",
    borderClass: "hover:border-accent/40",
    roles: ["Baby Caretaker", "Pet Caretaker", "Elder Caretaker"],
  },
  {
    key: ServiceCategory.utilityServices,
    label: "Utility Services",
    icon: Zap,
    colorClass: "bg-primary/10 text-primary",
    borderClass: "hover:border-primary/40",
    roles: ["Electrician", "Plumber", "Carpenter"],
  },
  {
    key: ServiceCategory.beautyServices,
    label: "Beauty Services",
    icon: Scissors,
    colorClass: "bg-accent/15 text-accent",
    borderClass: "hover:border-accent/40",
    roles: ["Male Grooming", "Female Beauty Services"],
  },
];

const HOW_IT_WORKS = [
  {
    step: 1,
    icon: Search,
    title: "Search Services",
    desc: "Browse verified professionals by service category and location. Compare profiles, ratings, and transparent pricing.",
  },
  {
    step: 2,
    icon: Clock,
    title: "Book Instantly",
    desc: "Select your preferred provider, choose a date, and confirm your booking — all in minutes. No back-and-forth needed.",
  },
  {
    step: 3,
    icon: CheckCircle,
    title: "Service Done",
    desc: "Your verified professional arrives, completes the job, and you rate the experience. Simple, transparent, hassle-free.",
  },
];

const WHY_US = [
  {
    icon: ShieldCheck,
    title: "Verified Professionals",
    desc: "Every service provider undergoes thorough background checks and admin approval before appearing on the platform.",
  },
  {
    icon: Star,
    title: "Transparent Pricing",
    desc: "Labour charges are set by providers and shown upfront. Fixed material pricing means zero surprise bills.",
  },
  {
    icon: Lock,
    title: "Secure Platform",
    desc: "All communication happens inside ServiceHub 360. Your phone number and address are never shared with providers.",
  },
  {
    icon: MapPin,
    title: "Local Experts",
    desc: "Find skilled professionals near you. Our network covers all major cities across India with growing reach.",
  },
];

const PORTALS = [
  {
    to: "/customer" as const,
    label: "Customer Portal",
    icon: User,
    desc: "Register, browse approved providers, book services, and manage your appointments.",
    cta: "Book a Service",
    ocid: "landing.customer_portal_button",
    variant: "default" as const,
  },
  {
    to: "/provider" as const,
    label: "Provider Portal",
    icon: Wrench,
    desc: "Register as a service partner, set your rates, upload proof of work, and manage bookings.",
    cta: "Join as Provider",
    ocid: "landing.provider_portal_button",
    variant: "outline" as const,
  },
  {
    to: "/admin" as const,
    label: "Admin Portal",
    icon: LayoutDashboard,
    desc: "Approve providers, manage users, handle disputes, and oversee all platform operations.",
    cta: "Admin Login",
    ocid: "landing.admin_portal_button",
    variant: "outline" as const,
  },
];

export default function Landing() {
  return (
    <Layout>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/8 via-background to-accent/8 py-20 px-4">
        {/* Decorative background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl translate-x-1/3 -translate-y-1/4" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl -translate-x-1/4 translate-y-1/4" />
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: copy */}
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                India's Trusted On-Demand Service Platform
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-5xl font-bold text-foreground mb-5 leading-[1.1]">
                Find Reliable
                <span className="text-primary"> Service Providers</span>
                <br />
                for Any Task
              </h1>
              <p className="text-muted-foreground text-lg max-w-xl mb-8 leading-relaxed">
                ServiceHub 360 connects you with admin-verified professionals
                for home services, vehicle repairs, appliance fixes, care
                services, and more — at transparent, upfront prices.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  asChild
                  className="gap-2 font-semibold"
                  data-ocid="hero.book_service_button"
                >
                  <Link to="/customer">
                    Book a Service
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="gap-2"
                  data-ocid="hero.join_provider_button"
                >
                  <Link to="/provider">
                    <Wrench className="w-4 h-4" />
                    Join as Provider
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  asChild
                  className="gap-2 text-muted-foreground"
                  data-ocid="hero.admin_login_button"
                >
                  <Link to="/admin">
                    <LayoutDashboard className="w-4 h-4" />
                    Admin Login
                  </Link>
                </Button>
              </div>
              {/* Social proof */}
              <div className="flex items-center gap-6 mt-8 pt-6 border-t border-border">
                <div className="text-center">
                  <p className="font-display text-2xl font-bold text-foreground">
                    500+
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Verified Providers
                  </p>
                </div>
                <Separator orientation="vertical" className="h-10" />
                <div className="text-center">
                  <p className="font-display text-2xl font-bold text-foreground">
                    12K+
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Services Completed
                  </p>
                </div>
                <Separator orientation="vertical" className="h-10" />
                <div className="text-center">
                  <p className="font-display text-2xl font-bold text-foreground">
                    4.8★
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Average Rating
                  </p>
                </div>
              </div>
            </div>

            {/* Right: hero image */}
            <div className="hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border">
                <img
                  src="/assets/generated/hero-servicehub.dim_1200x600.jpg"
                  alt="ServiceHub 360 — professional home services marketplace"
                  className="w-full h-[380px] object-cover"
                />
                {/* Floating badge */}
                <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg border border-border flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">
                      Admin-Verified
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Every provider is approved
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Service Categories ── */}
      <section
        id="services"
        className="py-20 px-4 bg-background"
        data-ocid="categories.section"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm mb-4">
              All Service Categories
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
              What Do You Need Help With?
            </h2>
            <p className="text-muted-foreground text-base max-w-xl mx-auto">
              Browse our 6 service categories with 20+ specializations — all
              staffed by admin-verified professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICE_CATEGORIES.map(
              (
                { key, label, icon: Icon, colorClass, borderClass, roles },
                idx,
              ) => (
                <Link
                  key={key}
                  to="/customer"
                  className="group block"
                  data-ocid={`categories.item.${idx + 1}`}
                >
                  <Card
                    className={`h-full border-2 border-border ${borderClass} transition-all duration-200 hover:shadow-md hover:-translate-y-0.5`}
                  >
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4 mb-4">
                        <div
                          className={`w-11 h-11 rounded-xl ${colorClass} flex items-center justify-center shrink-0`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-foreground text-base leading-snug">
                            {label}
                          </h3>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {roles.length} specializations
                          </p>
                        </div>
                      </div>
                      <ul className="space-y-1.5">
                        {roles.map((role) => (
                          <li
                            key={role}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                            {role}
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center gap-1.5 text-primary text-sm font-medium mt-4 group-hover:gap-2.5 transition-all">
                        Book now <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section
        className="py-20 px-4 bg-muted/30"
        data-ocid="how-it-works.section"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm mb-4">
              Simple Process
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
              How It Works
            </h2>
            <p className="text-muted-foreground text-base max-w-xl mx-auto">
              Getting professional help has never been this easy. Three simple
              steps to a completed job.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* connector lines (desktop) */}
            <div className="hidden md:block absolute top-12 left-[calc(50%/3+1.5rem)] right-[calc(50%/3+1.5rem)] h-0.5 bg-gradient-to-r from-primary/30 to-primary/30" />

            {HOW_IT_WORKS.map(({ step, icon: Icon, title, desc }) => (
              <div
                key={step}
                className="flex flex-col items-center text-center"
              >
                <div className="relative mb-5">
                  <div className="w-20 h-20 rounded-2xl bg-card border-2 border-primary/20 flex items-center justify-center shadow-md">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shadow">
                    {step}
                  </div>
                </div>
                <h3 className="font-semibold text-foreground text-lg mb-2">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button
              size="lg"
              asChild
              className="gap-2"
              data-ocid="how-it-works.get_started_button"
            >
              <Link to="/customer">
                Get Started Now <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-20 px-4 bg-background" data-ocid="why-us.section">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm mb-4">
              Our Promise
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Why Choose ServiceHub 360
            </h2>
            <p className="text-muted-foreground text-base max-w-xl mx-auto">
              Built on trust, transparency, and professional excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_US.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group text-center p-6 rounded-2xl border border-border hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 hover:shadow-sm"
                data-ocid={`why-us.${title.toLowerCase().replace(/\s+/g, "-")}_card`}
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/15 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-base">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portal Entry CTA ── */}
      <section className="py-20 px-4 bg-muted/40" data-ocid="portals.section">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Choose Your Portal
            </h2>
            <p className="text-muted-foreground text-base max-w-xl mx-auto">
              Customer, service provider, or platform admin — we have the right
              experience for you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {PORTALS.map(
              ({ to, label, icon: Icon, desc, cta, ocid, variant }) => (
                <Card
                  key={to}
                  className="border-2 border-border hover:border-primary/30 hover:shadow-md transition-all duration-200 group"
                >
                  <CardContent className="p-6 text-center flex flex-col items-center">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground text-base mb-2">
                      {label}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-5 leading-relaxed flex-1">
                      {desc}
                    </p>
                    <Button
                      variant={variant}
                      size="sm"
                      asChild
                      className="w-full gap-1.5"
                      data-ocid={ocid}
                    >
                      <Link to={to}>
                        {cta} <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ── Inline Footer Nav ── */}
      <section className="py-12 px-4 bg-card border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Brand */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Wrench className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg text-foreground">
                ServiceHub<span className="text-primary"> 360</span>
              </span>
            </div>

            {/* Portal links */}
            <nav
              className="flex flex-wrap items-center gap-1"
              aria-label="Footer portal navigation"
            >
              {[
                {
                  to: "/customer" as const,
                  label: "Customer Portal",
                  ocid: "footer.customer_link",
                },
                {
                  to: "/provider" as const,
                  label: "Provider Portal",
                  ocid: "footer.provider_link",
                },
                {
                  to: "/admin" as const,
                  label: "Admin Portal",
                  ocid: "footer.admin_link",
                },
              ].map(({ to, label, ocid }) => (
                <Button
                  key={to}
                  variant="ghost"
                  size="sm"
                  asChild
                  data-ocid={ocid}
                >
                  <Link to={to}>{label}</Link>
                </Button>
              ))}
            </nav>

            {/* Copyright */}
            <p className="text-sm text-muted-foreground text-center">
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
        </div>
      </section>
    </Layout>
  );
}
