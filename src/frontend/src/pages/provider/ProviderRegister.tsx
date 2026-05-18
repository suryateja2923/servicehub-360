import { ExternalBlob } from "@/backend";
import { ProviderLayout } from "@/components/ProviderLayout";
import { useRegisterProvider } from "@/hooks/useBackend";
import { ExperienceRange, JobRole, Language } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { AlertCircle, CheckCircle2, ChevronDown } from "lucide-react";
import { useState } from "react";

const JOB_ROLE_GROUPS = [
  {
    category: "Vehicle Services",
    emoji: "🚗",
    roles: [
      { label: "Bike Mechanic", value: JobRole.bikeMechanic },
      { label: "Car Mechanic", value: JobRole.carMechanic },
      { label: "Battery Repair", value: JobRole.batteryRepair },
      { label: "Puncture Repair", value: JobRole.punctureRepair },
    ],
  },
  {
    category: "Home Services",
    emoji: "🏠",
    roles: [
      { label: "House Cleaning", value: JobRole.houseCleaning },
      { label: "Kitchen Cleaning", value: JobRole.kitchenCleaning },
      { label: "Bathroom Cleaning", value: JobRole.bathroomCleaning },
    ],
  },
  {
    category: "Appliance Services",
    emoji: "🔧",
    roles: [
      { label: "AC Cleaning", value: JobRole.acCleaning },
      { label: "AC Repair", value: JobRole.acRepair },
      { label: "Refrigerator Repair", value: JobRole.refrigeratorRepair },
      { label: "Washing Machine Repair", value: JobRole.washingMachineRepair },
    ],
  },
  {
    category: "Care Services",
    emoji: "❤️",
    roles: [
      { label: "Baby Caretaker", value: JobRole.babyCare },
      { label: "Pet Caretaker", value: JobRole.petCare },
      { label: "Elder Caretaker", value: JobRole.elderCare },
    ],
  },
  {
    category: "Utility Services",
    emoji: "⚡",
    roles: [
      { label: "Electrician", value: JobRole.electrician },
      { label: "Plumber", value: JobRole.plumber },
      { label: "Carpenter", value: JobRole.carpenter },
    ],
  },
  {
    category: "Beauty Services",
    emoji: "💄",
    roles: [
      { label: "Male Grooming", value: JobRole.maleGrooming },
      { label: "Female Beauty Services", value: JobRole.femaleBeauty },
    ],
  },
];

const EXPERIENCE_OPTIONS: { label: string; value: ExperienceRange }[] = [
  { label: "1–2 Years", value: ExperienceRange.oneToTwo },
  { label: "3–5 Years", value: ExperienceRange.threeToFive },
  { label: "6–10 Years", value: ExperienceRange.sixToTen },
  { label: "11–15 Years", value: ExperienceRange.elevenToFifteen },
  { label: "16–20 Years", value: ExperienceRange.sixteenToTwenty },
  { label: "21–30 Years", value: ExperienceRange.twentyOneToThirty },
  { label: "31+ Years", value: ExperienceRange.thirtyOnePlus },
  { label: "45+ Years", value: ExperienceRange.fortyFivePlus },
];

const HOURLY_ROLES = new Set([
  JobRole.babyCare,
  JobRole.petCare,
  JobRole.elderCare,
  JobRole.maleGrooming,
  JobRole.femaleBeauty,
]);

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  age: string;
  state: string;
  city: string;
  address: string;
  pincode: string;
  jobRoles: JobRole[];
  workExperience: ExperienceRange | "";
  perDay: string;
  perHour: string;
  languages: Language[];
  workPhotosDesc: string;
};

export default function ProviderRegister() {
  const navigate = useNavigate();
  const { mutateAsync: registerProvider, isPending } = useRegisterProvider();
  const [form, setForm] = useState<FormState>({
    fullName: "",
    phone: "",
    email: "",
    age: "",
    state: "",
    city: "",
    address: "",
    pincode: "",
    jobRoles: [],
    workExperience: "",
    perDay: "",
    perHour: "",
    languages: [],
    workPhotosDesc: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState | "submit", string>>
  >({});
  const [success, setSuccess] = useState(false);

  const needsHourly = form.jobRoles.some((r) => HOURLY_ROLES.has(r));

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function toggleRole(role: JobRole) {
    setForm((prev) => ({
      ...prev,
      jobRoles: prev.jobRoles.includes(role)
        ? prev.jobRoles.filter((r) => r !== role)
        : [...prev.jobRoles, role],
    }));
    setErrors((prev) => ({ ...prev, jobRoles: undefined }));
  }

  function toggleLanguage(lang: Language) {
    setForm((prev) => ({
      ...prev,
      languages: prev.languages.includes(lang)
        ? prev.languages.filter((l) => l !== lang)
        : [...prev.languages, lang],
    }));
    setErrors((prev) => ({ ...prev, languages: undefined }));
  }

  function validate(): boolean {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone))
      e.phone = "Enter a valid 10-digit phone number";
    const age = Number(form.age);
    if (!form.age || Number.isNaN(age)) e.age = "Age is required";
    else if (age < 18) e.age = "Must be at least 18 years old";
    else if (age > 60) e.age = "Must be 60 years or younger";
    if (!form.state.trim()) e.state = "State is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode))
      e.pincode = "Enter a valid 6-digit pincode";
    if (form.jobRoles.length === 0) e.jobRoles = "Select at least one job role";
    if (!form.workExperience) e.workExperience = "Work experience is required";
    if (
      !form.perDay ||
      Number.isNaN(Number(form.perDay)) ||
      Number(form.perDay) <= 0
    )
      e.perDay = "Enter a valid per day charge";
    if (
      needsHourly &&
      (!form.perHour ||
        Number.isNaN(Number(form.perHour)) ||
        Number(form.perHour) <= 0)
    ) {
      e.perHour = "Enter a valid per hour charge";
    }
    if (form.languages.length === 0)
      e.languages = "Select at least one language";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    try {
      await registerProvider({
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() ? form.email.trim() : undefined,
        age: BigInt(form.age),
        state: form.state.trim(),
        city: form.city.trim(),
        address: form.address.trim(),
        pincode: form.pincode.trim(),
        jobRoles: form.jobRoles,
        workExperience: form.workExperience as ExperienceRange,
        labourCharges: {
          perDay: BigInt(form.perDay),
          perHour:
            needsHourly && form.perHour ? BigInt(form.perHour) : undefined,
        },
        languages: form.languages,
        workPhotos: [],
      });
      setSuccess(true);
      setTimeout(() => navigate({ to: "/provider/dashboard" }), 3000);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Submission failed. Please try again.";
      setErrors((prev) => ({ ...prev, submit: msg }));
    }
  }

  if (success) {
    return (
      <ProviderLayout>
        <div
          className="flex flex-col items-center justify-center min-h-[50vh] gap-4"
          data-ocid="provider.register.success_state"
        >
          <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-green-500" />
          </div>
          <h2 className="text-xl font-bold">Registration Submitted!</h2>
          <p className="text-muted-foreground text-center max-w-sm">
            Your application is pending admin approval. Once approved, your
            profile will be visible to customers.
          </p>
          <p className="text-sm text-muted-foreground">
            Redirecting to dashboard…
          </p>
        </div>
      </ProviderLayout>
    );
  }

  return (
    <ProviderLayout>
      <div className="max-w-2xl" data-ocid="provider.register.page">
        <div className="mb-6">
          <h1 className="text-2xl font-bold font-display">
            Partner Collaboration Registration
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Fill in your details to collaborate with ServiceHub 360 as a service
            partner.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {/* Basic Details */}
          <section className="bg-card border border-border rounded-xl p-5 space-y-4">
            <h2 className="font-semibold text-base border-b border-border pb-2">
              Basic Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Full Name *" error={errors.fullName}>
                <input
                  data-ocid="provider.register.fullname_input"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setField("fullName", e.target.value)}
                  placeholder="Enter your full name"
                  className={inputClass(errors.fullName)}
                />
              </FormField>
              <FormField label="Phone Number *" error={errors.phone}>
                <input
                  data-ocid="provider.register.phone_input"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                  placeholder="10-digit mobile number"
                  className={inputClass(errors.phone)}
                />
              </FormField>
              <FormField label="Email Address (Optional)" error={errors.email}>
                <input
                  data-ocid="provider.register.email_input"
                  type="email"
                  value={form.email}
                  onChange={(e) => setField("email", e.target.value)}
                  placeholder="your@email.com"
                  className={inputClass(errors.email)}
                />
              </FormField>
              <FormField label="Age * (18–60)" error={errors.age}>
                <input
                  data-ocid="provider.register.age_input"
                  type="number"
                  value={form.age}
                  onChange={(e) => setField("age", e.target.value)}
                  placeholder="Your age"
                  min={18}
                  max={60}
                  className={inputClass(errors.age)}
                />
              </FormField>
              <FormField label="State *" error={errors.state}>
                <input
                  data-ocid="provider.register.state_input"
                  type="text"
                  value={form.state}
                  onChange={(e) => setField("state", e.target.value)}
                  placeholder="e.g. Telangana"
                  className={inputClass(errors.state)}
                />
              </FormField>
              <FormField label="City *" error={errors.city}>
                <input
                  data-ocid="provider.register.city_input"
                  type="text"
                  value={form.city}
                  onChange={(e) => setField("city", e.target.value)}
                  placeholder="e.g. Hyderabad"
                  className={inputClass(errors.city)}
                />
              </FormField>
              <FormField
                label="Full Address *"
                error={errors.address}
                className="sm:col-span-2"
              >
                <textarea
                  data-ocid="provider.register.address_input"
                  value={form.address}
                  onChange={(e) => setField("address", e.target.value)}
                  placeholder="Door no, Street, Area"
                  rows={2}
                  className={`${inputClass(errors.address)} resize-none`}
                />
              </FormField>
              <FormField label="Pincode *" error={errors.pincode}>
                <input
                  data-ocid="provider.register.pincode_input"
                  type="text"
                  value={form.pincode}
                  onChange={(e) => setField("pincode", e.target.value)}
                  placeholder="6-digit pincode"
                  maxLength={6}
                  className={inputClass(errors.pincode)}
                />
              </FormField>
            </div>
          </section>

          {/* Job Roles */}
          <section className="bg-card border border-border rounded-xl p-5 space-y-3">
            <h2 className="font-semibold text-base border-b border-border pb-2">
              💼 Job Role * (Multiple selection allowed)
            </h2>
            {errors.jobRoles && (
              <p className="text-destructive text-xs flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.jobRoles}
              </p>
            )}
            <div className="space-y-4">
              {JOB_ROLE_GROUPS.map((group) => (
                <div key={group.category}>
                  <p className="text-sm font-medium text-muted-foreground mb-2">
                    {group.emoji} {group.category}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {group.roles.map((role) => (
                      <label
                        key={role.value}
                        className="flex items-center gap-2 cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={form.jobRoles.includes(role.value)}
                          onChange={() => toggleRole(role.value)}
                          className="w-4 h-4 accent-primary"
                          data-ocid={`provider.register.role_${role.value}_checkbox`}
                        />
                        <span className="text-sm">{role.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Work Experience */}
          <section className="bg-card border border-border rounded-xl p-5 space-y-3">
            <h2 className="font-semibold text-base border-b border-border pb-2">
              📅 Work Experience *
            </h2>
            <FormField label="" error={errors.workExperience}>
              <div className="relative">
                <select
                  data-ocid="provider.register.experience_select"
                  value={form.workExperience}
                  onChange={(e) =>
                    setField(
                      "workExperience",
                      e.target.value as ExperienceRange,
                    )
                  }
                  className={`${inputClass(errors.workExperience)} appearance-none pr-8`}
                >
                  <option value="">Select experience range</option>
                  {EXPERIENCE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              </div>
            </FormField>
          </section>

          {/* Labour Charges */}
          <section className="bg-card border border-border rounded-xl p-5 space-y-4">
            <h2 className="font-semibold text-base border-b border-border pb-2">
              💰 Labour Charges *
            </h2>
            <p className="text-xs text-muted-foreground">
              {needsHourly
                ? "Care/Beauty services require both per hour and per day charges."
                : "Enter your per day charge (₹)."}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Per Day Charge (₹) *" error={errors.perDay}>
                <input
                  data-ocid="provider.register.perday_input"
                  type="number"
                  value={form.perDay}
                  onChange={(e) => setField("perDay", e.target.value)}
                  placeholder="e.g. 800"
                  min={1}
                  className={inputClass(errors.perDay)}
                />
              </FormField>
              {needsHourly && (
                <FormField label="Per Hour Charge (₹) *" error={errors.perHour}>
                  <input
                    data-ocid="provider.register.perhour_input"
                    type="number"
                    value={form.perHour}
                    onChange={(e) => setField("perHour", e.target.value)}
                    placeholder="e.g. 150"
                    min={1}
                    className={inputClass(errors.perHour)}
                  />
                </FormField>
              )}
            </div>
          </section>

          {/* Languages */}
          <section className="bg-card border border-border rounded-xl p-5 space-y-3">
            <h2 className="font-semibold text-base border-b border-border pb-2">
              🗣️ Known Languages * (Multiple selection allowed)
            </h2>
            {errors.languages && (
              <p className="text-destructive text-xs flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.languages}
              </p>
            )}
            <div className="flex gap-6">
              {(
                [
                  { label: "Telugu", value: Language.telugu },
                  { label: "Hindi", value: Language.hindi },
                  { label: "English", value: Language.english },
                ] as { label: string; value: Language }[]
              ).map((lang) => (
                <label
                  key={lang.value}
                  className="flex items-center gap-2 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={form.languages.includes(lang.value)}
                    onChange={() => toggleLanguage(lang.value)}
                    className="w-4 h-4 accent-primary"
                    data-ocid={`provider.register.lang_${lang.value}_checkbox`}
                  />
                  <span className="text-sm">{lang.label}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Work Photos */}
          <section className="bg-card border border-border rounded-xl p-5 space-y-3">
            <h2 className="font-semibold text-base border-b border-border pb-2">
              📸 Work Photos (Optional)
            </h2>
            <FormField
              label="Describe your previous work (photos can be added later)"
              error={undefined}
            >
              <textarea
                data-ocid="provider.register.workphotos_textarea"
                value={form.workPhotosDesc}
                onChange={(e) => setField("workPhotosDesc", e.target.value)}
                placeholder="Brief description of your previous work experience and projects..."
                rows={3}
                className={`${inputClass()} resize-none`}
              />
            </FormField>
          </section>

          {errors.submit && (
            <div
              className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20"
              data-ocid="provider.register.error_state"
            >
              <AlertCircle className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
              <p className="text-sm text-destructive">{errors.submit}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            data-ocid="provider.register.submit_button"
          >
            {isPending ? "Submitting…" : "Submit Registration"}
          </button>
        </form>
      </div>
    </ProviderLayout>
  );
}

function inputClass(error?: string) {
  return `w-full px-3 py-2 rounded-lg border text-sm bg-background transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 ${
    error
      ? "border-destructive focus:ring-destructive/30"
      : "border-input hover:border-primary/40"
  }`;
}

function FormField({
  label,
  error,
  children,
  className = "",
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label
          htmlFor={undefined}
          className="text-sm font-medium text-foreground"
        >
          {label}
        </label>
      )}
      {children}
      {error && (
        <p className="text-xs text-destructive flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
    </div>
  );
}
