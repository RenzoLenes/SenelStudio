import {
  ClipboardList,
  Database,
  FileSpreadsheet,
  Mail,
  MessageSquare,
} from "lucide-react";

const TAGS = [
  { icon: FileSpreadsheet, label: "Conciliación bancaria" },
  { icon: Mail, label: "Correos repetitivos" },
  { icon: Database, label: "Datos en mil Excels" },
  { icon: ClipboardList, label: "Reportes manuales" },
  { icon: MessageSquare, label: "Consultas que nunca paran" },
];

export function TrustBar() {
  return (
    <section className="bg-bg-dark px-6 py-14 text-fg-inverse md:px-14 md:py-16">
      <div className="flex flex-col gap-7">
        <div className="flex items-center gap-2.5">
          <span className="h-px w-8 bg-primary" aria-hidden="true" />
          <span className="text-[11px] font-semibold tracking-[0.2em]">
            CONSTRUIMOS PARA EQUIPOS QUE PIERDEN HORAS EN
          </span>
        </div>
        <ul className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          {TAGS.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon className="size-4 text-primary" strokeWidth={1.75} />
              <span className="text-sm font-medium text-fg-inverse">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
