"use client";

import { Alerts } from "@/components/ui/Alerts";
import { Button } from "@/components/ui/Button";
import { FloatingLabelInput } from "@/components/ui/FloatingLabelInput";
import { FloatingLabelTextarea } from "@/components/ui/FloatingLabelTextarea";
import { contactLabels, contactPageContent } from "@/data/PageContato/contact-form";
import { useContactFormLogic } from "@/hooks/PageContato/useContactFormLogic";
import { type ShortFormValues, shortFormSchema } from "@/schemas/contact.schema";

const defaultValues: ShortFormValues = {
  name: "",
  email: "",
  company: "",
  message: "",
};

/** Formulário curto, usado nos CTAs de seção. */
export function ShortForm() {
  const { form, status, serverMessage, onSubmit, isSending } =
    useContactFormLogic<ShortFormValues>({
      schema: shortFormSchema,
      defaultValues,
      kind: "curto",
    });

  const { register, control, formState } = form;
  const { errors } = formState;

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      <div className="grid gap-6 @mobile:grid-cols-2">
        <FloatingLabelInput<ShortFormValues>
          label={contactLabels.name}
          name="name"
          register={register}
          errors={errors}
          control={control}
        />
        <FloatingLabelInput<ShortFormValues>
          label={contactLabels.email}
          name="email"
          type="email"
          register={register}
          errors={errors}
          control={control}
        />
      </div>

      <FloatingLabelInput<ShortFormValues>
        label={contactLabels.company}
        name="company"
        register={register}
        errors={errors}
        control={control}
      />

      <FloatingLabelTextarea<ShortFormValues>
        label={contactLabels.message}
        name="message"
        placeholder={contactPageContent.messagePlaceholder}
        register={register}
        errors={errors}
      />

      {status === "success" ? (
        <div role="status">
          <Alerts
            type="success"
            layout="column"
            styleVariant="filled"
            title="Recebido"
            description={contactPageContent.successMessage}
            showCloseButton={false}
          />
        </div>
      ) : null}

      {status === "error" ? (
        <div role="alert">
          <Alerts
            type="danger"
            layout="column"
            styleVariant="filled"
            title="Não enviou"
            description={serverMessage || contactPageContent.errorMessage}
            showCloseButton={false}
          />
        </div>
      ) : null}

      <div>
        <Button variant="primary" size="lg" type="submit" disabled={isSending}>
          {isSending
            ? contactPageContent.submittingLabel
            : contactPageContent.submitLabel}
        </Button>
      </div>
    </form>
  );
}
