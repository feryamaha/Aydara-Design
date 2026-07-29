import { useState, useEffect } from 'react';

/**
 * Hook reutilizável para responsive control unificado
 * Baseado em: useSectionPlansLogic, useMediaQuery
 *
 * Fornece media queries padronizadas com resize listener e cleanup
 * Preserva todos os comportamentos de breakpoints conforme padrões React
 */

interface ResponsiveBreakpoint {
  mobile?: number;
  tablet?: number;
  desktop?: number;
  custom?: string;
}

interface UseResponsiveControlOptions extends ResponsiveBreakpoint {
  defaultMatches?: boolean;
}

export const useResponsiveControl = ({
  mobile = 768,
  tablet = 1024,
  desktop = 1440,
  custom,
  defaultMatches = false
}: UseResponsiveControlOptions = {}) => {
  const query = custom || `(min-width: ${desktop}px)`;

  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return defaultMatches;
    return window.matchMedia(query).matches;
  });
  const [isMobile, setIsMobile] = useState(defaultMatches);
  const [isTablet, setIsTablet] = useState(defaultMatches);
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined') return defaultMatches;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const media = window.matchMedia(query);
    const syncCurrentState = () => {
      setMatches(media.matches);
      setIsDesktop(media.matches);
    };

    // Important for hydration: ensure state is corrected on first client mount,
    // not only after a resize/media change event.
    syncCurrentState();

    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
      setIsDesktop(event.matches);
    };

    media.addEventListener('change', listener);

    // Cleanup function
    return () => media.removeEventListener('change', listener);
  }, [query]);

  // Additional responsive states
  useEffect(() => {
    const checkMobile = () => {
      const mobileMedia = window.matchMedia(`(max-width: ${mobile}px)`);
      setIsMobile(mobileMedia.matches);
    };

    const checkTablet = () => {
      const tabletMedia = window.matchMedia(`(min-width: ${mobile}px) and (max-width: ${tablet}px)`);
      setIsTablet(tabletMedia.matches);
    };

    checkMobile();
    checkTablet();

    window.addEventListener('resize', checkMobile);
    window.addEventListener('resize', checkTablet);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('resize', checkTablet);
    };
  }, [mobile, tablet]);

  return {
    matches,
    isMobile,
    isTablet,
    isDesktop,
  };
};
