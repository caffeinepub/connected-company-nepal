import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    company : ?Text;
    phone : ?Text;
    message : Text;
    serviceInterest : Text;
  };

  module ContactSubmission {
    public func compare(submission1 : ContactSubmission, submission2 : ContactSubmission) : Order.Order {
      switch (Text.compare(submission1.name, submission2.name)) {
        case (#equal) { Text.compare(submission1.email, submission2.email) };
        case (order) { order };
      };
    };
  };

  let submissions = Map.empty<Text, ContactSubmission>();

  public shared ({ caller }) func addSubmission(id : Text, data : ContactSubmission) : async () {
    if (submissions.containsKey(id)) {
      Runtime.trap("Submission with this ID already exists. ");
    };
    submissions.add(id, data);
  };

  public query ({ caller }) func getSubmission(id : Text) : async ContactSubmission {
    switch (submissions.get(id)) {
      case (null) { Runtime.trap("Submission not found. ") };
      case (?submission) { submission };
    };
  };

  public query ({ caller }) func getAllSubmissions() : async [ContactSubmission] {
    submissions.values().toArray().sort();
  };

  public shared ({ caller }) func removeSubmission(id : Text) : async () {
    if (not submissions.containsKey(id)) {
      Runtime.trap("Submission does not exist. ");
    };
    submissions.remove(id);
  };
};
