import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import BookingTypes "../types/booking";
import ProviderTypes "../types/provider";
import Common "../types/common";

module {
  public func create(
    bookings : List.List<BookingTypes.Booking>,
    state : { var nextId : Nat },
    caller : Principal,
    input : BookingTypes.BookingInput,
  ) : BookingTypes.Booking {
    let id = state.nextId;
    state.nextId += 1;
    let booking : BookingTypes.Booking = {
      id;
      customerId = caller;
      providerId = input.providerId;
      serviceCategory = input.serviceCategory;
      bookingDate = input.bookingDate;
      status = #pending;
      createdAt = Time.now();
    };
    bookings.add(booking);
    booking;
  };

  public func getById(
    bookings : List.List<BookingTypes.Booking>,
    id : Nat,
  ) : ?BookingTypes.Booking {
    bookings.find(func(b) { b.id == id });
  };

  public func getByCustomer(
    bookings : List.List<BookingTypes.Booking>,
    customerId : Principal,
  ) : [BookingTypes.Booking] {
    bookings.filter(func(b) { Principal.equal(b.customerId, customerId) }).toArray();
  };

  public func updateStatus(
    bookings : List.List<BookingTypes.Booking>,
    caller : Principal,
    id : Nat,
    status : BookingTypes.BookingStatus,
    isAdmin : Bool,
  ) : () {
    var found = false;
    bookings.mapInPlace(func(b) {
      if (b.id == id) {
        if (not isAdmin and not Principal.equal(b.providerId, caller)) {
          Runtime.trap("Unauthorized: Only the booking provider or admin can update status");
        };
        found := true;
        { b with status };
      } else { b };
    });
    if (not found) { Runtime.trap("Booking not found") };
  };

  public func getAll(
    bookings : List.List<BookingTypes.Booking>,
  ) : [BookingTypes.Booking] {
    bookings.toArray();
  };

  public func submitReview(
    reviews : List.List<BookingTypes.Review>,
    bookings : List.List<BookingTypes.Booking>,
    state : { var nextReviewId : Nat },
    caller : Principal,
    input : BookingTypes.ReviewInput,
  ) : BookingTypes.Review {
    if (input.rating < 1 or input.rating > 5) {
      Runtime.trap("Rating must be between 1 and 5");
    };
    let booking = switch (bookings.find(func(b) { b.id == input.bookingId })) {
      case null { Runtime.trap("Booking not found") };
      case (?b) { b };
    };
    if (not Principal.equal(booking.customerId, caller)) {
      Runtime.trap("Only the customer of this booking can submit a review");
    };
    if (booking.status != #completed) {
      Runtime.trap("Can only review completed bookings");
    };
    let id = state.nextReviewId;
    state.nextReviewId += 1;
    let review : BookingTypes.Review = {
      id;
      bookingId = input.bookingId;
      customerId = caller;
      rating = input.rating;
      comment = input.comment;
      createdAt = Time.now();
    };
    reviews.add(review);
    review;
  };

  public func getProviderReviews(
    reviews : List.List<BookingTypes.Review>,
    bookings : List.List<BookingTypes.Booking>,
    providerId : Principal,
  ) : [BookingTypes.Review] {
    reviews.filter(func(r) {
      switch (bookings.find(func(b) { b.id == r.bookingId })) {
        case (?b) { Principal.equal(b.providerId, providerId) };
        case null { false };
      };
    }).toArray();
  };
};
