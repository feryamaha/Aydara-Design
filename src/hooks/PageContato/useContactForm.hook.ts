"use client";

import { useCallback, useRef, useState } from "react";
import type { RefObject } from "react";
import { useForm, type UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { longFormSchema, type LongFormValues } from "@/schemas/contact.schema";
import { contactPageContent } from "@/data/PageContato/contact-form";

/**
 * Orquestracao do formulario de contato.
 *
 * O honeypot (`website`) e a marca temporal (`startedAt`) ficam fora do schema do
 * formulario e entram no corpo no submit, como manda `src/schemas/contact.schema.ts`.
 *
 * O honeypot precisa ser um campo real no DOM, escondido da pessoa e fora da ordem de
 * foco: robo preenche, humano nao. Por isso o valor e lido do proprio input por `ref` no
 * momento do envio, e nao de uma constante vazia, que nunca pegaria ninguem.
 *
 * O `startedAt` e capturado na montagem, e o schema recusa envio abaixo de tres segundos.
 */

export type ContactStatus = "idle" | "sending" | "sent" | "error";

export interface ContactFormControl {
  form: UseFormReturn<LongFormValues>;
  status: ContactStatus;
  errorMessage: string;
  honeypotName: "website";
  /** vai no input escondido que o robo preenche e a pessoa nunca ve */
  honeypotRef: RefObject<HTMLInputElement | null>;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

interface ContactApiResponse {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
}

export function useContactForm(): ContactFormControl {
  const startedAt = useRef<number>(Date.now());
  const honeypotRef = useRef<HTMLInputElement | null>(null);
  const [status, setStatus] = useState<ContactStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const form = useForm<LongFormValues>({
    resolver: zodResolver(longFormSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      front: "",
      message: "",
      operationSize: "",
      deadline: "",
      newsletter: false,
    },
  });

  const submit = useCallback(async (values: LongFormValues) => {
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          kind: "longo",
          website: honeypotRef.current?.value ?? "",
          startedAt: startedAt.current,
        }),
      });

      const payload = (await response.json()) as ContactApiResponse;

      if (!response.ok || !payload.ok) {
        setStatus("error");
        setErrorMessage(payload.message ?? contactPageContent.errorMessage);
        return;
      }

      setStatus("sent");
    } catch {
      setStatus("error");
      setErrorMessage(contactPageContent.errorMessage);
    }
  }, []);

  const onSubmit = form.handleSubmit(submit);

  return {
    form,
    status,
    errorMessage,
    honeypotName: "website",
    honeypotRef,
    onSubmit,
  };
}
