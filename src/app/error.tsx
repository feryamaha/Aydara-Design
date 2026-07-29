"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { uiStrings } from "@/data/ui-strings";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(
      JSON.stringify({
        event: "app.erro_renderizacao",
        digest: error.digest ?? null,
        message: error.message,
      })
    );
  }, [error]);

  return (
    <section className="bg-base py-section-sm @tablet:py-section">
      <Container>
        <div className="flex max-w-prose flex-col gap-8">
          <span className="TypographyIndex">500</span>
          <h1 className="TypographyH1">{uiStrings.serverError.title}</h1>
          <p className="TypographyLead">{uiStrings.serverError.body}</p>
          <div>
            <Button variant="primary" size="lg" onClick={reset}>
              {uiStrings.serverError.retry}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
