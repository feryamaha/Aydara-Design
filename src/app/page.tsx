import { Engagement } from "@/components/PageHome/Engagement";
import { Faq } from "@/components/PageHome/Faq";
import { FinalCta } from "@/components/PageHome/FinalCta";
import { Hero } from "@/components/PageHome/Hero";
import { Problem } from "@/components/PageHome/Problem";
import { Services } from "@/components/PageHome/Services";
import { TechnicalMethod } from "@/components/PageHome/TechnicalMethod";
import { WhyAydara } from "@/components/PageHome/WhyAydara";

/**
 * Rota fina: monta as oito secoes na ordem do prototipo.
 *
 * Ritmo de fundo, respeitando o limite de dois fundos por pagina com respiro entre eles
 * (SPEC_002 R8):
 *   base (Hero, Services) -> surface (WhyAydara) -> black (Problem)
 *   -> base (Engagement) -> surface (TechnicalMethod) -> base (Faq) -> ink (FinalCta)
 */

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <WhyAydara />
      <Problem />
      <Engagement />
      <TechnicalMethod />
      <Faq />
      <FinalCta />
    </>
  );
}
