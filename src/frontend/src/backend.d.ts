import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Inquiry {
    id: bigint;
    btw?: string;
    status: Status;
    package: Package;
    name: string;
    createdAt: bigint;
    email: string;
    company?: string;
    notes: string;
    phone?: string;
}
export interface Quote {
    id: bigint;
    text: string;
    author: string;
    createdAt: bigint;
}
export enum Package {
    bronze = "bronze",
    gold = "gold",
    silver = "silver"
}
export enum Status {
    new_ = "new",
    invoice_sent = "invoice_sent",
    certificate_sent = "certificate_sent",
    processing = "processing"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteInquiry(id: bigint): Promise<void>;
    getAllInquiries(): Promise<Array<Inquiry>>;
    getCallerUserRole(): Promise<UserRole>;
    isCallerAdmin(): Promise<boolean>;
    submitInquiry(name: string, company: string | null, email: string, phone: string | null, btw: string | null, package: Package): Promise<void>;
    updateInquiryNotes(id: bigint, notes: string): Promise<void>;
    updateInquiryStatus(id: bigint, status: Status): Promise<void>;
    getQuotes(): Promise<Array<Quote>>;
    addQuote(text: string, author: string): Promise<void>;
    deleteQuote(id: bigint): Promise<void>;
}
