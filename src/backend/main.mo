import Time "mo:core/Time";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import List "mo:core/List";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    serviceType : Text;
    timestamp : Int;
  };

  module ContactSubmission {
    public func compare(c1 : ContactSubmission, c2 : ContactSubmission) : Order.Order {
      Int.compare(c2.timestamp, c1.timestamp);
    };
  };

  type Testimonial = {
    name : Text;
    review : Text;
    rating : Nat;
    occasion : Text;
  };

  module Testimonial {
    public func compare(t1 : Testimonial, t2 : Testimonial) : Order.Order {
      Text.compare(t1.name, t2.name);
    };
  };

  let ADMIN_PASSWORD = "omstudio123";
  var adminAuthenticated = false;

  let contactSubmissions = List.empty<ContactSubmission>();
  let testimonials = List.empty<Testimonial>();

  public shared ({ caller = _ }) func submitContactForm(name : Text, email : Text, phone : Text, message : Text, serviceType : Text) : async Bool {
    let submission : ContactSubmission = {
      name;
      email;
      phone;
      message;
      serviceType;
      timestamp = Time.now();
    };
    contactSubmissions.add(submission);
    true;
  };

  public shared ({ caller = _ }) func addTestimonial(name : Text, review : Text, rating : Nat, occasion : Text) : async Bool {
    let testimonial : Testimonial = {
      name;
      review;
      rating;
      occasion;
    };
    testimonials.add(testimonial);
    true;
  };

  public shared ({ caller = _ }) func adminLogin(password : Text) : async Bool {
    if (Text.equal(password, ADMIN_PASSWORD)) {
      adminAuthenticated := true;
      true;
    } else {
      false;
    };
  };

  public shared ({ caller = _ }) func getContactSubmissions() : async [ContactSubmission] {
    if (not adminAuthenticated) { Runtime.trap("401: Unauthorized") };
    contactSubmissions.toArray().sort();
  };

  public query ({ caller = _ }) func getTestimonials() : async [Testimonial] {
    testimonials.toArray().sort();
  };

  public query ({ caller = _ }) func isAdminAuthenticated() : async Bool {
    adminAuthenticated;
  };
};
