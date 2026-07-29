import type { FieldErrors, FieldValues, Path, UseFormRegister } from "react-hook-form";

/**
 * Extraído do <textarea> de
 * Hotsite_DentalUNI_v0/src/components/PageHelp/FormHelp.tsx (linhas 66 a 81),
 * nas convenções do FloatingLabelInput irmão. SPEC_001 R13.
 * Acrescentados aria-invalid e aria-describedby, exigidos por SPEC_001 R38.
 */

interface FloatingLabelTextareaProps<TFieldValues extends FieldValues = FieldValues> {
  label: string;
  name: Path<TFieldValues>;
  register?: UseFormRegister<TFieldValues>;
  errors?: FieldErrors<TFieldValues>;
  placeholder?: string;
  className?: string;
  rows?: number;
}

export function FloatingLabelTextarea<TFieldValues extends FieldValues = FieldValues>({
  label,
  name,
  register,
  errors,
  placeholder = "",
  className = "",
  rows = 5,
}: FloatingLabelTextareaProps<TFieldValues>) {
  const fieldError = errors?.[name] as { message?: string } | undefined;
  const errorMessage =
    typeof fieldError?.message === "string" ? fieldError.message : null;
  const hasError = !!errorMessage;
  const errorId = `${String(name)}-erro`;
  const registerProps = register ? register(name) : null;

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={String(name)} className="TypographyBodyStrong">
        {label}
      </label>
      <textarea
        {...registerProps}
        id={String(name)}
        rows={rows}
        placeholder={placeholder}
        aria-invalid={hasError}
        aria-describedby={hasError ? errorId : undefined}
        className={`w-full rounded-soft border p-4 transition-colors ${
          hasError
            ? "border-auxiliary-danger-default ring-auxiliary-danger-border focus:outline-none focus:ring-1 focus:border-auxiliary-danger-default"
            : "border-line ring-neutral-950 focus:outline-none focus:ring-1 focus:border-neutral-950"
        } hover:border-neutral-950`}
      />
      {hasError ? (
        <p id={errorId} className="text-sm text-auxiliary-danger-default">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
