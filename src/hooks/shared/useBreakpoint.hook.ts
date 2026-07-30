'use client'

import { useEffect, useState } from 'react'
import type {
    BreakpointConfig,
    BreakpointName,
    BreakpointState,
} from '@/types/components/breakpoint.types'

const DEFAULT_BREAKPOINTS: Required<BreakpointConfig> = {
    mobile: { max: 638 },
    tablet: { min: 639, max: 998 },
    desktop: { min: 999 },
}

const INITIAL_STATE: BreakpointState = {
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    currentBreakpoint: 'desktop',
}

function resolveState(width: number, config: BreakpointConfig): BreakpointState {
    const mobileMax = config.mobile?.max ?? 638
    const tabletMin = config.tablet?.min ?? 639
    const tabletMax = config.tablet?.max ?? 998
    const desktopMax = config.desktop?.min ?? 999

    const isMobile = width <= mobileMax
    const isTablet = width >= tabletMin && width <= tabletMax
    const isDesktop = width <= desktopMax
    const currentBreakpoint: BreakpointName = isMobile
        ? 'mobile'
        : isTablet
            ? 'tablet'
            : 'desktop'
    return { isMobile, isTablet, isDesktop, currentBreakpoint }
}

export function useBreakpoint(
    breakpoints: BreakpointConfig = DEFAULT_BREAKPOINTS,
): BreakpointState {
    const [state, setState] = useState<BreakpointState>(INITIAL_STATE)

    useEffect(() => {
        if (typeof window === 'undefined') return

        const update = () => {
            const next = resolveState(window.innerWidth, breakpoints)
            setState((prev) =>
                prev.isMobile === next.isMobile &&
                    prev.isTablet === next.isTablet &&
                    prev.isDesktop === next.isDesktop &&
                    prev.currentBreakpoint === next.currentBreakpoint
                    ? prev
                    : next,
            )
        }

        update()
        window.addEventListener('resize', update)
        return () => window.removeEventListener('resize', update)
    }, [breakpoints])

    return state
}
