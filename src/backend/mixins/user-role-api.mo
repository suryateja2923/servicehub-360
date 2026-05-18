import Map "mo:core/Map";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import CustomerTypes "../types/customer";
import ProviderTypes "../types/provider";

mixin (
  accessControlState : AccessControl.AccessControlState,
  customers : Map.Map<Principal, CustomerTypes.CustomerProfile>,
  providers : Map.Map<Principal, ProviderTypes.ProviderProfile>,
) {
  // Returns #admin, #provider, #customer, or #none as a text variant for the frontend
  public query ({ caller }) func getUserRole() : async Text {
    if (AccessControl.isAdmin(accessControlState, caller)) {
      return "admin";
    };
    switch (providers.get(caller)) {
      case (?_) { return "provider" };
      case null {};
    };
    switch (customers.get(caller)) {
      case (?_) { return "customer" };
      case null {};
    };
    "none";
  };
};
