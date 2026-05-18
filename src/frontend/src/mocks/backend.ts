import type { backendInterface } from "../backend";
import { ApprovalStatus, BookingStatus, ExperienceRange, JobRole, Language, ServiceCategory, UserRole, ViolationStatus } from "../backend";
import type { Principal } from "@icp-sdk/core/principal";

const fakePrincipal = { toText: () => "aaaaa-aa", _isPrincipal: true } as unknown as Principal;

const sampleProvider1 = {
  age: BigInt(32),
  principal: fakePrincipal,
  city: "Hyderabad",
  approvedAt: BigInt(Date.now()) as bigint,
  workExperience: ExperienceRange.threeToFive,
  languages: [Language.telugu, Language.hindi],
  fullName: "Ravi Kumar",
  jobRoles: [JobRole.plumber, JobRole.electrician],
  email: "ravi@example.com",
  approvalStatus: ApprovalStatus.approved,
  state: "Telangana",
  labourCharges: { perDay: BigInt(800), perHour: BigInt(120) },
  address: "Flat 12, Banjara Hills",
  phone: "9876543210",
  pincode: "500034",
  registeredAt: BigInt(Date.now()),
  workPhotos: [],
  violationStatus: ViolationStatus.none,
};

const sampleProvider2 = {
  age: BigInt(27),
  principal: fakePrincipal,
  city: "Hyderabad",
  workExperience: ExperienceRange.oneToTwo,
  languages: [Language.english, Language.telugu],
  fullName: "Priya Sharma",
  jobRoles: [JobRole.houseCleaning, JobRole.kitchenCleaning],
  approvalStatus: ApprovalStatus.pending,
  state: "Telangana",
  labourCharges: { perDay: BigInt(600), perHour: BigInt(100) },
  address: "Road No. 5, Jubilee Hills",
  phone: "9123456780",
  pincode: "500033",
  registeredAt: BigInt(Date.now()),
  workPhotos: [],
  violationStatus: ViolationStatus.none,
};

const sampleProvider3 = {
  age: BigInt(40),
  principal: fakePrincipal,
  city: "Vijayawada",
  approvedAt: BigInt(Date.now()) as bigint,
  workExperience: ExperienceRange.sixToTen,
  languages: [Language.telugu],
  fullName: "Suresh Reddy",
  jobRoles: [JobRole.acRepair, JobRole.refrigeratorRepair],
  email: "suresh@example.com",
  approvalStatus: ApprovalStatus.approved,
  state: "Andhra Pradesh",
  labourCharges: { perDay: BigInt(1200) },
  address: "MG Road, Vijayawada",
  phone: "9988776655",
  pincode: "520001",
  registeredAt: BigInt(Date.now()),
  workPhotos: [],
  violationStatus: ViolationStatus.none,
};

const sampleProvider4 = {
  age: BigInt(35),
  principal: fakePrincipal,
  city: "Warangal",
  workExperience: ExperienceRange.elevenToFifteen,
  languages: [Language.hindi, Language.english],
  fullName: "Anjali Singh",
  jobRoles: [JobRole.femaleBeauty, JobRole.babyCare],
  approvalStatus: ApprovalStatus.rejected,
  state: "Telangana",
  labourCharges: { perDay: BigInt(700), perHour: BigInt(110) },
  address: "Station Road, Warangal",
  phone: "9871234560",
  pincode: "506002",
  registeredAt: BigInt(Date.now()),
  workPhotos: [],
  violationStatus: ViolationStatus.none,
};

const sampleCustomer1 = {
  age: BigInt(28),
  principal: fakePrincipal,
  city: "Hyderabad",
  name: "Amit Patel",
  email: "amit@example.com",
  address: "12-A Kondapur",
  pinCode: "500084",
  aadhaarNumber: "1234 5678 9012",
  phone: "9012345678",
  registeredAt: BigInt(Date.now()),
};

const sampleBooking1 = {
  id: BigInt(1),
  status: BookingStatus.confirmed,
  serviceCategory: ServiceCategory.homeServices,
  createdAt: BigInt(Date.now()),
  bookingDate: BigInt(Date.now() + 86400000),
  customerId: fakePrincipal,
  providerId: fakePrincipal,
};

const sampleBooking2 = {
  id: BigInt(2),
  status: BookingStatus.pending,
  serviceCategory: ServiceCategory.applianceServices,
  createdAt: BigInt(Date.now()),
  bookingDate: BigInt(Date.now() + 2 * 86400000),
  customerId: fakePrincipal,
  providerId: fakePrincipal,
};

export const mockBackend = {
  adminApproveProvider: async (_providerId: Principal) => undefined,
  adminGetAllBookings: async () => [sampleBooking1, sampleBooking2],
  adminGetAllCustomers: async () => [sampleCustomer1],
  adminGetAllProviders: async () => [sampleProvider1, sampleProvider2, sampleProvider3, sampleProvider4],
  adminGetDashboardStats: async () => ({
    pendingApprovals: BigInt(2),
    totalBookings: BigInt(18),
    totalProviders: BigInt(12),
    totalCustomers: BigInt(47),
  }),
  adminRejectProvider: async (_providerId: Principal) => undefined,
  adminUpdateViolationStatus: async (_providerId: Principal, _status: any) => undefined,
  assignCallerUserRole: async (_user: Principal, _role: any) => undefined,
  createBooking: async (_input: any) => sampleBooking1,
  getApprovedProviders: async () => [sampleProvider1, sampleProvider3],
  getBookingById: async (_id: bigint) => sampleBooking1,
  getCallerUserRole: async () => UserRole.user,
  getMyBookings: async () => [sampleBooking1, sampleBooking2],
  getMyCustomerProfile: async () => sampleCustomer1,
  getMyProviderProfile: async () => sampleProvider1,
  getProviderReviews: async (_providerId: Principal) => [
    {
      id: BigInt(1),
      bookingId: BigInt(1),
      createdAt: BigInt(Date.now()),
      comment: "Excellent work, very professional and timely!",
      customerId: fakePrincipal,
      rating: BigInt(5),
    },
  ],
  getProvidersByCategory: async (_category: ServiceCategory) => [sampleProvider1, sampleProvider3],
  getUserRole: async () => "user",
  isCallerAdmin: async () => false,
  registerCustomer: async (
    _name: string, _age: bigint, _address: string, _city: string,
    _pinCode: string, _aadhaarNumber: string, _phone: string, _email: string
  ) => sampleCustomer1,
  registerProvider: async (_input: any) => sampleProvider1,
  submitReview: async (_input: any) => ({
    id: BigInt(2),
    bookingId: BigInt(1),
    createdAt: BigInt(Date.now()),
    comment: "Great service!",
    customerId: fakePrincipal,
    rating: BigInt(4),
  }),
  updateBookingStatus: async (_id: bigint, _status: any) => undefined,
} as unknown as backendInterface;
