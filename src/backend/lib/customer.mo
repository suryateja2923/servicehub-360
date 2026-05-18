import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import CustomerTypes "../types/customer";
import Common "../types/common";
import Runtime "mo:core/Runtime";

module {
  public func register(
    customers : Map.Map<Principal, CustomerTypes.CustomerProfile>,
    caller : Principal,
    name : Text,
    age : Nat,
    address : Text,
    city : Text,
    pinCode : Text,
    aadhaarNumber : Text,
    phone : Text,
    email : Text,
  ) : CustomerTypes.CustomerProfile {
    if (customers.containsKey(caller)) {
      Runtime.trap("Already registered as a customer");
    };
    let profile : CustomerTypes.CustomerProfile = {
      principal = caller;
      name;
      age;
      address;
      city;
      pinCode;
      aadhaarNumber;
      phone;
      email;
      registeredAt = Time.now();
    };
    customers.add(caller, profile);
    profile;
  };

  public func getProfile(
    customers : Map.Map<Principal, CustomerTypes.CustomerProfile>,
    caller : Principal,
  ) : ?CustomerTypes.CustomerProfile {
    customers.get(caller);
  };

  public func getAll(
    customers : Map.Map<Principal, CustomerTypes.CustomerProfile>,
  ) : [CustomerTypes.CustomerProfile] {
    customers.values().toArray();
  };
};
