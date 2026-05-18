import Common "common";

module {
  public type CustomerProfile = {
    principal : Common.UserId;
    name : Text;
    age : Nat;
    address : Text;
    city : Text;
    pinCode : Text;
    aadhaarNumber : Text;
    phone : Text;
    email : Text;
    registeredAt : Common.Timestamp;
  };
};
