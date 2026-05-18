import Common "common";
import ProviderTypes "provider";

module {
  public type BookingStatus = {
    #pending;
    #confirmed;
    #completed;
    #cancelled;
  };

  public type Booking = {
    id : Nat;
    customerId : Common.UserId;
    providerId : Common.UserId;
    serviceCategory : ProviderTypes.ServiceCategory;
    bookingDate : Common.Timestamp;
    status : BookingStatus;
    createdAt : Common.Timestamp;
  };

  public type BookingInput = {
    providerId : Common.UserId;
    serviceCategory : ProviderTypes.ServiceCategory;
    bookingDate : Common.Timestamp;
  };

  public type Review = {
    id : Nat;
    bookingId : Nat;
    customerId : Common.UserId;
    rating : Nat;
    comment : Text;
    createdAt : Common.Timestamp;
  };

  public type ReviewInput = {
    bookingId : Nat;
    rating : Nat;
    comment : Text;
  };

  public type DashboardStats = {
    totalCustomers : Nat;
    totalProviders : Nat;
    pendingApprovals : Nat;
    totalBookings : Nat;
  };
};
