/**
 * Campos do formulario desenhado em `claude-design-nova-ui-aydara/Contato.dc.html`.
 * `decisionStage`, `existingBuild` e `source` sairam junto com o formulario antigo;
 * ver a nota em `src/schemas/contact.schema.ts`.
 */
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
