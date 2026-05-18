import { u as useNavigate, r as reactExports, j as jsxRuntimeExports, a as LoaderCircle, b as ue } from "./index-DKMRbBe8.js";
import { C as CustomerLayout } from "./CustomerLayout-CvcDTNUo.js";
import { B as Button } from "./backend-BrLy4alg.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Dw5Ms32K.js";
import { I as Input } from "./input-D_F8wHgH.js";
import { L as Label } from "./label-CXa6s6hQ.js";
import { b as useRegisterCustomer, u as useMyCustomerProfile } from "./useBackend-Ddhhf-b2.js";
import { U as UserPlus } from "./user-plus-BF_MNhD9.js";
import { C as CircleCheck } from "./circle-check-jLqz14oZ.js";
import "./house-MnBHrwpF.js";
import "./calendar-check-DJvl6q-2.js";
import "./index-Dfmu8Cm2.js";
const EMPTY_FORM = {
  name: "",
  age: "",
  address: "",
  city: "",
  pinCode: "",
  aadhaarNumber: "",
  phone: "",
  email: ""
};
function CustomerRegister() {
  const navigate = useNavigate();
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [errors, setErrors] = reactExports.useState({});
  const registerCustomer = useRegisterCustomer();
  const { data: profile, isLoading: profileLoading } = useMyCustomerProfile();
  reactExports.useEffect(() => {
    if (profile) navigate({ to: "/customer/browse" });
  }, [profile, navigate]);
  function update(field) {
    return (e) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: void 0 }));
    };
  }
  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = "Full name is required.";
    const ageNum = Number(form.age);
    if (!form.age || Number.isNaN(ageNum) || ageNum < 18 || ageNum > 100)
      errs.age = "Enter a valid age (18–100).";
    if (!form.address.trim()) errs.address = "Address is required.";
    if (!form.city.trim()) errs.city = "City is required.";
    if (!/^\d{6}$/.test(form.pinCode))
      errs.pinCode = "Enter a valid 6-digit pin code.";
    if (!/^\d{12}$/.test(form.aadhaarNumber))
      errs.aadhaarNumber = "Aadhaar number must be exactly 12 digits.";
    if (!/^\d{10}$/.test(form.phone))
      errs.phone = "Enter a valid 10-digit phone number.";
    if (!form.email.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(form.email))
      errs.email = "Enter a valid email address.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    try {
      await registerCustomer.mutateAsync({
        name: form.name.trim(),
        age: BigInt(form.age),
        address: form.address.trim(),
        city: form.city.trim(),
        pinCode: form.pinCode.trim(),
        aadhaarNumber: form.aadhaarNumber.trim(),
        phone: form.phone.trim(),
        email: form.email.trim()
      });
      ue.success("Registration successful! Welcome to ServiceHub 360.");
      navigate({ to: "/customer/browse" });
    } catch {
      ue.error("Registration failed. Please try again.");
    }
  }
  if (profileLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(CustomerLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-8 h-8 animate-spin text-primary" }) }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CustomerLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", "data-ocid": "customer.register_page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Customer Registration" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm ml-12", children: "Complete your profile to start booking services from verified professionals." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "Personal Details" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", noValidate: true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "name", children: [
              "Full Name ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "name",
                placeholder: "Priya Sharma",
                value: form.name,
                onChange: update("name"),
                autoComplete: "name",
                "data-ocid": "customer.register.name_input"
              }
            ),
            errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "customer.register.name_field_error",
                children: errors.name
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "age", children: [
              "Age ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "age",
                type: "number",
                placeholder: "28",
                min: 18,
                max: 100,
                value: form.age,
                onChange: update("age"),
                "data-ocid": "customer.register.age_input"
              }
            ),
            errors.age && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "customer.register.age_field_error",
                children: errors.age
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "phone", children: [
              "Phone Number ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "phone",
                type: "tel",
                placeholder: "9876543210",
                maxLength: 10,
                value: form.phone,
                onChange: update("phone"),
                autoComplete: "tel",
                "data-ocid": "customer.register.phone_input"
              }
            ),
            errors.phone && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "customer.register.phone_field_error",
                children: errors.phone
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "email", children: [
              "Email Address ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "email",
                type: "email",
                placeholder: "priya@example.com",
                value: form.email,
                onChange: update("email"),
                autoComplete: "email",
                "data-ocid": "customer.register.email_input"
              }
            ),
            errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "customer.register.email_field_error",
                children: errors.email
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "aadhaar", children: [
            "Aadhaar Card Number",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "aadhaar",
              type: "text",
              placeholder: "123456789012",
              maxLength: 12,
              inputMode: "numeric",
              value: form.aadhaarNumber,
              onChange: update("aadhaarNumber"),
              "data-ocid": "customer.register.aadhaar_input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Enter your 12-digit Aadhaar number. This is kept private and secure." }),
          errors.aadhaarNumber && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "customer.register.aadhaar_field_error",
              children: errors.aadhaarNumber
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "address", children: [
            "Full Address ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "address",
              placeholder: "12, Rose Garden Colony, Jubilee Hills",
              value: form.address,
              onChange: update("address"),
              autoComplete: "street-address",
              "data-ocid": "customer.register.address_input"
            }
          ),
          errors.address && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "customer.register.address_field_error",
              children: errors.address
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "city", children: [
              "City ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "city",
                placeholder: "Hyderabad",
                value: form.city,
                onChange: update("city"),
                autoComplete: "address-level2",
                "data-ocid": "customer.register.city_input"
              }
            ),
            errors.city && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "customer.register.city_field_error",
                children: errors.city
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "pinCode", children: [
              "Pin Code ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "pinCode",
                type: "text",
                placeholder: "500033",
                maxLength: 6,
                inputMode: "numeric",
                value: form.pinCode,
                onChange: update("pinCode"),
                autoComplete: "postal-code",
                "data-ocid": "customer.register.pincode_input"
              }
            ),
            errors.pinCode && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "customer.register.pincode_field_error",
                children: errors.pinCode
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            className: "w-full gap-2",
            disabled: registerCustomer.isPending,
            "data-ocid": "customer.register.submit_button",
            children: registerCustomer.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
              " Registering…"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }),
              " Complete Registration"
            ] })
          }
        ) })
      ] }) })
    ] })
  ] }) });
}
export {
  CustomerRegister as default
};
