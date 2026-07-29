"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState } from "react";
import { type DefaultValues, type FieldValues, useForm } from "react-hook-form";
import type { ZodType } from "zod";

/**
 * Orquestração dos dois formulários. Estado, efeito e chamada de rede vivem
 * aqui, nunca dentro do .tsx. Convenção de separação de UI dos projetos Dental.
 */

export type SubmitStatus = "idle" | "sending" | "success" | "error";

interface UseContactFormOptions<TValues extends FieldValues> {
  schema: ZodType<TValues>;
  defaultValues: DefaultValues<TValues>;
  kind: "curto" | "longo";
}

export function useContactFormLogic<TValues extends FieldValues>({
  schema,
  defaultValues,
  kind,
}: UseContactFormOptions<TValues>) {
  const startedAt = useRef<number>(Date.now());
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [serverMessage, setServerMessage] = useState<string>("");

  const form = useForm<TValues>({
    resolver: zodResolver(schema),
    defaultValues,
    mode: "onBlur",
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setStatus("sending");
    setServerMessage("");

    try {
      const response = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          kind,
          website: "",
          startedAt: startedAt.current,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as {
          message?: string;
        } | null;
        setServerMessage(payload?.message ?? "");
        setStatus("error");
        return;
      }

      form.reset(defaultValues);
      startedAt.current = Date.now();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  });

  return {
    form,
    status,
    serverMessage,
    onSubmit,
    isSending: status === "sending",
  };
}
