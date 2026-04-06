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
    name: string;
    email: string;
    company?: string;
    serviceInterest: string;
    message: string;
    phone?: string;
}
export interface backendInterface {
    addSubmission(id: string, data: ContactSubmission): Promise<void>;
    getAllSubmissions(): Promise<Array<ContactSubmission>>;
    getSubmission(id: string): Promise<ContactSubmission>;
    removeSubmission(id: string): Promise<void>;
}
