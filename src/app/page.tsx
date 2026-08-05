import { Engagement } from "@/components/PageHome/Engagement";
import { Faq } from "@/components/PageHome/Faq";
import { FinalCta } from "@/components/PageHome/FinalCta";
import { Hero } from "@/components/PageHome/Hero";
import { Problem } from "@/components/PageHome/Problem";
import { Services } from "@/components/PageHome/Services";
import { WhyAydara } from "@/components/PageHome/WhyAydara";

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
