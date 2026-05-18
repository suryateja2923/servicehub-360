import Map "mo:core/Map";
import Principal "mo:core/Principal";
import ProviderTypes "../types/provider";
import Common "../types/common";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

module {
  public func register(
    providers : Map.Map<Principal, ProviderTypes.ProviderProfile>,
    caller : Principal,
    input : ProviderTypes.ProviderRegistrationInput,
  ) : ProviderTypes.ProviderProfile {
    if (input.age < 18 or input.age > 60) {
      Runtime.trap("Age must be between 18 and 60 years");
    };
    if (providers.containsKey(caller)) {
      Runtime.trap("Already registered as a provider");
    };
    let profile : ProviderTypes.ProviderProfile = {
      principal = caller;
      fullName = input.fullName;
      phone = input.phone;
      email = input.email;
      age = input.age;
      state = input.state;
      city = input.city;
      address = input.address;
      pincode = input.pincode;
      jobRoles = input.jobRoles;
      workExperience = input.workExperience;
      labourCharges = input.labourCharges;
      languages = input.languages;
      workPhotos = input.workPhotos;
      approvalStatus = #pending;
      violationStatus = #none;
      registeredAt = Time.now();
      approvedAt = null;
    };
    providers.add(caller, profile);
    profile;
  };

  public func getProfile(
    providers : Map.Map<Principal, ProviderTypes.ProviderProfile>,
    caller : Principal,
  ) : ?ProviderTypes.ProviderProfile {
    providers.get(caller);
  };

  public func getApproved(
    providers : Map.Map<Principal, ProviderTypes.ProviderProfile>,
  ) : [ProviderTypes.ProviderProfile] {
    providers.values().filter(func(p) { p.approvalStatus == #approved }).toArray();
  };

  public func getByCategory(
    providers : Map.Map<Principal, ProviderTypes.ProviderProfile>,
    category : ProviderTypes.ServiceCategory,
  ) : [ProviderTypes.ProviderProfile] {
    let categoryRoles = jobRolesForCategory(category);
    providers.values().filter(func(p) {
      p.approvalStatus == #approved and
      p.jobRoles.any(func(r) { categoryRoles.any(func(cr) { cr == r }) })
    }).toArray();
  };

  public func approve(
    providers : Map.Map<Principal, ProviderTypes.ProviderProfile>,
    providerId : Principal,
  ) : () {
    switch (providers.get(providerId)) {
      case null { Runtime.trap("Provider not found") };
      case (?p) {
        providers.add(providerId, { p with approvalStatus = #approved; approvedAt = ?Time.now() });
      };
    };
  };

  public func reject(
    providers : Map.Map<Principal, ProviderTypes.ProviderProfile>,
    providerId : Principal,
  ) : () {
    switch (providers.get(providerId)) {
      case null { Runtime.trap("Provider not found") };
      case (?p) {
        providers.add(providerId, { p with approvalStatus = #rejected });
      };
    };
  };

  public func updateViolation(
    providers : Map.Map<Principal, ProviderTypes.ProviderProfile>,
    providerId : Principal,
    status : ProviderTypes.ViolationStatus,
  ) : () {
    switch (providers.get(providerId)) {
      case null { Runtime.trap("Provider not found") };
      case (?p) {
        providers.add(providerId, { p with violationStatus = status });
      };
    };
  };

  public func getAll(
    providers : Map.Map<Principal, ProviderTypes.ProviderProfile>,
  ) : [ProviderTypes.ProviderProfile] {
    providers.values().toArray();
  };

  // Helper: map service category to its job roles
  func jobRolesForCategory(category : ProviderTypes.ServiceCategory) : [ProviderTypes.JobRole] {
    switch category {
      case (#vehicleServices) { [#bikeMechanic, #carMechanic, #batteryRepair, #punctureRepair] };
      case (#homeServices) { [#houseCleaning, #kitchenCleaning, #bathroomCleaning] };
      case (#applianceServices) { [#acCleaning, #acRepair, #refrigeratorRepair, #washingMachineRepair] };
      case (#careServices) { [#babyCare, #petCare, #elderCare] };
      case (#utilityServices) { [#electrician, #plumber, #carpenter] };
      case (#beautyServices) { [#maleGrooming, #femaleBeauty] };
    };
  };
};
