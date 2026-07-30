"use client";

import { Button } from "@/components/ui/Button";
import { useContactForm } from "@/hooks/PageContato/useContactForm.hook";
import { useMagnetic } from "@/hooks/shared/useMagnetic.hook";
import {
  contactFieldLabels,
  contactSuccess,
  deadlineOptions,
  frontOptions,
  operationSizeOptions,
} from "@/data";
import type { SelectOption } from "@/types";

/**
 * Formulario de contato.
 * Medidas de `claude-design-nova-ui-aydara/Contato.dc.html:31-58`.
 *
 * Duas diferencas deliberadas em relacao ao prototipo, ambas exigidas pelo perfil do repo
 * (WCAG 2.1 AA) e sem nenhum efeito visual:
 *   1. cada campo tem `<label>` associado, escondido visualmente. So placeholder nao e
 *      rotulo: leitor de tela perde a identificacao do campo assim que a pessoa digita.
 *   2. a mensagem de erro e ligada ao campo por `aria-describedby`.
 *
 * O honeypot e um campo real, fora da ordem de foco e escondido de tecnologia assistiva:
 * robo preenche, pessoa nao. O valor e lido por `ref` no envio.
 */

const FIELD_CLASS =
  "w-full rounded-soft border border-line bg-neutral-25 px-4 py-3.5 font-inter text-[15px] text-ink transition-colors duration-200 focus:border-ink focus:outline-none";

const ERROR_CLASS = "mt-1.5 text-[13px] text-auxiliary-danger-default";

function SelectField({
  id,
  label,
  options,
  registration,
  error,
}: {
  id: string;
  label: string;
  options: readonly SelectOption[];
  registration: ReturnType<ReturnType<typeof useContactForm>["form"]["register"]>;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        className={FIELD_CLASS}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-erro` : undefined}
        {...registration}
      >
        {options.map((option) => (
          <option key={option.value || "placeholder"} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? (
        <p id={`${id}-erro`} className={ERROR_CLASS}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const { form, status, errorMessage, honeypotName, honeypotRef, onSubmit } =
    useContactForm();
  const magnetic = useMagnetic<HTMLButtonElement>();
  const { errors } = form.formState;

  if (status === "sent") {
    return (
      <div className="flex flex-col gap-3 rounded-card border border-auxiliary-success-border bg-auxiliary-success-background p-10">
        <h2 className="text-[22px] font-semibold text-auxiliary-success-dark">
          {contactSuccess.title}
        </h2>
        <p className="text-[16px] leading-[1.5] text-auxiliary-success-default">
          {contactSuccess.body}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="contato-nome" className="sr-only">
            {contactFieldLabels.name}
          </label>
          <input
            id="contato-nome"
            className={FIELD_CLASS}
            placeholder={contactFieldLabels.name}
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contato-nome-erro" : undefined}
            {...form.register("name")}
          />
          {errors.name ? (
            <p id="contato-nome-erro" className={ERROR_CLASS}>
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contato-email" className="sr-only">
            {contactFieldLabels.email}
          </label>
          <input
            id="contato-email"
            type="email"
            className={FIELD_CLASS}
            placeholder={contactFieldLabels.email}
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contato-email-erro" : undefined}
            {...form.register("email")}
          />
          {errors.email ? (
            <p id="contato-email-erro" className={ERROR_CLASS}>
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="contato-empresa" className="sr-only">
            {contactFieldLabels.company}
          </label>
          <input
            id="contato-empresa"
            className={FIELD_CLASS}
            placeholder={contactFieldLabels.company}
            autoComplete="organization"
            aria-invalid={errors.company ? true : undefined}
            aria-describedby={errors.company ? "contato-empresa-erro" : undefined}
            {...form.register("company")}
          />
          {errors.company ? (
            <p id="contato-empresa-erro" className={ERROR_CLASS}>
              {errors.company.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contato-telefone" className="sr-only">
            {contactFieldLabels.phone}
          </label>
          <input
            id="contato-telefone"
            className={FIELD_CLASS}
            placeholder={contactFieldLabels.phone}
            autoComplete="tel"
            {...form.register("phone")}
          />
        </div>
      </div>

      <SelectField
        id="contato-frente"
        label={contactFieldLabels.front}
        options={frontOptions}
        registration={form.register("front")}
        error={errors.front?.message}
      />

      <div>
        <label htmlFor="contato-mensagem" className="sr-only">
          {contactFieldLabels.message}
        </label>
        <textarea
          id="contato-mensagem"
          rows={4}
          className={FIELD_CLASS}
          placeholder={contactFieldLabels.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contato-mensagem-erro" : undefined}
          {...form.register("message")}
        />
        {errors.message ? (
          <p id="contato-mensagem-erro" className={ERROR_CLASS}>
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <SelectField
          id="contato-tamanho"
          label={contactFieldLabels.operationSize}
          options={operationSizeOptions}
          registration={form.register("operationSize")}
          error={errors.operationSize?.message}
        />
        <SelectField
          id="contato-prazo"
          label={contactFieldLabels.deadline}
          options={deadlineOptions}
          registration={form.register("deadline")}
          error={errors.deadline?.message}
        />
      </div>

      <label className="flex items-center gap-2.5 text-[14px] text-ink2">
        <input
          type="checkbox"
          className="h-[18px] w-[18px] accent-primary-500"
          {...form.register("newsletter")}
        />
        {contactFieldLabels.newsletter}
      </label>

      {/* honeypot: fora da ordem de foco e invisivel para pessoa e para leitor de tela */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <input
          ref={honeypotRef}
          type="text"
          name={honeypotName}
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      {status === "error" && errorMessage ? (
        <p role="alert" className="text-[14px] text-auxiliary-danger-default">
          {errorMessage}
        </p>
      ) : null}

      <Button
        variant="pill"
        size="default"
        type="submit"
        disabled={status === "sending"}
        className="mt-2 self-start px-7 py-4 text-[15px] transition-transform duration-150"
        onMouseMove={magnetic.onMouseMove}
        onMouseLeave={magnetic.onMouseLeave}
      >
        {status === "sending" ? contactFieldLabels.submitting : contactFieldLabels.submit}
      </Button>
    </form>
  );
}
