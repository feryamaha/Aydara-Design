import { useState } from "react";

export function useHasMounted() {
  const [hasMounted] = useState(true);

  return hasMounted;
}
