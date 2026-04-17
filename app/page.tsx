import { About } from "@/components/about";
import { AgentesIA } from "@/components/agentes-ia";
import { CuentaClara } from "@/components/cuenta-clara";
import { FinalCta } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Proceso } from "@/components/proceso";
import { Reveal } from "@/components/reveal";
import { SoftwareMedida } from "@/components/software-medida";
import { TrustBar } from "@/components/trust-bar";

export default function Page() {
  return (
    <main>
      <Hero />
      <Reveal>
        <About />
      </Reveal>
      <Reveal>
        <Proceso />
      </Reveal>
      <TrustBar />
      <Reveal>
        <SoftwareMedida />
      </Reveal>
      <Reveal>
        <AgentesIA />
      </Reveal>
      <FinalCta />
      <Footer />
    </main>
  );
}
