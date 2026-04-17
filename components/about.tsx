const STATS = [
  {
    value: "2+",
    label:
      "Años construyendo software y agentes de IA para empresas peruanas.",
  },
  {
    value: "100%",
    label: "Del código entregado, documentado y tuyo. Sin caja negra.",
  },
  {
    value: "14 días",
    label: "Promedio para un prototipo funcional. No slides, producto real.",
  },
];

export function About() {
  return (
    <section
      id="nosotros"
      className="flex flex-col items-center gap-16 bg-bg px-6 py-24 md:px-14 md:py-32"
    >
      <SectionLabel number="02" label="SOBRE SENELSTUDIO" />

      <h2 className="serif max-w-3xl text-center text-4xl font-normal leading-[1.05] tracking-[-0.03em] text-fg md:text-5xl lg:text-6xl">
        Construido en Lima.
        <br />
        Pensado para Perú.
      </h2>

      <div className="grid w-full max-w-6xl grid-cols-1 gap-12 md:grid-cols-3 md:divide-x md:divide-border-subtle md:gap-0">
        {STATS.map((stat, i) => (
          <div
            key={stat.value}
            className={`flex flex-col items-start gap-3 ${
              i === 0 ? "md:pr-10" : i === 2 ? "md:pl-10" : "md:px-10"
            }`}
          >
            <span className="serif text-6xl font-light leading-none tracking-[-0.03em] text-fg md:text-7xl lg:text-8xl">
              {stat.value}
            </span>
            <span
              className="block h-0.5 w-10 bg-primary"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-fg-muted">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <p className="max-w-[780px] text-center text-base leading-relaxed text-fg md:text-lg">
        Somos un estudio pequeño y humano. Dos años construyendo productos
        propios y soluciones a medida para empresas que quieren dejar de hacer a
        mano lo que una máquina puede hacer mejor. Sin vendedores, sin jerga
        técnica: hablas directo con quienes van a escribir el código.
      </p>
    </section>
  );
}

export function SectionLabel({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="h-px w-8 bg-primary" aria-hidden="true" />
      <span className="text-[11px] font-medium tracking-[0.2em] text-fg">
        {number} / {label}
      </span>
    </div>
  );
}
