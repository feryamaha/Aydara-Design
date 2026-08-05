import { Engagement } from "@/components/PageHome/Engagement";
import { Faq } from "@/components/PageHome/Faq";
import { FinalCta } from "@/components/PageHome/FinalCta";
import { Hero } from "@/components/PageHome/Hero";
import { Problem } from "@/components/PageHome/Problem";
import { Services } from "@/components/PageHome/Services";
import { WhyAydara } from "@/components/PageHome/WhyAydara";

/**
 * Rota fina: monta as secoes na ordem do prototipo.
 *
 * A dobra "O que vai junto, sempre" (`TechnicalMethod`) foi **removida em 05/08/2026 por
 * ordem literal do Fernando**, junto com o componente e o arquivo de dados dela.
 *
 * Ritmo de fundo, respeitando o limite de dois fundos por pagina com respiro entre eles
 * (SPEC_002 R8):
 *   base (Hero, Services) -> surface (WhyAydara) -> black (Problem)
 *   -> base (Engagement) -> base (Faq) -> ink (FinalCta)
 */

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <WhyAydara />
      <Problem />
      <Engagement />
      <Faq />
      <FinalCta />
    </>
  );
}
