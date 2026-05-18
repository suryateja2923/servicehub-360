import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface ProviderProfile {
    age: bigint;
    principal: UserId;
    city: string;
    approvedAt?: Timestamp;
    workExperience: ExperienceRange;
    languages: Array<Language>;
    fullName: string;
    jobRoles: Array<JobRole>;
    email?: string;
    approvalStatus: ApprovalStatus;
    state: string;
    labourCharges: LabourCharges;
    address: string;
    phone: string;
    pincode: string;
    registeredAt: Timestamp;
    workPhotos: Array<ExternalBlob>;
    violationStatus: ViolationStatus;
}
export type Timestamp = bigint;
export interface BookingInput {
    serviceCategory: ServiceCategory;
    bookingDate: Timestamp;
    providerId: UserId;
}
export interface CustomerProfile {
    age: bigint;
    principal: UserId;
    city: string;
    name: string;
    email: string;
    address: string;
    pinCode: string;
    aadhaarNumber: string;
    phone: string;
    registeredAt: Timestamp;
}
export interface DashboardStats {
    pendingApprovals: bigint;
    totalBookings: bigint;
    totalProviders: bigint;
    totalCustomers: bigint;
}
export interface ProviderRegistrationInput {
    age: bigint;
    city: string;
    workExperience: ExperienceRange;
    languages: Array<Language>;
    fullName: string;
    jobRoles: Array<JobRole>;
    email?: string;
    state: string;
    labourCharges: LabourCharges;
    address: string;
    phone: string;
    pincode: string;
    workPhotos: Array<ExternalBlob>;
}
export type UserId = Principal;
export interface Booking {
    id: bigint;
    status: BookingStatus;
    serviceCategory: ServiceCategory;
    createdAt: Timestamp;
    bookingDate: Timestamp;
    customerId: UserId;
    providerId: UserId;
}
export interface LabourCharges {
    perDay: bigint;
    perHour?: bigint;
}
export interface ReviewInput {
    bookingId: bigint;
    comment: string;
    rating: bigint;
}
export interface Review {
    id: bigint;
    bookingId: bigint;
    createdAt: Timestamp;
    comment: string;
    customerId: UserId;
    rating: bigint;
}
export enum ApprovalStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum BookingStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    confirmed = "confirmed"
}
export enum ExperienceRange {
    threeToFive = "threeToFive",
    twentyOneToThirty = "twentyOneToThirty",
    sixToTen = "sixToTen",
    thirtyOnePlus = "thirtyOnePlus",
    elevenToFifteen = "elevenToFifteen",
    oneToTwo = "oneToTwo",
    fortyFivePlus = "fortyFivePlus",
    sixteenToTwenty = "sixteenToTwenty"
}
export enum JobRole {
    plumber = "plumber",
    kitchenCleaning = "kitchenCleaning",
    maleGrooming = "maleGrooming",
    femaleBeauty = "femaleBeauty",
    houseCleaning = "houseCleaning",
    electrician = "electrician",
    acCleaning = "acCleaning",
    petCare = "petCare",
    washingMachineRepair = "washingMachineRepair",
    bathroomCleaning = "bathroomCleaning",
    babyCare = "babyCare",
    batteryRepair = "batteryRepair",
    punctureRepair = "punctureRepair",
    refrigeratorRepair = "refrigeratorRepair",
    elderCare = "elderCare",
    bikeMechanic = "bikeMechanic",
    carMechanic = "carMechanic",
    acRepair = "acRepair",
    carpenter = "carpenter"
}
export enum Language {
    hindi = "hindi",
    telugu = "telugu",
    english = "english"
}
export enum ServiceCategory {
    utilityServices = "utilityServices",
    applianceServices = "applianceServices",
    homeServices = "homeServices",
    beautyServices = "beautyServices",
    vehicleServices = "vehicleServices",
    careServices = "careServices"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum ViolationStatus {
    warning = "warning",
    none = "none",
    banned = "banned",
    suspended = "suspended"
}
export interface backendInterface {
    adminApproveProvider(providerId: Principal): Promise<void>;
    adminGetAllBookings(): Promise<Array<Booking>>;
    adminGetAllCustomers(): Promise<Array<CustomerProfile>>;
    adminGetAllProviders(): Promise<Array<ProviderProfile>>;
    adminGetDashboardStats(): Promise<DashboardStats>;
    adminRejectProvider(providerId: Principal): Promise<void>;
    adminUpdateViolationStatus(providerId: Principal, status: ViolationStatus): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createBooking(input: BookingInput): Promise<Booking>;
    getApprovedProviders(): Promise<Array<ProviderProfile>>;
    getBookingById(id: bigint): Promise<Booking | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMyBookings(): Promise<Array<Booking>>;
    getMyCustomerProfile(): Promise<CustomerProfile | null>;
    getMyProviderProfile(): Promise<ProviderProfile | null>;
    getProviderReviews(providerId: Principal): Promise<Array<Review>>;
    getProvidersByCategory(category: ServiceCategory): Promise<Array<ProviderProfile>>;
    getUserRole(): Promise<string>;
    isCallerAdmin(): Promise<boolean>;
    registerCustomer(name: string, age: bigint, address: string, city: string, pinCode: string, aadhaarNumber: string, phone: string, email: string): Promise<CustomerProfile>;
    registerProvider(input: ProviderRegistrationInput): Promise<ProviderProfile>;
    submitReview(input: ReviewInput): Promise<Review>;
    updateBookingStatus(id: bigint, status: BookingStatus): Promise<void>;
}
