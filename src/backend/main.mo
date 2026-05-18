import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import CustomerTypes "types/customer";
import ProviderTypes "types/provider";
import BookingTypes "types/booking";
import CustomerApi "mixins/customer-api";
import ProviderApi "mixins/provider-api";
import BookingApi "mixins/booking-api";
import UserRoleApi "mixins/user-role-api";

actor {
  // ── Auth & Storage infrastructure ──────────────────────────────────────────
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinObjectStorage();

  // ── Domain state ─────────────────────────────────────────────────────────────
  let customers = Map.empty<Principal, CustomerTypes.CustomerProfile>();
  let providers = Map.empty<Principal, ProviderTypes.ProviderProfile>();
  let bookings = List.empty<BookingTypes.Booking>();
  let reviews = List.empty<BookingTypes.Review>();
  let bookingState = { var nextId : Nat = 0; var nextReviewId : Nat = 0 };

  // ── Mixins ────────────────────────────────────────────────────────────────────
  include CustomerApi(accessControlState, customers);
  include ProviderApi(accessControlState, providers);
  include BookingApi(accessControlState, customers, providers, bookings, reviews, bookingState);
  include UserRoleApi(accessControlState, customers, providers);
};

