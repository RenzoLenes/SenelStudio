import { ArrowUpRight } from "lucide-react";

const CARDS = [
  {
    letter: "A.",
    label: "AUTOMATIZACIÓN",
    title: "Procesos repetitivos",
    desc: "Scripts, bots y flujos que eliminan tareas manuales: cargas, descargas, envíos, clasificación de correos, actualización de hojas de cálculo, extracción de datos.",
    dark: false,
  },
  {
    letter: "B.",
    label: "INTEGRACIONES",
    title: "Sistemas que se hablan",
    desc: "Conectamos tu ERP, tu CRM, tu sistema contable, tus hojas de Google, tu banco y WhatsApp — para que los datos fluyan solos y dejes de copiar-pegar entre ventanas.",
    dark: false,
  },
  {
    letter: "C.",
    label: "DASHBOARDS",
    title: "Ver lo que pasa, cuando pasa",
    desc: "Paneles internos con tus datos reales — ventas, operaciones, cobranzas, KPIs. Actualización en vivo. Sin Excel, sin parches, hecho para tu equipo.",
    dark: false,
  },
  {
    letter: "D.",
    label: "AGENTES DE IA",
    title: "Como un empleado que nunca duerme",
    desc: "Agentes que leen documentos, responden consultas, redactan correos, clasifican casos y ejecutan acciones — entrenados con tu contexto, no con ChatGPT genérico.",
    dark: true,
  },
];

export function SoftwareMedida() {
  return (
    <section
      id="servicios"
      className="flex flex-col items-start gap-14 bg-bg px-6 py-24 md:px-14 md:py-32"
    >
      <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-[1fr_380px] md:items-end">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2.5">
            <span
              className="h-px w-8 bg-primary"
              aria-hidden="true"
            />
            <span className="text-[11px] font-medium tracking-[0.2em] text-fg">
              04 / SOFTWARE A MEDIDA
            </span>
          </div>
          <h2 className="serif text-4xl font-normal leading-[1.05] tracking-[-0.03em] text-fg md:text-5xl lg:text-[56px]">
            Si tu empresa lo hace a mano,
            <br />
            nosotros lo{" "}
            <span className="relative inline-block italic text-primary">
              automatizamos.
              <span
                className="absolute inset-x-0 -bottom-1 h-0.5 bg-primary"
                aria-hidden="true"
              />
            </span>
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-fg-muted md:text-base">
          No vendemos plantillas. Diseñamos y construimos software y agentes de
          IA específicos para tu operación. El resultado es tuyo, el código es
          tuyo, el proceso queda dentro de tu empresa.
        </p>
      </div>

      <div className="grid w-full grid-cols-1 border-y border-border md:grid-cols-2">
        {CARDS.map((card, i) => (
          <div
            key={card.letter}
            className={`flex flex-col gap-5 p-10 ${
              card.dark ? "bg-fg text-fg-inverse" : "bg-bg text-fg"
            } ${
              i === 0
                ? "md:border-r md:border-border"
                : i === 2
                  ? "md:border-t md:border-r md:border-border"
                  : i === 3
                    ? "md:border-t md:border-border"
                    : ""
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="serif text-2xl italic text-primary">
                  {card.letter}
                </span>
                <span className="text-[11px] font-semibold tracking-[0.15em]">
                  {card.label}
                </span>
              </div>
              <ArrowUpRight
                className={`size-5 ${
                  card.dark ? "text-fg-inverse" : "text-fg"
                }`}
              />
            </div>
            <h3 className="serif text-2xl font-normal leading-tight tracking-[-0.02em] md:text-3xl">
              {card.title}
            </h3>
            <p
              className={`text-sm leading-relaxed ${
                card.dark ? "text-[#b8b8b8]" : "text-fg-muted"
              }`}
            >
              {card.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
