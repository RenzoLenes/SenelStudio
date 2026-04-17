import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";

export function FinalCta() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-bg-dark px-6 py-32 text-fg-inverse md:px-14 md:py-40"
    >
      <div className="flex flex-col items-center gap-12 text-center">
        <div className="flex items-center gap-2.5">
          <span
            className="h-px w-8 bg-primary"
            aria-hidden="true"
          />
          <span className="text-[11px] font-semibold tracking-[0.2em]">
            EMPECEMOS
          </span>
          <span
            className="h-px w-8 bg-primary"
            aria-hidden="true"
          />
        </div>

        <h2 className="serif max-w-4xl text-5xl font-normal leading-[1.02] tracking-[-0.03em] md:text-6xl lg:text-7xl xl:text-[96px]">
          ¿Qué es lo que tu
          <br />
          equipo sigue haciendo{" "}
          <span className="relative inline-block italic text-primary">
            a mano?
            <span
              className="absolute inset-x-0 -bottom-1 h-1 bg-primary"
              aria-hidden="true"
            />
          </span>
        </h2>

        <p className="max-w-[640px] text-base leading-relaxed text-[#b8b8b8] md:text-lg">
          Agenda una llamada de 45 minutos. Sin compromiso, sin vendedor, sin
          jerga. Solo tú contándonos qué proceso te duele — y nosotros
          diciéndote honestamente si podemos resolverlo o no.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="https://calendly.com/lenesrenzoalberto/senelstudio-meeting"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-pill bg-primary px-8 py-4 font-medium transition-colors hover:bg-primary-hover"
          >
            Agenda una reunión
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 rounded-pill border border-white/20 px-8 py-4 font-medium transition-colors hover:border-white/40 hover:bg-white/5"
          >
            Escríbenos por WhatsApp
            <MessageCircle className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
