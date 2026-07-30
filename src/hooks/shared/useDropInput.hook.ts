import { useEffect, useRef, useState, useMemo } from "react";
import { getErrorMessage } from "@/utils/react-hook-form-error-message.helpers";
import type { DropInputOption } from "@/types/components/drop-input.types";
import type {
    Control,
    FieldErrors,
    FieldValues,
    Path,
    UseFormRegister,
    UseFormSetValue,
} from "react-hook-form";
import { useFormContext, useWatch } from "react-hook-form";

export function useDropInput<TFieldValues extends FieldValues = FieldValues>(params: {
    label: string;
    name: Path<TFieldValues>;
    placeholder: string;
    options: DropInputOption[];
    register?: UseFormRegister<TFieldValues>;
    errors?: FieldErrors<TFieldValues>;
    control?: Control<TFieldValues>;
    setValue?: UseFormSetValue<TFieldValues>;
    disabled: boolean;
    value?: string;
    onChange?: (value: string) => void;
}) {
    const {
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
    } = params;
    const safeOptions = useMemo(() => options ?? [], [options]);

    const [isOpen, setIsOpen] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const dropdownListRef = useRef<HTMLDivElement>(null);

    let formContext;
    try {
        formContext = useFormContext<TFieldValues>();
    } catch {
        formContext = null;
    }

    const contextControl = formContext?.control;
    const effectiveControl = control ?? contextControl;
    const effectiveSetValue = setValue;
    const effectiveRegister = register;

    const watchedValue = effectiveControl ? useWatch({
        control: effectiveControl as unknown as Control<FieldValues>,
        name: name as string,
        defaultValue: value ?? "",
    }) as string | undefined : undefined;

    // Derivar localValue com fallback para value prop
    const localValue = watchedValue ?? value ?? "";

    // Estados para funcionalidade híbrida
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [isTyping, setIsTyping] = useState(false);

    // Derivar inputValue inicial durante o render
    const selectedOptionForInput = safeOptions.find((opt) => opt.value === localValue);
    const derivedInputValue = selectedOptionForInput?.label || "";

    const [inputValue, setInputValue] = useState(derivedInputValue);
    const registerProps = effectiveRegister ? effectiveRegister(name) : null;

    // currentValue funciona para ambos casos: com control (via setValue) ou sem control (via localValue)
    const currentValue = localValue;
    const selectedOption = safeOptions.find((opt) => opt.value === currentValue);

    // Lógica de filtragem para funcionalidade híbrida
    const filteredOptions = useMemo(() => {
        if (!isTyping) return safeOptions;
        if (!inputValue.trim()) return safeOptions;
        return safeOptions.filter(option =>
            option.label.toLowerCase().includes(inputValue.toLowerCase())
        );
    }, [safeOptions, inputValue, isTyping]);

    // Verificar correspondência exata
    const hasExactMatch = useMemo(() => {
        if (!inputValue.trim()) return false;
        return safeOptions.some(option =>
            option.label.toLowerCase() === inputValue.toLowerCase()
        );
    }, [safeOptions, inputValue]);

    // Obter opção destacada
    const highlightedOption = highlightedIndex >= 0 && highlightedIndex < filteredOptions.length
        ? filteredOptions[highlightedIndex]
        : null;

    const displayValue = isTyping ? inputValue : (selectedOption?.label || inputValue || localValue || placeholder);
    const hasValue = !!currentValue || !!inputValue;
    const shouldShowLabel = isFocused || hasValue || isOpen;

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
                setIsFocused(false);
                setIsTyping(false);
                setHighlightedIndex(-1);
            }
        }

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    const handleSelect = (optionValue: string) => {
        if (effectiveSetValue) {
            effectiveSetValue(name, optionValue as TFieldValues[typeof name], {
                shouldValidate: true,
                shouldDirty: true,
                shouldTouch: true,
            });
        } else {
            if (onChange) onChange(optionValue);
        }

        const selectedOption = safeOptions.find((opt) => opt.value === optionValue);
        setInputValue(selectedOption?.label || "");

        setIsOpen(false);
        setIsFocused(false);
        setIsTyping(false);
        setHighlightedIndex(-1);
    };

    const handleToggle = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
            setIsFocused(!isOpen);
            if (!isOpen) {
                setHighlightedIndex(-1);
            }
        }
    };

    const handleFocus = () => {
        if (disabled) return;

        setIsOpen(true);
        setIsFocused(true);
        setIsTyping(true);
        setHighlightedIndex(-1);
        setInputValue('');
    };

    const handleInputChange = (value: string) => {
        setInputValue(value);
        setIsTyping(true);
        if (!isOpen && value.trim()) {
            setIsOpen(true);
        }
        setHighlightedIndex(-1);
    };

    useEffect(() => {
        if (highlightedIndex >= 0 && dropdownListRef.current) {
            const highlightedElement = dropdownListRef.current.children[highlightedIndex] as HTMLElement;
            if (highlightedElement) {
                highlightedElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
    }, [highlightedIndex]);

    const handleKeyDown = (event: React.KeyboardEvent) => {
        if (!isOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
            setIsOpen(true);
            setHighlightedIndex(0);
            event.preventDefault();
            return;
        }

        if (!isOpen) return;

        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                setHighlightedIndex(prev => {
                    const next = prev + 1;
                    return next >= filteredOptions.length ? 0 : next;
                });
                break;

            case 'ArrowUp':
                event.preventDefault();
                setHighlightedIndex(prev => {
                    const next = prev - 1;
                    return next < 0 ? filteredOptions.length - 1 : next;
                });
                break;

            case 'Enter':
                event.preventDefault();
                if (highlightedOption) {
                    handleSelect(highlightedOption.value);
                } else if (hasExactMatch) {
                    const exactMatch = options.find(option =>
                        option.label.toLowerCase() === inputValue.toLowerCase()
                    );
                    if (exactMatch) {
                        handleSelect(exactMatch.value);
                    }
                }
                break;

            case 'Escape':
                event.preventDefault();
                setIsOpen(false);
                setIsTyping(false);
                setHighlightedIndex(-1);
                break;
        }
    };

    const errorMessage = getErrorMessage({
        errors,
        name: name as string,
        label,
    });

    const hasError = !!errorMessage;

    return {
        isOpen,
        setIsOpen,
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
    };
}
