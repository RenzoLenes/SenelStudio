const STEPS = [
  {
    num: "01",
    title: "Conversamos",
    desc: "Una llamada de 45 min. Nos cuentas qué proceso te duele. Salimos con una propuesta clara: alcance, plazo, costo.",
    tag: "— DÍA 1",
  },
  {
    num: "02",
    title: "Construimos",
    desc: "En 2 semanas tienes un prototipo funcionando en tus manos. No slides, no PPT. Producto real que puedes usar, criticar y pedir que cambiemos.",
    tag: "— 2 SEMANAS",
  },
  {
    num: "03",
    title: "Entregamos",
    desc: "Te dejamos el código, la documentación y un mes de acompañamiento incluido. Lo que construimos es tuyo — sin candados, sin mensualidades obligatorias.",
    tag: "— LLAVE EN MANO",
  },
];

export function Proceso() {
  return (
    <section
      id="proceso"
      className="flex flex-col items-start gap-16 bg-bg-alt px-6 py-24 md:px-14 md:py-32"
    >
      <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-[1fr_380px] md:items-end">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2.5">
            <span
              className="h-px w-8 bg-primary"
              aria-hidden="true"
            />
            <span className="text-[11px] font-medium tracking-[0.2em] text-fg">
              03 / CÓMO TRABAJAMOS
            </span>
          </div>
          <h2 className="serif text-4xl font-normal leading-[1.05] tracking-[-0.03em] text-fg md:text-5xl lg:text-[56px]">
            Tres conversaciones.{" "}
            <span className="relative inline-block italic text-primary">
              Cero vueltas.
              <span
                className="absolute inset-x-0 -bottom-1 h-0.5 bg-primary"
                aria-hidden="true"
              />
            </span>
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-fg-muted">
          No hay formularios eternos ni reuniones de descubrimiento de 4 horas.
          Hablamos directo con quien va a escribir el código, y el proyecto
          arranca la misma semana.
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-3 md:divide-x md:divide-border-subtle md:gap-0">
        {STEPS.map((step, i) => (
          <div
            key={step.num}
            className={`flex flex-col gap-4 ${
              i === 0 ? "md:pr-8" : i === 2 ? "md:pl-8" : "md:px-8"
            }`}
          >
            <span className="serif text-6xl font-light leading-none tracking-[-0.02em] text-fg md:text-7xl">
              {step.num}
            </span>
            <h3 className="text-lg font-semibold text-fg">{step.title}</h3>
            <p className="text-sm leading-relaxed text-fg-muted">{step.desc}</p>
            <span className="text-[11px] font-semibold tracking-[0.15em] text-primary">
              {step.tag}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
