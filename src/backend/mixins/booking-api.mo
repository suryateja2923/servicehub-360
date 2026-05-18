import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import BookingLib "../lib/booking";
import BookingTypes "../types/booking";
import ProviderTypes "../types/provider";
import CustomerTypes "../types/customer";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  customers : Map.Map<Principal, CustomerTypes.CustomerProfile>,
  providers : Map.Map<Principal, ProviderTypes.ProviderProfile>,
  bookings : List.List<BookingTypes.Booking>,
  reviews : List.List<BookingTypes.Review>,
  bookingState : { var nextId : Nat; var nextReviewId : Nat },
) {
  public shared ({ caller }) func createBooking(
    input : BookingTypes.BookingInput,
  ) : async BookingTypes.Booking {
    if (caller.isAnonymous()) {
      Runtime.trap("Must be logged in to create a booking");
    };
    if (not customers.containsKey(caller)) {
      Runtime.trap("Must be a registered customer to create a booking");
    };
    if (not providers.containsKey(input.providerId)) {
      Runtime.trap("Provider not found");
    };
    switch (providers.get(input.providerId)) {
      case (?p) {
        if (p.approvalStatus != #approved) {
          Runtime.trap("Provider is not approved");
        };
      };
      case null { Runtime.trap("Provider not found") };
    };
    BookingLib.create(bookings, bookingState, caller, input);
  };

  public query ({ caller }) func getMyBookings() : async [BookingTypes.Booking] {
    BookingLib.getByCustomer(bookings, caller);
  };

  public query func getBookingById(id : Nat) : async ?BookingTypes.Booking {
    BookingLib.getById(bookings, id);
  };

  public shared ({ caller }) func updateBookingStatus(
    id : Nat,
    status : BookingTypes.BookingStatus,
  ) : async () {
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);
    BookingLib.updateStatus(bookings, caller, id, status, isAdmin);
  };

  public shared ({ caller }) func submitReview(
    input : BookingTypes.ReviewInput,
  ) : async BookingTypes.Review {
    BookingLib.submitReview(reviews, bookings, bookingState, caller, input);
  };

  public query func getProviderReviews(providerId : Principal) : async [BookingTypes.Review] {
    BookingLib.getProviderReviews(reviews, bookings, providerId);
  };

  public query ({ caller }) func adminGetAllBookings() : async [BookingTypes.Booking] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admins only");
    };
    BookingLib.getAll(bookings);
  };

  public query ({ caller }) func adminGetDashboardStats() : async BookingTypes.DashboardStats {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admins only");
    };
    let totalCustomers = customers.size();
    let totalProviders = providers.size();
    let pendingApprovals = providers.values().filter(func(p) { p.approvalStatus == #pending }).size();
    {
      totalCustomers;
      totalProviders;
      pendingApprovals;
      totalBookings = BookingLib.getAll(bookings).size();
    };
  };
};
