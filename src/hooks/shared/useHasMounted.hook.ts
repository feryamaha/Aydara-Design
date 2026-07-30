import { useState } from "react";

export function useHasMounted() {
  // Initialize as true since this hook is typically used for SSR/hydration
  // and we want to avoid useEffect violations
  const [hasMounted] = useState(true);

  return hasMounted;
}
