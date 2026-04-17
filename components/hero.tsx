import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Nav } from "./nav";

export function Hero() {
  return (
    <section className="hero-sky relative overflow-hidden">
      <Nav />

      {/* Atmospheric layers */}
      <div className="hero-stars" aria-hidden="true" />
      <div
        className="hero-halo motion-safe:animate-[aurora_12s_ease-in-out_infinite]"
        aria-hidden="true"
      />
      <div className="hero-planet" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6 pt-44 pb-72 text-center md:px-14 md:pt-48 md:pb-80">
        {/* Eyebrow */}
        <div className="mb-8 flex items-center gap-2.5">
          <span
            className="h-px w-8 bg-primary"
            aria-hidden="true"
          />
          <span className="text-[11px] font-medium tracking-[0.2em] text-fg-inverse">
            EST. 2024 — LIMA, PERÚ
          </span>
          <span
            className="h-px w-8 bg-primary"
            aria-hidden="true"
          />
        </div>

        {/* Headline */}
        <h1 className="serif max-w-5xl text-5xl font-normal leading-[1.02] tracking-[-0.03em] text-fg-inverse sm:text-6xl md:text-7xl lg:text-[96px]">
          Automatizamos lo que
          <br />
          hoy te toma{" "}
          <span className="relative inline-block italic text-primary">
            horas.
            <span
              className="absolute inset-x-0 -bottom-1 h-1 bg-primary"
              aria-hidden="true"
            />
          </span>
        </h1>

        {/* Subcopy */}
        <p className="mt-10 max-w-[640px] text-base leading-relaxed text-[#b8c4d8] md:text-lg">
          Somos un estudio peruano que construye software y agentes de IA para
          empresas que quieren dejar de perder horas en procesos manuales,
          repetitivos o ineficientes.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="https://calendly.com/lenesrenzoalberto/senelstudio-meeting"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-pill bg-primary px-6 py-3.5 text-sm font-medium text-fg-inverse transition-colors hover:bg-primary-hover"
          >
            Agenda una reunión
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="#servicios"
            className="group flex items-center gap-2 rounded-pill border border-white/30 bg-transparent px-6 py-3.5 text-sm font-medium text-fg-inverse transition-colors hover:border-white/60 hover:bg-white/5"
          >
            Ver servicios
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Tagline italic */}
        <p className="serif mt-10 italic text-[#b8c4d8]">
          No vendemos tecnología. Vendemos tiempo ganado.
        </p>
      </div>

      {/* Bottom meta row */}
      <div className="absolute inset-x-0 bottom-6 z-10 flex items-center justify-between px-6 text-[11px] font-medium tracking-[0.15em] text-[#b8c4d8] md:px-14">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-primary motion-safe:animate-[breathe_2s_ease-in-out_infinite]" />
          <span>DISPONIBLES PARA NUEVOS PROYECTOS</span>
        </div>
        <span className="hidden sm:block">↓ DESLIZA</span>
        <span>01 / 05</span>
      </div>
    </section>
  );
}
