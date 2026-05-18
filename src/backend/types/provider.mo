import Common "common";

module {
  public type JobRole = {
    #bikeMechanic;
    #carMechanic;
    #batteryRepair;
    #punctureRepair;
    #houseCleaning;
    #kitchenCleaning;
    #bathroomCleaning;
    #acCleaning;
    #acRepair;
    #refrigeratorRepair;
    #washingMachineRepair;
    #babyCare;
    #petCare;
    #elderCare;
    #electrician;
    #plumber;
    #carpenter;
    #maleGrooming;
    #femaleBeauty;
  };

  public type ServiceCategory = {
    #vehicleServices;
    #homeServices;
    #applianceServices;
    #careServices;
    #utilityServices;
    #beautyServices;
  };

  public type ExperienceRange = {
    #oneToTwo;
    #threeToFive;
    #sixToTen;
    #elevenToFifteen;
    #sixteenToTwenty;
    #twentyOneToThirty;
    #thirtyOnePlus;
    #fortyFivePlus;
  };

  public type LabourCharges = {
    perDay : Nat;
    perHour : ?Nat;
  };

  public type Language = {
    #telugu;
    #hindi;
    #english;
  };

  public type ApprovalStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type ViolationStatus = {
    #none;
    #warning;
    #suspended;
    #banned;
  };

  public type ProviderProfile = {
    principal : Common.UserId;
    fullName : Text;
    phone : Text;
    email : ?Text;
    age : Nat;
    state : Text;
    city : Text;
    address : Text;
    pincode : Text;
    jobRoles : [JobRole];
    workExperience : ExperienceRange;
    labourCharges : LabourCharges;
    languages : [Language];
    workPhotos : [Common.ExternalBlob];
    approvalStatus : ApprovalStatus;
    violationStatus : ViolationStatus;
    registeredAt : Common.Timestamp;
    approvedAt : ?Common.Timestamp;
  };

  // Input type for registration (without computed/default fields)
  public type ProviderRegistrationInput = {
    fullName : Text;
    phone : Text;
    email : ?Text;
    age : Nat;
    state : Text;
    city : Text;
    address : Text;
    pincode : Text;
    jobRoles : [JobRole];
    workExperience : ExperienceRange;
    labourCharges : LabourCharges;
    languages : [Language];
    workPhotos : [Common.ExternalBlob];
  };
};
