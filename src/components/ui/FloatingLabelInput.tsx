import { useState, useEffect, KeyboardEvent, type InputHTMLAttributes } from "react";
import {
  UseFormRegister,
  FieldErrors,
  useWatch,
  Control,
  FieldValues,
  Path,
  PathValue,
} from "react-hook-form";

interface FloatingLabelInputProps<
  TFieldValues extends FieldValues = FieldValues,
> {
  label: string;
  name: Path<TFieldValues>; // Tipado como Path para compatibilidade com TFieldValues
  register?: UseFormRegister<TFieldValues>;
  errors?: FieldErrors<TFieldValues>;
  validation?: Record<string, unknown>;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  className?: string;
  placeholder?: string;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onPaste?: (e: React.ClipboardEvent<HTMLInputElement>) => void;
  maxLength?: number;
  readOnly?: boolean;
  disabled?: boolean;
  control?: Control<TFieldValues>;
  onlyLetters?: boolean;
  onlyNumbers?: boolean;
  allowAllCharacters?: boolean;
  mask?: string; // ADICIONADO para permitir máscaras
  showErrorWhenBlurredOnly?: boolean;
  blockPaste?: boolean;
}

export function FloatingLabelInput<
  TFieldValues extends FieldValues = FieldValues,
>({
  label,
  name,
  register,
  errors,
  validation,
  value,
  onChange,
  type = "text",
  className = "",
  placeholder = "",
  onBlur,
  onFocus,
  onPaste,
  maxLength,
  readOnly,
  disabled,
  control,
  onlyLetters = false,
  onlyNumbers = false,
  allowAllCharacters = false,
  mask, // agora aceitamos mask como prop
  showErrorWhenBlurredOnly = false,
  blockPaste = false,
}: FloatingLabelInputProps<TFieldValues>) {
  const [isFocused, setIsFocused] = useState(false);
  const [hasBlurred, setHasBlurred] = useState(false);
  // função auxiliar para aplicar máscaras
  const applyMask = (value: string): string => {
    if (!mask) return value;
    const digits = value.replace(/\D/g, "");
    switch (mask) {
      case "cpf":
        return digits
          .replace(/^(\d{3})(\d)/, "$1.$2")
          .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
          .replace(/\.(\d{3})(\d)/, ".$1-$2")
          .substring(0, 14);
      case "cnpj":
        return digits
          .replace(/^(\d{2})(\d)/, "$1.$2")
          .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
          .replace(/\.(\d{3})(\d)/, ".$1/$2")
          .replace(/(\d{4})(\d)/, "$1-$2")
          .substring(0, 18);
      case "phone":
        {
          const phoneDigits = digits.slice(0, 11);
          if (phoneDigits.length <= 10) {
            return phoneDigits
              .replace(/^(\d{2})(\d)/, "($1) $2")
              .replace(/(\d{4})(\d)/, "$1-$2")
              .substring(0, 14);
          }
          return phoneDigits
            .replace(/^(\d{2})(\d)/, "($1) $2")
            .replace(/(\d{5})(\d)/, "$1-$2")
            .substring(0, 15);
        }
      case "cep":
        return digits
          .replace(/^(\d{5})(\d)/, "$1-$2")
          .substring(0, 9);
      case "date":
        return digits
          .replace(/^(\d{2})(\d)/, "$1/$2")
          .replace(/^(\d{2})\/(\d{2})(\d)/, "$1/$2/$3")
          .substring(0, 10);
      case "rg":
        return digits
          .replace(/^(\d{2})(\d)/, "$1.$2")
          .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
          .replace(/\.(\d{3})(\d)/, ".$1-$2")
          .substring(0, 12);
      case "cns":
        return digits
          .replace(/^(\d{3})(\d)/, "$1.$2")
          .replace(/^(\d{3})\.(\d{4})(\d)/, "$1.$2.$3")
          .replace(/^(\d{3})\.(\d{4})\.(\d{4})(\d)/, "$1.$2.$3.$4")
          .substring(0, 18);
      case "matricula":
        return digits
          .replace(/(\d{4})(?=\d)/g, "$1 ")
          .substring(0, 9);
      default:
        return value;
    }
  };
  // Se tem register, use o padrão React Hook Form
  const registerProps =
    register && validation
      ? register(name, validation)
      : register
        ? register(name)
        : null;
  const watchedValue: string = ((useWatch({ control, name }) as PathValue<
    TFieldValues,
    typeof name
  >) || "") as string; // Forçando string para compatibilidade com input
  const [hasContent, setHasContent] = useState(false);
  useEffect(() => {
    const currentVal = value || watchedValue || "";
    setHasContent(currentVal.length > 0);
  }, [value, watchedValue]);
  const currentValue: string = value || watchedValue || ""; // Forçando string para evitar mismatches
  const hasValue =
    (currentValue && String(currentValue).length > 0) || hasContent;
  const shouldShowLabel = isFocused || hasValue;
  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    setHasContent((e.target.value || "").length > 0);
    if (onFocus) onFocus(e);
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    setHasBlurred(true);
    setHasContent((e.target.value || "").length > 0);
    if (onBlur) onBlur(e);
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    if (onlyNumbers) {
      val = val.replace(/\D/g, "");
      e.target.value = val;
    }
    // aplica máscara antes de repassar
    if (mask) {
      val = applyMask(val);
      e.target.value = val;
    }

    let isValid = true;
    if (!allowAllCharacters) {
      if (onlyLetters) {
        isValid = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]*$/.test(val);
      } else if (onlyNumbers) {
        isValid = /^[0-9]*$/.test(val.replace(/\D/g, ""));
      }
      if (!isValid) return;
    }

    if (onChange) onChange(e);
  };
  const controlKeys = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Allow common OS/browser shortcuts such as paste/copy/cut/select-all.
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (controlKeys.includes(e.key)) return;
    if (!allowAllCharacters) {
      if (onlyLetters && !/[A-Za-zÀ-ÖØ-öø-ÿ\s]/.test(e.key)) e.preventDefault();
      else if (onlyNumbers && !/[0-9]/.test(e.key)) e.preventDefault();
    }
  };
  const getErrorMessage = (): string | null => {
    // Se não existe errors ou o name não foi informado, nada a mostrar
    if (!errors || !name) return null;

    const resolveError = (parts: string[]): unknown => {
      let currentError: unknown = errors;
      for (const part of parts) {
        if (
          currentError &&
          typeof currentError === "object" &&
          part in (currentError as Record<string, unknown>)
        ) {
          currentError = (currentError as Record<string, unknown>)[part];
          continue;
        }
        return null;
      }
      return currentError;
    };

    // Caso o "name" tenha pontos (campo aninhado), quebra em partes
    const nameParts = name.split(".");
    let currentError = resolveError(nameParts);

    // Fallback para cenários em que errors já veio recortado da seção:
    // ex: errors = contact e name = contact.confirmEmail
    if (!currentError && nameParts.length > 1) {
      currentError = resolveError(nameParts.slice(1));
    }

    // Se não existe erro no campo, retorna nulo
    if (!currentError) return null;

    // Caso 2: quando é o formato do React Hook Form ({ message, type, ... })
    if (typeof currentError === "object" && currentError !== null) {
      if (
        "message" in currentError &&
        typeof (currentError as { message?: unknown }).message === "string"
      ) {
        return (currentError as { message: string }).message;
      }
      if (
        "type" in currentError &&
        (currentError as { type?: unknown }).type === "required"
      ) {
        return `${label.replace("*", "").trim()} é obrigatório`;
      }
    }

    // Se não identificou mensagem, retorna nulo
    return null;
  };
  const errorMessage = getErrorMessage();
  const hasError = !!errorMessage && (!showErrorWhenBlurredOnly || hasBlurred);
  let inputType = type;
  const numericMasks = new Set(["cpf", "cnpj", "cep", "date", "rg", "cns", "matricula"]);
  const shouldUseNumericKeyboard = onlyNumbers || (!!mask && numericMasks.has(mask));
  if (shouldUseNumericKeyboard && type === "text") {
    inputType = "tel";
  }
  const resolvedInputMode: InputHTMLAttributes<HTMLInputElement>["inputMode"] =
    shouldUseNumericKeyboard ? "numeric" : undefined;
  const resolvedPattern = onlyNumbers && !mask ? "[0-9]*" : undefined;

  const baseProps = {
    type: inputType,
    inputMode: resolvedInputMode,
    pattern: resolvedPattern,
    name,
    onFocus: handleFocus,
    onBlur: handleBlur,
    placeholder: isFocused ? placeholder : "",
    maxLength,
    readOnly,
    disabled,
    onKeyDown: handleKeyDown,
    onPaste: (e: React.ClipboardEvent<HTMLInputElement>) => {
      if (blockPaste) {
        e.preventDefault();
        return;
      }
      if (onPaste) onPaste(e);
    },
    className: `w-full h-12 border rounded-lg px-4 pt-2 pb-2 transition-colors ${hasError
      ? "border-primary-500 ring-primary-400 focus:outline-none focus:ring-1 focus:border-primary-500"
      : "border-line ring-neutral-950 focus:outline-none focus:ring-1 focus:border-neutral-950"
      } ${readOnly ? "cursor-default" : ""} hover:border-neutral-950`,
  };
  if (registerProps) {
    return (
      <div className={`relative ${className}`}>
        <input
          {...baseProps}
          {...registerProps}
          value={mask ? applyMask(currentValue) : currentValue}
          onChange={(e) => {
            handleChange(e);
            if (registerProps.onChange) registerProps.onChange(e);
          }}
          onBlur={(e) => {
            handleBlur(e);
            if (registerProps.onBlur) registerProps.onBlur(e);
          }}
        />
        <label
          className={`absolute left-4 pointer-events-none transition-all duration-200 font-normal ${shouldShowLabel
            ? `top-[-10px] text-sm bg-white px-2 rounded-lg ${hasError ? "text-primary-500" : "text-neutral-500"
            }`
            : `top-6 -translate-y-1/2 text-base ${hasError ? "text-primary-500" : "text-neutral-500"
            }`
            }`}
        >
          {label}
        </label>
        {hasError && errorMessage && (
          <p className="text-primary-500 text-sm mt-1">{errorMessage}</p>
        )}
      </div>
    );
  }
  return (
    <div className={`relative ${className}`}>
      <input
        {...baseProps}
        value={mask ? applyMask(currentValue) : currentValue}
        onChange={handleChange}
      />
      <label
        className={`absolute left-4 pointer-events-none transition-all duration-200 font-normal ${shouldShowLabel
          ? `top-[-8px] text-sm bg-white px-2 ${hasError ? "text-primary-500" : "text-neutral-500"
          }`
          : `top-1/2 -translate-y-1/2 text-base ${hasError ? "text-primary-500" : "text-neutral-500"
          }`
          }`}
      >
        {label}
      </label>
      {hasError && errorMessage && (
        <p className="text-primary-500 text-sm mt-1">{errorMessage}</p>
      )}
    </div>
  );
}
