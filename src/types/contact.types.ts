export type ContactFieldName =
  | "name"
  | "email"
  | "company"
  | "phone"
  | "front"
  | "message"
  | "operationSize"
  | "deadline"
  | "newsletter"
  | "website"
  | "startedAt";

export interface ShortContactPayload {
  name: string;
  email: string;
  company: string;
  message: string;
  website: string;
  startedAt: number;
}

export interface LongContactPayload extends ShortContactPayload {
  phone?: string;
  front: string;
  operationSize: string;
  deadline: string;
  newsletter: boolean;
}
