/** Barrel unico da camada de hooks (Arquitetura-pastas-arquivos.md). */

export {
  useSectionReveal,
  type SectionRevealResult,
} from "./shared/useSectionReveal.hook";
export { useMagnetic, type MagneticHandlers } from "./shared/useMagnetic.hook";
export { useHeaderScroll } from "./shared/useHeaderScroll.hook";
export { useBreakpoint } from "./shared/useBreakpoint.hook";
export { useHasMounted } from "./shared/useHasMounted.hook";
export { useFaq, type FaqControl } from "./PageHome/useFaq.hook";
export {
  useContactForm,
  type ContactFormControl,
  type ContactStatus,
} from "./PageContato/useContactForm.hook";
