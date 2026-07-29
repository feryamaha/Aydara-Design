import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { uiStrings } from "@/data/ui-strings";

export default function NotFound() {
  return (
    <section className="bg-base py-section-sm @tablet:py-section">
      <Container>
        <div className="flex max-w-prose flex-col gap-8">
          <span className="TypographyIndex">404</span>
          <h1 className="TypographyH1">{uiStrings.notFound.title}</h1>
          <p className="TypographyLead">{uiStrings.notFound.body}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Button href={uiStrings.notFound.primary.href} variant="primary" size="lg">
              {uiStrings.notFound.primary.label}
            </Button>
            <Link
              href={uiStrings.notFound.secondary.href}
              className="text-sm font-medium text-ink2 underline underline-offset-4 transition-colors hover:text-ink"
            >
              {uiStrings.notFound.secondary.label}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
