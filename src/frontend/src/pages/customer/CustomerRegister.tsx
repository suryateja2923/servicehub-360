import { CustomerLayout } from "@/components/CustomerLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMyCustomerProfile, useRegisterCustomer } from "@/hooks/useBackend";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle2, Loader2, UserPlus } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface FormState {
  name: string;
  age: string;
  address: string;
  city: string;
  pinCode: string;
  aadhaarNumber: string;
  phone: string;
  email: string;
}

const EMPTY_FORM: FormState = {
  name: "",
  age: "",
  address: "",
  city: "",
  pinCode: "",
  aadhaarNumber: "",
  phone: "",
  email: "",
};

export default function CustomerRegister() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const registerCustomer = useRegisterCustomer();
  const { data: profile, isLoading: profileLoading } = useMyCustomerProfile();

  // Redirect if already registered
  useEffect(() => {
    if (profile) navigate({ to: "/customer/browse" as never });
  }, [profile, navigate]);

  function update(field: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };
  }

  function validate(): boolean {
    const errs: Partial<FormState> = {};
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

  async function handleSubmit(e: React.FormEvent) {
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
        email: form.email.trim(),
      });
      toast.success("Registration successful! Welcome to ServiceHub 360.");
      navigate({ to: "/customer/browse" as never });
    } catch {
      toast.error("Registration failed. Please try again.");
    }
  }

  if (profileLoading) {
    return (
      <CustomerLayout>
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </CustomerLayout>
    );
  }

  return (
    <CustomerLayout>
      <div className="max-w-2xl" data-ocid="customer.register_page">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <UserPlus className="w-4 h-4 text-primary" />
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Customer Registration
            </h1>
          </div>
          <p className="text-muted-foreground text-sm ml-12">
            Complete your profile to start booking services from verified
            professionals.
          </p>
        </div>

        <Card className="border-border">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold">
              Personal Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="name">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="Priya Sharma"
                    value={form.name}
                    onChange={update("name")}
                    autoComplete="name"
                    data-ocid="customer.register.name_input"
                  />
                  {errors.name && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="customer.register.name_field_error"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="age">
                    Age <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="28"
                    min={18}
                    max={100}
                    value={form.age}
                    onChange={update("age")}
                    data-ocid="customer.register.age_input"
                  />
                  {errors.age && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="customer.register.age_field_error"
                    >
                      {errors.age}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="phone">
                    Phone Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="9876543210"
                    maxLength={10}
                    value={form.phone}
                    onChange={update("phone")}
                    autoComplete="tel"
                    data-ocid="customer.register.phone_input"
                  />
                  {errors.phone && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="customer.register.phone_field_error"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="email">
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="priya@example.com"
                    value={form.email}
                    onChange={update("email")}
                    autoComplete="email"
                    data-ocid="customer.register.email_input"
                  />
                  {errors.email && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="customer.register.email_field_error"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="aadhaar">
                  Aadhaar Card Number{" "}
                  <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="aadhaar"
                  type="text"
                  placeholder="123456789012"
                  maxLength={12}
                  inputMode="numeric"
                  value={form.aadhaarNumber}
                  onChange={update("aadhaarNumber")}
                  data-ocid="customer.register.aadhaar_input"
                />
                <p className="text-xs text-muted-foreground">
                  Enter your 12-digit Aadhaar number. This is kept private and
                  secure.
                </p>
                {errors.aadhaarNumber && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="customer.register.aadhaar_field_error"
                  >
                    {errors.aadhaarNumber}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="address">
                  Full Address <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="address"
                  placeholder="12, Rose Garden Colony, Jubilee Hills"
                  value={form.address}
                  onChange={update("address")}
                  autoComplete="street-address"
                  data-ocid="customer.register.address_input"
                />
                {errors.address && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="customer.register.address_field_error"
                  >
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="city">
                    City <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="city"
                    placeholder="Hyderabad"
                    value={form.city}
                    onChange={update("city")}
                    autoComplete="address-level2"
                    data-ocid="customer.register.city_input"
                  />
                  {errors.city && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="customer.register.city_field_error"
                    >
                      {errors.city}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="pinCode">
                    Pin Code <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="pinCode"
                    type="text"
                    placeholder="500033"
                    maxLength={6}
                    inputMode="numeric"
                    value={form.pinCode}
                    onChange={update("pinCode")}
                    autoComplete="postal-code"
                    data-ocid="customer.register.pincode_input"
                  />
                  {errors.pinCode && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="customer.register.pincode_field_error"
                    >
                      {errors.pinCode}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  className="w-full gap-2"
                  disabled={registerCustomer.isPending}
                  data-ocid="customer.register.submit_button"
                >
                  {registerCustomer.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Registering…
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> Complete Registration
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </CustomerLayout>
  );
}
