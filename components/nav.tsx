"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Nosotros", href: "#nosotros" },
];

export function Nav() {
  return (
    <nav className="absolute inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 md:px-14 md:py-6">
      <Link href="/" aria-label="SenelStudio — inicio" className="relative">
        <Image
          src="/logo-senelstudio-reverse.png"
          alt="SenelStudio"
          width={690}
          height={237}
          priority
          className="h-9 w-auto md:h-10"
        />
      </Link>

      <ul className="hidden items-center gap-10 md:flex">
        {LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm font-medium text-fg-inverse/90 transition-colors hover:text-fg-inverse"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href="#contacto"
        className="group flex items-center gap-2 rounded-pill bg-primary px-5 py-3 text-sm font-medium text-fg-inverse transition-colors hover:bg-primary-hover"
      >
        Conversemos
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </nav>
  );
}
