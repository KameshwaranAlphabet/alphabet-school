
import * as React from "react"

const MOBILE_BREAKPOINT = 768 

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    // This check ensures window is defined, making the code SSR-safe
    if (typeof window === 'undefined') {
      return;
    }

    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }

    mql.addEventListener("change", onChange)
    // Set initial value
    onChange();

    return () => mql.removeEventListener("change", onChange)
  }, [])

  return isMobile
}
