import { useState, useCallback, useEffect } from 'react';

/**
 * Hook reutilizável para modal control unificado
 * Baseado em: useSectionPlansLogic, useHomePlansLogic, useModalProcedimentosLogic
 *
 * Fornece controle de modal padronizado com scroll lock e state management
 * Preserva todos os comportamentos de scroll lock conforme padrões React
 */

interface UseModalControlOptions {
  initialOpen?: boolean;
  enableScrollLock?: boolean;
}

export const useModalControl = ({
  initialOpen = false,
  enableScrollLock = true
}: UseModalControlOptions = {}) => {
  const [isOpen, setIsOpen] = useState(initialOpen);

  const openModal = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggleModal = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  // Scroll lock effect
  useEffect(() => {
    if (!enableScrollLock) return;

    if (isOpen) {
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = 'hidden';

      return () => {
        document.body.style.overflow = originalStyle;
      };
    } else {
      document.body.style.overflow = 'auto';

      return () => {
        document.body.style.overflow = 'auto';
      };
    }
  }, [isOpen, enableScrollLock]);

  return {
    isOpen,
    openModal,
    closeModal,
    toggleModal,
    setIsOpen,
  };
};
