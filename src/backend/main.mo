import Map "mo:core/Map";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";



actor {
  type Package = {
    #bronze;
    #silver;
    #gold;
  };

  type Status = {
    #new;
    #processing;
    #invoice_sent;
    #certificate_sent;
  };

  type Inquiry = {
    id : Nat;
    name : Text;
    company : ?Text;
    email : Text;
    phone : ?Text;
    btw : ?Text;
    package : Package;
    status : Status;
    notes : Text;
    createdAt : Int;
  };

  type Quote = {
    id : Nat;
    text : Text;
    author : Text;
    createdAt : Int;
  };

  // Initialize the authorization system state
  let accessControlState = AccessControl.initState();

  let inquiries = Map.empty<Nat, Inquiry>();
  var nextId = 0;

  let quotes = Map.empty<Nat, Quote>();
  var nextQuoteId = 0;

  include MixinAuthorization(accessControlState);

  module Inquiry {
    public func compareByIdDescending(inquiry1 : Inquiry, inquiry2 : Inquiry) : Order.Order {
      Nat.compare(inquiry2.id, inquiry1.id);
    };
  };

  public shared ({ caller }) func submitInquiry(name : Text, company : ?Text, email : Text, phone : ?Text, btw : ?Text, package : Package) : async () {
    if (name.size() == 0 or email.size() == 0) {
      Runtime.trap("Name and email are required");
    };

    let inquiry : Inquiry = {
      id = nextId;
      name;
      company;
      email;
      phone;
      btw;
      package;
      status = #new;
      notes = "";
      createdAt = Time.now();
    };

    inquiries.add(nextId, inquiry);
    nextId += 1;
  };

  // Admin-only functions

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };

    let iter = inquiries.values();
    let array = iter.toArray();
    array.sort(Inquiry.compareByIdDescending);
  };

  public shared ({ caller }) func updateInquiryStatus(id : Nat, status : Status) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };

    switch (inquiries.get(id)) {
      case (null) {
        Runtime.trap("Inquiry not found");
      };
      case (?inquiry) {
        inquiries.add(id, { inquiry with status });
      };
    };
  };

  public shared ({ caller }) func updateInquiryNotes(id : Nat, notes : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };

    switch (inquiries.get(id)) {
      case (null) {
        Runtime.trap("Inquiry not found");
      };
      case (?inquiry) {
        inquiries.add(id, { inquiry with notes });
      };
    };
  };

  public shared ({ caller }) func deleteInquiry(id : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };

    switch (inquiries.get(id)) {
      case (null) {
        Runtime.trap("Inquiry not found");
      };
      case (?_) {
        inquiries.remove(id);
      };
    };
  };

  // Quotes (public read, admin write)

  public query func getQuotes() : async [Quote] {
    let iter = quotes.values();
    iter.toArray();
  };

  public shared ({ caller }) func addQuote(text : Text, author : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    if (text.size() == 0 or author.size() == 0) {
      Runtime.trap("Text and author are required");
    };
    let quote : Quote = {
      id = nextQuoteId;
      text;
      author;
      createdAt = Time.now();
    };
    quotes.add(nextQuoteId, quote);
    nextQuoteId += 1;
  };

  public shared ({ caller }) func deleteQuote(id : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    quotes.remove(id);
  };
};
