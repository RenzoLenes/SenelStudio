import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github, Instagram, Linkedin } from "lucide-react";

const COLS: {
  title: string;
  links: { label: string; href: string }[];
}[] = [
    {
      title: "ESTUDIO",
      links: [
        { label: "Nosotros", href: "#nosotros" },
        { label: "Proceso", href: "#proceso" },
        { label: "Contacto", href: "#contacto" },
      ],
    },
    {
      title: "SOLUCIONES",
      links: [
        { label: "Software a medida", href: "#servicios" },
        { label: "Agentes IA", href: "#agentes-ia" },
      ],
    },
    {
      title: "EXPERTISE",
      links: [
        { label: "Automatización", href: "#servicios" },
        { label: "Integraciones", href: "#servicios" },
        { label: "Dashboards", href: "#servicios" },
        { label: "Chatbots", href: "#agentes-ia" },
      ],
    },
    {
      title: "CONTACTO",
      links: [
        { label: "contacto@senelstudio.com", href: "mailto:contacto@senelstudio.com" },
        { label: "Lima, Perú", href: "#" },
      ],
    },
  ];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-bg-dark px-6 pb-8 pt-24 text-fg-inverse md:px-14 md:pt-32">
      {/* Top: Big CTA */}
      <div className="flex flex-col gap-10 pb-24">
        <div className="flex items-center gap-2.5">
          <span
            className="h-px w-8 bg-primary"
            aria-hidden="true"
          />
          <span className="text-[11px] font-semibold tracking-[0.2em]">
            ¿HABLAMOS?
          </span>
        </div>
        <h2 className="serif text-5xl font-normal leading-[1.02] tracking-[-0.03em] md:text-6xl lg:text-7xl">
          Empieza tu próximo
          <br />
          proyecto con{" "}
          <span className="relative inline-block italic text-primary">
            nosotros.
            <span
              className="absolute inset-x-0 -bottom-1 h-1 bg-primary"
              aria-hidden="true"
            />
          </span>
        </h2>
        <Link
          href="mailto:contacto@senelstudio.com"
          className="group flex items-center gap-4 pt-4"
        >
          <span className="text-2xl font-medium tracking-tight md:text-3xl">
            contacto@senelstudio.com
          </span>
          <span className="flex size-12 items-center justify-center rounded-pill border border-white/20 bg-white/5 transition-colors group-hover:border-white/40 group-hover:bg-white/10 md:size-14">
            <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </Link>
      </div>

      {/* Middle: Logo + cols */}
      <div className="grid grid-cols-1 gap-12 border-t border-border-dark pt-12 md:grid-cols-[1.5fr_2fr]">
        <div className="flex flex-col gap-5">
          <Image
            src="/logo-senelstudio-reverse.png"
            alt="SenelStudio"
            width={690}
            height={237}
            className="h-14 w-auto self-start md:h-16"
          />
          <p className="max-w-xs text-sm leading-relaxed text-[#8a8a8a]">
            Estudio de software e IA. Lima, Perú. Construyendo para empresas
            peruanas que quieren dejar de hacer a mano lo que puede
            automatizarse.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {COLS.map((col) => (
            <div key={col.title} className="flex flex-col gap-3.5">
              <span className="text-[11px] font-semibold tracking-[0.15em] text-[#8a8a8a]">
                {col.title}
              </span>
              {col.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-fg-inverse transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom: Legal + socials */}
      <div className="mt-12 flex flex-col gap-6 border-t border-border-dark pt-6 md:flex-row md:items-center md:justify-between">
        <p className="text-xs text-[#8a8a8a]">
          © 2026 SenelStudio. Hecho en Lima, con café y cero jerga.
        </p>
        {/*           <div className="flex items-center gap-3">
            <SocialIcon href="#" label="LinkedIn" Icon={Linkedin} />
            <SocialIcon href="#" label="Instagram" Icon={Instagram} />
            <SocialIcon href="#" label="GitHub" Icon={Github} />
          </div> */}
        <div className="flex items-center gap-7 text-xs text-[#8a8a8a]">
          <Link href="#">Privacidad</Link>
          <Link href="#">Términos</Link>
          <span>Made in Lima 🇵🇪</span>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  Icon,
}: {
  href: string;
  label: string;
  Icon: typeof Linkedin;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex size-9 items-center justify-center rounded-pill border border-white/10 bg-white/5 transition-colors hover:border-white/25 hover:bg-white/10"
    >
      <Icon className="size-4 text-fg-inverse" strokeWidth={1.75} />
    </Link>
  );
}
