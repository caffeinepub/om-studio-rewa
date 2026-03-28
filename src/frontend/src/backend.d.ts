import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactSubmission {
    serviceType: string;
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
    phone: string;
}
export interface Testimonial {
    review: string;
    name: string;
    occasion: string;
    rating: bigint;
}
export interface backendInterface {
    addTestimonial(name: string, review: string, rating: bigint, occasion: string): Promise<boolean>;
    adminLogin(password: string): Promise<boolean>;
    getContactSubmissions(): Promise<Array<ContactSubmission>>;
    getTestimonials(): Promise<Array<Testimonial>>;
    isAdminAuthenticated(): Promise<boolean>;
    submitContactForm(name: string, email: string, phone: string, message: string, serviceType: string): Promise<boolean>;
}
