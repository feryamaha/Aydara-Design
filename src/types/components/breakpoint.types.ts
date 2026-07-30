export interface BreakpointRange {
  min?: number;
  max?: number;
}

export interface BreakpointConfig {
  mobile?: BreakpointRange;
  tablet?: BreakpointRange;
  desktop?: BreakpointRange;
}

export type BreakpointName = "mobile" | "tablet" | "desktop";

export interface BreakpointState {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  currentBreakpoint: BreakpointName;
}
