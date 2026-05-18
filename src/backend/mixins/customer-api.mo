import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CustomerLib "../lib/customer";
import CustomerTypes "../types/customer";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  customers : Map.Map<Principal, CustomerTypes.CustomerProfile>,
) {
  public shared ({ caller }) func registerCustomer(
    name : Text,
    age : Nat,
    address : Text,
    city : Text,
    pinCode : Text,
    aadhaarNumber : Text,
    phone : Text,
    email : Text,
  ) : async CustomerTypes.CustomerProfile {
    if (caller.isAnonymous()) {
      Runtime.trap("Must be logged in to register");
    };
    CustomerLib.register(customers, caller, name, age, address, city, pinCode, aadhaarNumber, phone, email);
  };

  public query ({ caller }) func getMyCustomerProfile() : async ?CustomerTypes.CustomerProfile {
    CustomerLib.getProfile(customers, caller);
  };

  public query ({ caller }) func adminGetAllCustomers() : async [CustomerTypes.CustomerProfile] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admins only");
    };
    CustomerLib.getAll(customers);
  };
};
