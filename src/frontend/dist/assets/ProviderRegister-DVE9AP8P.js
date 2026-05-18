import { c as createLucideIcon, u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-DKMRbBe8.js";
import { P as ProviderLayout } from "./ProviderLayout-X9Cjtf8U.js";
import { h as useRegisterProvider } from "./useBackend-Ddhhf-b2.js";
import { J as JobRole, E as ExperienceRange, f as Language } from "./backend-BrLy4alg.js";
import { C as CircleCheck } from "./circle-check-jLqz14oZ.js";
import { C as ChevronDown } from "./chevron-down-CibNZmdk.js";
import "./calendar-check-DJvl6q-2.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode);
const JOB_ROLE_GROUPS = [
  {
    category: "Vehicle Services",
    emoji: "🚗",
    roles: [
      { label: "Bike Mechanic", value: JobRole.bikeMechanic },
      { label: "Car Mechanic", value: JobRole.carMechanic },
      { label: "Battery Repair", value: JobRole.batteryRepair },
      { label: "Puncture Repair", value: JobRole.punctureRepair }
    ]
  },
  {
    category: "Home Services",
    emoji: "🏠",
    roles: [
      { label: "House Cleaning", value: JobRole.houseCleaning },
      { label: "Kitchen Cleaning", value: JobRole.kitchenCleaning },
      { label: "Bathroom Cleaning", value: JobRole.bathroomCleaning }
    ]
  },
  {
    category: "Appliance Services",
    emoji: "🔧",
    roles: [
      { label: "AC Cleaning", value: JobRole.acCleaning },
      { label: "AC Repair", value: JobRole.acRepair },
      { label: "Refrigerator Repair", value: JobRole.refrigeratorRepair },
      { label: "Washing Machine Repair", value: JobRole.washingMachineRepair }
    ]
  },
  {
    category: "Care Services",
    emoji: "❤️",
    roles: [
      { label: "Baby Caretaker", value: JobRole.babyCare },
      { label: "Pet Caretaker", value: JobRole.petCare },
      { label: "Elder Caretaker", value: JobRole.elderCare }
    ]
  },
  {
    category: "Utility Services",
    emoji: "⚡",
    roles: [
      { label: "Electrician", value: JobRole.electrician },
      { label: "Plumber", value: JobRole.plumber },
      { label: "Carpenter", value: JobRole.carpenter }
    ]
  },
  {
    category: "Beauty Services",
    emoji: "💄",
    roles: [
      { label: "Male Grooming", value: JobRole.maleGrooming },
      { label: "Female Beauty Services", value: JobRole.femaleBeauty }
    ]
  }
];
const EXPERIENCE_OPTIONS = [
  { label: "1–2 Years", value: ExperienceRange.oneToTwo },
  { label: "3–5 Years", value: ExperienceRange.threeToFive },
  { label: "6–10 Years", value: ExperienceRange.sixToTen },
  { label: "11–15 Years", value: ExperienceRange.elevenToFifteen },
  { label: "16–20 Years", value: ExperienceRange.sixteenToTwenty },
  { label: "21–30 Years", value: ExperienceRange.twentyOneToThirty },
  { label: "31+ Years", value: ExperienceRange.thirtyOnePlus },
  { label: "45+ Years", value: ExperienceRange.fortyFivePlus }
];
const HOURLY_ROLES = /* @__PURE__ */ new Set([
  JobRole.babyCare,
  JobRole.petCare,
  JobRole.elderCare,
  JobRole.maleGrooming,
  JobRole.femaleBeauty
]);
function ProviderRegister() {
  const navigate = useNavigate();
  const { mutateAsync: registerProvider, isPending } = useRegisterProvider();
  const [form, setForm] = reactExports.useState({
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
    workPhotosDesc: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const [success, setSuccess] = reactExports.useState(false);
  const needsHourly = form.jobRoles.some((r) => HOURLY_ROLES.has(r));
  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: void 0 }));
  }
  function toggleRole(role) {
    setForm((prev) => ({
      ...prev,
      jobRoles: prev.jobRoles.includes(role) ? prev.jobRoles.filter((r) => r !== role) : [...prev.jobRoles, role]
    }));
    setErrors((prev) => ({ ...prev, jobRoles: void 0 }));
  }
  function toggleLanguage(lang) {
    setForm((prev) => ({
      ...prev,
      languages: prev.languages.includes(lang) ? prev.languages.filter((l) => l !== lang) : [...prev.languages, lang]
    }));
    setErrors((prev) => ({ ...prev, languages: void 0 }));
  }
  function validate() {
    const e = {};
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
    if (!form.perDay || Number.isNaN(Number(form.perDay)) || Number(form.perDay) <= 0)
      e.perDay = "Enter a valid per day charge";
    if (needsHourly && (!form.perHour || Number.isNaN(Number(form.perHour)) || Number(form.perHour) <= 0)) {
      e.perHour = "Enter a valid per hour charge";
    }
    if (form.languages.length === 0)
      e.languages = "Select at least one language";
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    try {
      await registerProvider({
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() ? form.email.trim() : void 0,
        age: BigInt(form.age),
        state: form.state.trim(),
        city: form.city.trim(),
        address: form.address.trim(),
        pincode: form.pincode.trim(),
        jobRoles: form.jobRoles,
        workExperience: form.workExperience,
        labourCharges: {
          perDay: BigInt(form.perDay),
          perHour: needsHourly && form.perHour ? BigInt(form.perHour) : void 0
        },
        languages: form.languages,
        workPhotos: []
      });
      setSuccess(true);
      setTimeout(() => navigate({ to: "/provider/dashboard" }), 3e3);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Submission failed. Please try again.";
      setErrors((prev) => ({ ...prev, submit: msg }));
    }
  }
  if (success) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-[50vh] gap-4",
        "data-ocid": "provider.register.success_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-8 h-8 text-green-500" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold", children: "Registration Submitted!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-center max-w-sm", children: "Your application is pending admin approval. Once approved, your profile will be visible to customers." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Redirecting to dashboard…" })
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", "data-ocid": "provider.register.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display", children: "Partner Collaboration Registration" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Fill in your details to collaborate with ServiceHub 360 as a service partner." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", noValidate: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl p-5 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-base border-b border-border pb-2", children: "Basic Details" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Full Name *", error: errors.fullName, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              "data-ocid": "provider.register.fullname_input",
              type: "text",
              value: form.fullName,
              onChange: (e) => setField("fullName", e.target.value),
              placeholder: "Enter your full name",
              className: inputClass(errors.fullName)
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Phone Number *", error: errors.phone, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              "data-ocid": "provider.register.phone_input",
              type: "tel",
              value: form.phone,
              onChange: (e) => setField("phone", e.target.value),
              placeholder: "10-digit mobile number",
              className: inputClass(errors.phone)
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Email Address (Optional)", error: errors.email, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              "data-ocid": "provider.register.email_input",
              type: "email",
              value: form.email,
              onChange: (e) => setField("email", e.target.value),
              placeholder: "your@email.com",
              className: inputClass(errors.email)
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Age * (18–60)", error: errors.age, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              "data-ocid": "provider.register.age_input",
              type: "number",
              value: form.age,
              onChange: (e) => setField("age", e.target.value),
              placeholder: "Your age",
              min: 18,
              max: 60,
              className: inputClass(errors.age)
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "State *", error: errors.state, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              "data-ocid": "provider.register.state_input",
              type: "text",
              value: form.state,
              onChange: (e) => setField("state", e.target.value),
              placeholder: "e.g. Telangana",
              className: inputClass(errors.state)
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "City *", error: errors.city, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              "data-ocid": "provider.register.city_input",
              type: "text",
              value: form.city,
              onChange: (e) => setField("city", e.target.value),
              placeholder: "e.g. Hyderabad",
              className: inputClass(errors.city)
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            FormField,
            {
              label: "Full Address *",
              error: errors.address,
              className: "sm:col-span-2",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  "data-ocid": "provider.register.address_input",
                  value: form.address,
                  onChange: (e) => setField("address", e.target.value),
                  placeholder: "Door no, Street, Area",
                  rows: 2,
                  className: `${inputClass(errors.address)} resize-none`
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Pincode *", error: errors.pincode, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              "data-ocid": "provider.register.pincode_input",
              type: "text",
              value: form.pincode,
              onChange: (e) => setField("pincode", e.target.value),
              placeholder: "6-digit pincode",
              maxLength: 6,
              className: inputClass(errors.pincode)
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl p-5 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-base border-b border-border pb-2", children: "💼 Job Role * (Multiple selection allowed)" }),
        errors.jobRoles && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-destructive text-xs flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
          errors.jobRoles
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: JOB_ROLE_GROUPS.map((group) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-muted-foreground mb-2", children: [
            group.emoji,
            " ",
            group.category
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-2", children: group.roles.map((role) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "label",
            {
              className: "flex items-center gap-2 cursor-pointer select-none",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: form.jobRoles.includes(role.value),
                    onChange: () => toggleRole(role.value),
                    className: "w-4 h-4 accent-primary",
                    "data-ocid": `provider.register.role_${role.value}_checkbox`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: role.label })
              ]
            },
            role.value
          )) })
        ] }, group.category)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl p-5 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-base border-b border-border pb-2", children: "📅 Work Experience *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "", error: errors.workExperience, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              "data-ocid": "provider.register.experience_select",
              value: form.workExperience,
              onChange: (e) => setField(
                "workExperience",
                e.target.value
              ),
              className: `${inputClass(errors.workExperience)} appearance-none pr-8`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select experience range" }),
                EXPERIENCE_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: opt.value, children: opt.label }, opt.value))
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl p-5 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-base border-b border-border pb-2", children: "💰 Labour Charges *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: needsHourly ? "Care/Beauty services require both per hour and per day charges." : "Enter your per day charge (₹)." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Per Day Charge (₹) *", error: errors.perDay, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              "data-ocid": "provider.register.perday_input",
              type: "number",
              value: form.perDay,
              onChange: (e) => setField("perDay", e.target.value),
              placeholder: "e.g. 800",
              min: 1,
              className: inputClass(errors.perDay)
            }
          ) }),
          needsHourly && /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Per Hour Charge (₹) *", error: errors.perHour, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              "data-ocid": "provider.register.perhour_input",
              type: "number",
              value: form.perHour,
              onChange: (e) => setField("perHour", e.target.value),
              placeholder: "e.g. 150",
              min: 1,
              className: inputClass(errors.perHour)
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl p-5 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-base border-b border-border pb-2", children: "🗣️ Known Languages * (Multiple selection allowed)" }),
        errors.languages && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-destructive text-xs flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
          errors.languages
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-6", children: [
          { label: "Telugu", value: Language.telugu },
          { label: "Hindi", value: Language.hindi },
          { label: "English", value: Language.english }
        ].map((lang) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "label",
          {
            className: "flex items-center gap-2 cursor-pointer select-none",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: form.languages.includes(lang.value),
                  onChange: () => toggleLanguage(lang.value),
                  className: "w-4 h-4 accent-primary",
                  "data-ocid": `provider.register.lang_${lang.value}_checkbox`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: lang.label })
            ]
          },
          lang.value
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl p-5 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-base border-b border-border pb-2", children: "📸 Work Photos (Optional)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FormField,
          {
            label: "Describe your previous work (photos can be added later)",
            error: void 0,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                "data-ocid": "provider.register.workphotos_textarea",
                value: form.workPhotosDesc,
                onChange: (e) => setField("workPhotosDesc", e.target.value),
                placeholder: "Brief description of your previous work experience and projects...",
                rows: 3,
                className: `${inputClass()} resize-none`
              }
            )
          }
        )
      ] }),
      errors.submit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20",
          "data-ocid": "provider.register.error_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-destructive mt-0.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive", children: errors.submit })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "submit",
          disabled: isPending,
          className: "w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors",
          "data-ocid": "provider.register.submit_button",
          children: isPending ? "Submitting…" : "Submit Registration"
        }
      )
    ] })
  ] }) });
}
function inputClass(error) {
  return `w-full px-3 py-2 rounded-lg border text-sm bg-background transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 ${error ? "border-destructive focus:ring-destructive/30" : "border-input hover:border-primary/40"}`;
}
function FormField({
  label,
  error,
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex flex-col gap-1 ${className}`, children: [
    label && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "label",
      {
        htmlFor: void 0,
        className: "text-sm font-medium text-foreground",
        children: label
      }
    ),
    children,
    error && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-destructive flex items-center gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
      error
    ] })
  ] });
}
export {
  ProviderRegister as default
};
