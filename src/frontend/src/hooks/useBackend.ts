import { createActor } from "@/backend";
import {
  ApprovalStatus,
  BookingStatus,
  ServiceCategory,
  UserRole,
  ViolationStatus,
} from "@/types";
import type {
  Booking,
  BookingInput,
  CustomerProfile,
  DashboardStats,
  ProviderProfile,
  ProviderRegistrationInput,
  Review,
  ReviewInput,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export {
  ApprovalStatus,
  BookingStatus,
  ServiceCategory,
  UserRole,
  ViolationStatus,
};

function useBackendActor() {
  return useActor(createActor);
}

// ─── Customer Queries ───────────────────────────────────────────────────────

export function useMyCustomerProfile() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<CustomerProfile | null>({
    queryKey: ["myCustomerProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyCustomerProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRegisterCustomer() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      name: string;
      age: bigint;
      address: string;
      city: string;
      pinCode: string;
      aadhaarNumber: string;
      phone: string;
      email: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.registerCustomer(
        input.name,
        input.age,
        input.address,
        input.city,
        input.pinCode,
        input.aadhaarNumber,
        input.phone,
        input.email,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["myCustomerProfile"] }),
  });
}

// ─── Provider Queries ───────────────────────────────────────────────────────

export function useMyProviderProfile() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ProviderProfile | null>({
    queryKey: ["myProviderProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProviderProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useApprovedProviders() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ProviderProfile[]>({
    queryKey: ["approvedProviders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getApprovedProviders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProvidersByCategory(category: ServiceCategory) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ProviderProfile[]>({
    queryKey: ["providersByCategory", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProvidersByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRegisterProvider() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: ProviderRegistrationInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.registerProvider(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["myProviderProfile"] }),
  });
}

// ─── Booking Queries ────────────────────────────────────────────────────────

export function useMyBookings() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Booking[]>({
    queryKey: ["myBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBookingById(id: bigint) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Booking | null>({
    queryKey: ["booking", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBookingById(id);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateBooking() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: BookingInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createBooking(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["myBookings"] }),
  });
}

export function useUpdateBookingStatus() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: { id: bigint; status: BookingStatus }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateBookingStatus(id, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myBookings"] });
      qc.invalidateQueries({ queryKey: ["adminBookings"] });
    },
  });
}

// ─── Review Queries ─────────────────────────────────────────────────────────

export function useProviderReviews(providerId: Principal) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Review[]>({
    queryKey: ["providerReviews", providerId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProviderReviews(providerId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitReview() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: ReviewInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitReview(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["providerReviews"] }),
  });
}

// ─── Admin Queries ──────────────────────────────────────────────────────────

export function useAdminDashboardStats() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<DashboardStats>({
    queryKey: ["adminStats"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.adminGetDashboardStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminAllProviders() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ProviderProfile[]>({
    queryKey: ["adminProviders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetAllProviders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminAllCustomers() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<CustomerProfile[]>({
    queryKey: ["adminCustomers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetAllCustomers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminAllBookings() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Booking[]>({
    queryKey: ["adminBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetAllBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminApproveProvider() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (providerId: Principal) => {
      if (!actor) throw new Error("Actor not available");
      return actor.adminApproveProvider(providerId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminProviders"] }),
  });
}

export function useAdminRejectProvider() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (providerId: Principal) => {
      if (!actor) throw new Error("Actor not available");
      return actor.adminRejectProvider(providerId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminProviders"] }),
  });
}

export function useAdminUpdateViolationStatus() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      providerId,
      status,
    }: { providerId: Principal; status: ViolationStatus }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.adminUpdateViolationStatus(providerId, status);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminProviders"] }),
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCallerUserRole() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<UserRole>({
    queryKey: ["callerRole"],
    queryFn: async () => {
      if (!actor) return UserRole.guest;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching,
  });
}
