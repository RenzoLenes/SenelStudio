import {
  BarChart3,
  FileText,
  MessageCircle,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

type Card = {
  icon: LucideIcon;
  title: string;
  desc: string;
  featured?: boolean;
};

const CARDS: Card[] = [
  {
    icon: BarChart3,
    title: "Análisis & reportería.",
    desc: "Transformamos datos crudos en insights accionables. Paneles, reportes automáticos, KPIs en vivo.",
  },
  {
    icon: FileText,
    title: "Documentos inteligentes.",
    desc: "Lee, clasifica y extrae datos de PDFs, correos o imágenes automáticamente. Cuenta Clara es uno de ellos.",
  },
  {
    icon: Sparkles,
    title: "Consultoría IA a medida.",
    desc: "Diseñamos el agente que tu operación específica necesita — no soluciones empaquetadas.",
    featured: true,
  },
  {
    icon: MessageCircle,
    title: "Chatbots inteligentes.",
    desc: "Atención 24/7 entrenada con tu tono, tu producto y tu contexto. Sin respuestas genéricas de ChatGPT.",
  },
];

export function AgentesIA() {
  return (
    <section
      id="agentes-ia"
      className="flex flex-col items-start gap-16 bg-bg-alt px-6 py-24 md:px-14 md:py-32"
    >
      <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-[1fr_300px] md:items-end">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2.5">
            <Sparkles className="size-3.5 text-primary" />
            <span className="text-[11px] font-semibold tracking-[0.2em] text-fg">
              05 / AGENTES IA
            </span>
          </div>
          <h2 className="serif text-5xl font-normal leading-[1.02] tracking-[-0.03em] text-fg md:text-6xl">
            Agentes IA que
            <br />
            trabajan por ti.
          </h2>
        </div>
        <p className="pb-4 text-sm leading-relaxed text-fg-muted">
          SenelStudio usa IA para automatizar procesos manuales y ayudar a tu
          empresa a crecer más rápido y más inteligente.
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CARDS.map((card) => (
          <AgentCard key={card.title} {...card} />
        ))}
      </div>
    </section>
  );
}

function AgentCard({ icon: Icon, title, desc, featured }: Card) {
  const [name1, name2] = title.split(" ").reduce(
    (acc, word, i, arr) => {
      const mid = Math.ceil(arr.length / 2);
      if (i < mid) acc[0] += (acc[0] ? " " : "") + word;
      else acc[1] += (acc[1] ? " " : "") + word;
      return acc;
    },
    ["", ""]
  );

  return (
    <article
      className={`flex h-[420px] flex-col gap-3 rounded-lg p-7 ${
        featured
          ? "card-featured shadow-card-featured text-fg-inverse"
          : "bg-white shadow-card text-fg"
      }`}
    >
      <Icon
        className={`size-6 ${featured ? "text-white" : "text-primary"}`}
        strokeWidth={1.75}
      />
      <div className="flex-1" />
      <h3 className="serif text-2xl font-normal leading-tight tracking-[-0.02em]">
        {name1}
        <br />
        {name2}
      </h3>
      <div className="flex-1" />
      <p
        className={`text-[13px] leading-relaxed ${
          featured ? "text-white/80" : "text-fg-muted"
        }`}
      >
        {desc}
      </p>
    </article>
  );
}
