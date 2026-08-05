"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { uiStrings } from "@/data";
import { useMagnetic } from "@/hooks/shared/useMagnetic.hook";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const magnetic = useMagnetic<HTMLButtonElement>();
  useEffect(() => {
    console.error(
      JSON.stringify({
        event: "app.erro_renderizacao",
        digest: error.digest ?? null,
      })
    );
  }, [error]);

  return (
    <Container as="section" className="pb-[120px] pt-[120px]">
      <div className="flex max-w-[64ch] flex-col gap-6">
        <span className="font-mono text-[14px] text-primary-500">500</span>
        <h1 className="text-fluid-section font-bold text-ink">
          {uiStrings.serverError.title}
        </h1>
        <p className="text-[18px] leading-[1.5] text-ink2">
          {uiStrings.serverError.body}
        </p>

        <div className="mt-2">
          <Button
            variant="pill"
            size="default"
            onClick={reset}
            className="px-7 py-4 text-[15px] transition-transform duration-150"
            onMouseMove={magnetic.onMouseMove}
            onMouseLeave={magnetic.onMouseLeave}
          >
            {uiStrings.serverError.retry}
          </Button>
        </div>
      </div>
    </Container>
  );
}
