"use client"
import type { FieldValues } from "react-hook-form";
import { Icon } from "@/scripts/Icon";
import type { DropInputProps } from "@/types/components/drop-input.types";
import { useDropInput } from "@/hooks/shared/useDropInput.hook";

export function DropInput<TFieldValues extends FieldValues = FieldValues>({
  label,
  name,
  placeholder = "",
  options,
  register,
  errors,
  control,
  setValue,
  className = "",
  triggerClassName = "",
  size = "sm",
  disabled = false,
  value,
  onChange,
}: DropInputProps<TFieldValues>) {
  const hasLabel = label.trim().length > 0;
  const {
    isOpen,
    dropdownRef,
    dropdownListRef,
    registerProps,
    currentValue,
    displayValue,
    hasValue,
    shouldShowLabel,
    handleSelect,
    handleToggle,
    errorMessage,
    hasError,
    inputValue,
    filteredOptions,
    highlightedIndex,
    hasExactMatch,
    highlightedOption,
    isTyping,
    handleInputChange,
    handleKeyDown,
    handleFocus,
  } = useDropInput<TFieldValues>({
    label,
    name,
    placeholder,
    options,
    register,
    errors,
    control,
    setValue,
    disabled,
    value,
    onChange,
  });

  const sizeClass = size === "sm" ? "h-[32px]" : size === "md" ? "h-[36px]" : "h-12";

  return (
    <div className={`relative ${className}`} ref={dropdownRef}
    >
      {/* Input hidden para RHF */}
      {registerProps && (
        <input type="hidden" {...registerProps} value={currentValue || ""} />
      )}

      {/* Campo visual (agora é um input editável) */}
      <input
        type="text"
        value={displayValue}
        onChange={(e) => handleInputChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        disabled={disabled}
        placeholder={placeholder}
        className={`w-full ${sizeClass} px-3 py-2 flex items-center gap-[8px] text-sm font-medium rounded-md border border-stroke-100 transition-colors focus:outline-none ${disabled ? "bg-neutral-50 text-neutral-500 cursor-not-allowed hover:bg-neutral-50" : "bg-white text-neutral-700 hover:bg-neutral-50"} ${triggerClassName ?? ""} ${className}`}
      />

      {/* Ícone da seta (posicionado absolutamente) */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
        <Icon
          name="iconArrow2Down"
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </div>

      {/* Floating Label */}
      {hasLabel && (
        <label
          className={`absolute left-6 pointer-events-none transition-all duration-200 font-normal pb-2 -z-1 ${shouldShowLabel
            ? `top-[-12px] text-sm bg-white px-2 rounded-lg ${hasError ? "text-accent-default" : "text-secondary-500"
            }`
            : `top-6 -translate-y-1/2 text-base ${hasError ? "text-accent-default" : "text-secondary-500"
            }`
            }`}
        >
          {label}
        </label>
      )}

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white rounded-lg border border-stroke-100 shadow-[0_1px_2px_0_rgba(0,0,0,0.08),0_1px_2px_0_rgba(25,25,25,0.08)] max-h-[240px] overflow-y-auto">
          <div ref={dropdownListRef} className="p-[4px] flex flex-col gap-[4px]">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelect(option.value)}
                  className={`w-full text-left flex items-center gap-[8px] p-[6px_8px] transition-colors TypographyPinter16w500g900 hover:text-accent-default hover:bg-primary-25 rounded-lg ${highlightedIndex === index
                    ? "bg-primary-25 text-accent-default"
                    : currentValue === option.value
                      ? "bg-primary-25 text-accent-default"
                      : ""
                    }`}
                >
                  {option.label}
                </button>
              ))
            ) : (
              <div className="w-full text-left flex items-center p-[6px_8px] text-secondary-400 TypographyPinter16w500g900">
                Nenhuma opção encontrada
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mensagem de erro */}
      {hasError && errorMessage && (
        <p className="text-accent-default text-sm mt-1">{errorMessage}</p>
      )}
    </div>
  );
}
