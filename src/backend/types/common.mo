import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type UserId = Principal;
  public type Timestamp = Int;
  public type ExternalBlob = Storage.ExternalBlob;
};
