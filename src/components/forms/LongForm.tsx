"use client";

import { Alerts } from "@/components/ui/Alerts";
import { Button } from "@/components/ui/Button";
import { DropInput } from "@/components/ui/DropInput";
import { FloatingLabelInput } from "@/components/ui/FloatingLabelInput";
import { FloatingLabelTextarea } from "@/components/ui/FloatingLabelTextarea";
import { CheckboxField } from "@/components/ui/CheckboxField";
import {
  contactLabels,
  contactPageContent,
  deadlineOptions,
  decisionStageOptions,
  existingBuildOptions,
  frontOptions,
  operationSizeOptions,
  sourceOptions,
} from "@/data/PageContato/contact-form";
import { useContactFormLogic } from "@/hooks/PageContato/useContactFormLogic";
import { type LongFormValues, longFormSchema } from "@/schemas/contact.schema";

const defaultValues: LongFormValues = {
  name: "",
  email: "",
  company: "",
  phone: "",
  front: "",
  message: "",
  operationSize: "",
  deadline: "",
  decisionStage: "",
  existingBuild: "",
  source: "",
  newsletter: false,
};

export function LongForm() {
  const { form, status, serverMessage, onSubmit, isSending } =
    useContactFormLogic<LongFormValues>({
      schema: longFormSchema,
      defaultValues,
      kind: "longo",
    });

  const { register, control, setValue, formState } = form;
  const { errors } = formState;

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      <div className="grid gap-6 @mobile:grid-cols-2">
        <FloatingLabelInput<LongFormValues>
          label={contactLabels.name}
          name="name"
          register={register}
          errors={errors}
          control={control}
        />
        <FloatingLabelInput<LongFormValues>
          label={contactLabels.email}
          name="email"
          type="email"
          register={register}
          errors={errors}
          control={control}
        />
        <FloatingLabelInput<LongFormValues>
          label={contactLabels.company}
          name="company"
          register={register}
          errors={errors}
          control={control}
        />
        <FloatingLabelInput<LongFormValues>
          label={contactLabels.phone}
          name="phone"
          mask="phone"
          register={register}
          errors={errors}
          control={control}
        />
      </div>

      <DropInput<LongFormValues>
        label={contactLabels.front}
        name="front"
        options={[...frontOptions]}
        register={register}
        errors={errors}
        control={control}
        setValue={setValue}
      />

      <FloatingLabelTextarea<LongFormValues>
        label={contactLabels.message}
        name="message"
        placeholder={contactPageContent.messagePlaceholder}
        register={register}
        errors={errors}
      />

      <div className="grid gap-6 @mobile:grid-cols-2">
        <DropInput<LongFormValues>
          label={contactLabels.operationSize}
          name="operationSize"
          options={[...operationSizeOptions]}
          register={register}
          errors={errors}
          control={control}
          setValue={setValue}
        />
        <DropInput<LongFormValues>
          label={contactLabels.deadline}
          name="deadline"
          options={[...deadlineOptions]}
          register={register}
          errors={errors}
          control={control}
          setValue={setValue}
        />
        <DropInput<LongFormValues>
          label={contactLabels.decisionStage}
          name="decisionStage"
          options={[...decisionStageOptions]}
          register={register}
          errors={errors}
          control={control}
          setValue={setValue}
        />
        <DropInput<LongFormValues>
          label={contactLabels.existingBuild}
          name="existingBuild"
          options={[...existingBuildOptions]}
          register={register}
          errors={errors}
          control={control}
          setValue={setValue}
        />
      </div>

      <DropInput<LongFormValues>
        label={contactLabels.source}
        name="source"
        options={[...sourceOptions]}
        register={register}
        errors={errors}
        control={control}
        setValue={setValue}
      />

      <CheckboxField
        id="newsletter"
        label={contactPageContent.consentLabel}
        checked={form.watch("newsletter")}
        onChange={(checked) => setValue("newsletter", checked)}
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
