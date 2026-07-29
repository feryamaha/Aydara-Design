import { useState, useCallback } from 'react';

/**
 * Hook reutilizável para accordion control unificado
 * Baseado em: useSectionDiscoverLogic, useAccordion
 *
 * Fornece controle de accordion padronizado com activeIndex e queueMicrotask
 * Preserva todos os comportamentos de queueMicrotask conforme padrões React
 */

interface UseAccordionControlOptions {
  initialIndex?: number;
  allowMultiple?: boolean;
  onChange?: (index: number | number[]) => void;
}

export const useAccordionControl = ({
  initialIndex = 0,
  allowMultiple = false,
  onChange
}: UseAccordionControlOptions = {}) => {
  const [activeIndex, setActiveIndex] = useState<number | number[]>(initialIndex);

  const updateActiveIndex = useCallback((index: number | number[]) => {
    if (allowMultiple) {
      const newIndex = Array.isArray(index) ? index : [index];
      setActiveIndex(newIndex);
      onChange?.(newIndex);
    } else {
      const singleIndex = Array.isArray(index) ? index[0] : index;
      setActiveIndex(singleIndex);
      onChange?.(singleIndex);
    }
  }, [allowMultiple, onChange]);

  const handleValueChange = useCallback((value: string | string[]) => {
    if (value) {
      const v = Array.isArray(value) ? (value[0] ?? '') : value;
      const index = parseInt(v.split('-')[1], 10) - 1;

      // Use queueMicrotask to ensure state updates are batched
      queueMicrotask(() => {
        updateActiveIndex(index);
      });
    }
  }, [updateActiveIndex]);

  const toggleItem = useCallback((index: number) => {
    if (allowMultiple) {
      const currentIndices = Array.isArray(activeIndex) ? activeIndex : [activeIndex];
      const isActive = currentIndices.includes(index);

      if (isActive) {
        const newIndices = currentIndices.filter(i => i !== index);
        setActiveIndex(newIndices);
        onChange?.(newIndices);
      } else {
        const newIndices = [...currentIndices, index];
        setActiveIndex(newIndices);
        onChange?.(newIndices);
      }
    } else {
      const isActive = activeIndex === index;
      const newIndex = isActive ? -1 : index;
      setActiveIndex(newIndex);
      onChange?.(newIndex);
    }
  }, [activeIndex, allowMultiple, onChange]);

  return {
    activeIndex,
    setActiveIndex: updateActiveIndex,
    handleValueChange,
    toggleItem,
  };
};
