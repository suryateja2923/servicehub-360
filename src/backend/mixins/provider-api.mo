import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ProviderLib "../lib/provider";
import ProviderTypes "../types/provider";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  providers : Map.Map<Principal, ProviderTypes.ProviderProfile>,
) {
  public shared ({ caller }) func registerProvider(
    input : ProviderTypes.ProviderRegistrationInput,
  ) : async ProviderTypes.ProviderProfile {
    if (caller.isAnonymous()) {
      Runtime.trap("Must be logged in to register");
    };
    ProviderLib.register(providers, caller, input);
  };

  public query ({ caller }) func getMyProviderProfile() : async ?ProviderTypes.ProviderProfile {
    ProviderLib.getProfile(providers, caller);
  };

  public query func getApprovedProviders() : async [ProviderTypes.ProviderProfile] {
    ProviderLib.getApproved(providers);
  };

  public query func getProvidersByCategory(
    category : ProviderTypes.ServiceCategory,
  ) : async [ProviderTypes.ProviderProfile] {
    ProviderLib.getByCategory(providers, category);
  };

  public shared ({ caller }) func adminApproveProvider(
    providerId : Principal,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admins only");
    };
    ProviderLib.approve(providers, providerId);
  };

  public shared ({ caller }) func adminRejectProvider(
    providerId : Principal,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admins only");
    };
    ProviderLib.reject(providers, providerId);
  };

  public shared ({ caller }) func adminUpdateViolationStatus(
    providerId : Principal,
    status : ProviderTypes.ViolationStatus,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admins only");
    };
    ProviderLib.updateViolation(providers, providerId, status);
  };

  public query ({ caller }) func adminGetAllProviders() : async [ProviderTypes.ProviderProfile] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admins only");
    };
    ProviderLib.getAll(providers);
  };
};
