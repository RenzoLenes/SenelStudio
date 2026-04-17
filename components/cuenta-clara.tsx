import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

const FEATURES = [
  {
    title: "BCP y BBVA Perú soportados",
    desc: "Lee todos los formatos de estado actuales — cuenta corriente, ahorros, negocios.",
  },
  {
    title: "Columnas limpias desde el primer uso",
    desc: "Fecha, descripción, cargo, abono, saldo, ITF. Sin celdas combinadas, sin basura.",
  },
  {
    title: "Listo para conciliar",
    desc: "El Excel sale con estructura que tu sistema contable ya entiende. Copiar, pegar, listo.",
  },
  {
    title: "Tus datos no salen de Perú",
    desc: "Procesamiento local, sin subir a servidores externos. Privado por diseño.",
  },
];

const ROWS = [
  {
    date: "03/04/26",
    desc: "TRF INTERBANK 00143",
    cargo: "—",
    abono: "S/ 4,820.00",
    abonoColor: "text-success",
    alt: false,
  },
  {
    date: "04/04/26",
    desc: "ITF OPERACION MN",
    cargo: "S/ 18.50",
    cargoColor: "text-[#DC2626]",
    abono: "—",
    alt: true,
  },
  {
    date: "05/04/26",
    desc: "PAGO PROVEEDOR PE",
    cargo: "S/ 2,340.90",
    cargoColor: "text-[#DC2626]",
    abono: "—",
    alt: false,
  },
  {
    date: "08/04/26",
    desc: "ABONO COBRANZA",
    cargo: "—",
    abono: "S/ 12,500.00",
    abonoColor: "text-success",
    alt: true,
  },
  {
    date: "10/04/26",
    desc: "TRF TERCEROS BBVA",
    cargo: "S/ 840.00",
    cargoColor: "text-[#DC2626]",
    abono: "—",
    alt: false,
  },
];

export function CuentaClara() {
  return (
    <section
      id="cuenta-clara"
      className="relative overflow-hidden bg-bg-dark px-6 py-24 text-fg-inverse md:px-14 md:py-32"
    >
      <div className="flex flex-col gap-16">
        {/* Header */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_340px] md:items-end">
          <div className="flex flex-col gap-7">
            <div className="flex items-center gap-2.5">
              <span
                className="h-px w-8 bg-primary"
                aria-hidden="true"
              />
              <span className="text-[11px] font-medium tracking-[0.2em] text-fg-inverse">
                03 / NUESTRO PRIMER PRODUCTO
              </span>
            </div>
            <h2 className="serif flex flex-wrap items-baseline gap-4 text-5xl font-normal leading-none tracking-[-0.03em] md:text-6xl lg:text-7xl">
              <span>Cuenta</span>
              <span className="italic text-primary">Clara</span>
            </h2>
            <p className="max-w-xl text-lg leading-relaxed md:text-xl">
              Convertí extractos bancarios del BCP y BBVA de PDF a Excel listo
              para conciliación. Lo que antes tomaba una tarde entera, ahora
              toma 45 segundos.
            </p>
          </div>
          <div className="flex flex-col items-start gap-5 pt-4">
            <p className="text-sm leading-relaxed text-white/70">
              Hecho para estudios contables y equipos de finanzas que pierden
              horas en tareas que una máquina puede hacer mejor.
            </p>
            <Link
              href="#"
              className="group flex items-center gap-2 rounded-pill bg-primary px-5 py-3 text-sm font-medium text-fg-inverse transition-colors hover:bg-primary-hover"
            >
              Conocer Cuenta Clara
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* PDF → Excel preview */}
        <div className="flex flex-col items-center justify-center gap-8 lg:flex-row">
          <PdfCard />
          <Arrow />
          <ExcelCard />
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 gap-10 border-t border-border-dark pt-10 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <div key={f.title} className="flex flex-col gap-2.5">
              <span className="serif text-3xl font-light italic text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-base font-semibold">{f.title}</h3>
              <p className="text-sm leading-relaxed text-[#b8b8b8]">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PdfCard() {
  return (
    <div className="flex w-full max-w-[360px] flex-col gap-4 rounded-lg border border-border-dark bg-[#171717] p-6">
      <div className="flex items-center gap-3">
        <div className="flex size-8 items-center justify-center rounded-md bg-[#DC2626] text-[9px] font-bold text-white tracking-wide">
          PDF
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium">Estado_BCP_Mar2026.pdf</p>
          <p className="text-[11px] text-[#8a8a8a]">214 KB · 12 páginas</p>
        </div>
      </div>
      <div className="h-px bg-border-dark" />
      <div className="flex flex-col gap-2">
        {[180, 240, 200].map((w, i) => (
          <div
            key={`a${i}`}
            className="h-2 rounded-sm bg-[#3a3a3a]"
            style={{ width: `${w}px`, maxWidth: "100%" }}
          />
        ))}
        <div className="h-px bg-border-dark" />
        {[160, 220, 140, 200].map((w, i) => (
          <div
            key={`b${i}`}
            className="h-2 rounded-sm bg-[#3a3a3a]"
            style={{ width: `${w}px`, maxWidth: "100%" }}
          />
        ))}
        <div className="h-px bg-border-dark" />
        {[230, 180].map((w, i) => (
          <div
            key={`c${i}`}
            className="h-2 rounded-sm bg-[#3a3a3a]"
            style={{ width: `${w}px`, maxWidth: "100%" }}
          />
        ))}
      </div>
      <p className="mt-1 text-[11px] leading-relaxed text-[#8a8a8a]">
        Transacciones en texto plano, sin estructura
      </p>
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex size-14 items-center justify-center rounded-pill bg-primary">
        <ArrowRight className="size-5 text-white" />
      </div>
      <span className="serif text-lg italic text-[#fafaf7]">45s</span>
    </div>
  );
}

function ExcelCard() {
  return (
    <div className="w-full max-w-[460px] overflow-hidden rounded-lg border border-border-dark bg-bg">
      {/* Header */}
      <div className="flex items-center gap-2.5 border-b border-border-subtle bg-bg-alt px-4 py-3">
        <div className="flex size-6 items-center justify-center rounded bg-success text-[11px] font-bold text-white">
          X
        </div>
        <p className="text-sm font-medium text-fg">Estado_BCP_Mar2026.xlsx</p>
        <span className="ml-auto flex items-center gap-1 rounded-pill bg-[#DFF5E7] px-2 py-1">
          <Check className="size-2.5 text-success" strokeWidth={3} />
          <span className="text-[10px] font-semibold text-success">
            Conciliado
          </span>
        </span>
      </div>
      {/* Columns */}
      <div className="flex items-center gap-0 border-b border-border-subtle bg-white px-4 py-2.5">
        <span className="w-20 text-[10px] font-semibold tracking-wider text-[#5c5c5c]">
          FECHA
        </span>
        <span className="flex-1 text-[10px] font-semibold tracking-wider text-[#5c5c5c]">
          DESCRIPCIÓN
        </span>
        <span className="w-20 text-right text-[10px] font-semibold tracking-wider text-[#5c5c5c]">
          CARGO
        </span>
        <span className="w-20 text-right text-[10px] font-semibold tracking-wider text-[#5c5c5c]">
          ABONO
        </span>
      </div>
      {/* Rows */}
      {ROWS.map((row, i) => (
        <div
          key={i}
          className={`flex items-center border-b border-[#F0EDE7] px-4 py-3 ${
            row.alt ? "bg-bg" : "bg-white"
          }`}
        >
          <span className="w-20 font-mono text-[11px] text-fg">{row.date}</span>
          <span className="flex-1 text-xs text-fg">{row.desc}</span>
          <span
            className={`w-20 text-right font-mono text-[11px] font-medium ${
              row.cargoColor ?? "text-[#8a8a8a]"
            }`}
          >
            {row.cargo}
          </span>
          <span
            className={`w-20 text-right font-mono text-[11px] font-medium ${
              row.abonoColor ?? "text-[#8a8a8a]"
            }`}
          >
            {row.abono}
          </span>
        </div>
      ))}
      <div className="flex items-center justify-between border-t border-border-subtle bg-bg-alt px-4 py-2.5">
        <span className="text-[10px] font-medium tracking-wider text-[#5c5c5c]">
          287 transacciones procesadas
        </span>
        <span className="text-[10px] font-semibold tracking-wider text-success">
          100% reconciliado
        </span>
      </div>
    </div>
  );
}
