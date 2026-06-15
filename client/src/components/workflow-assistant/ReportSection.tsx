import type { ReportSectionProps } from "../../types";

export function ReportSection({ title, items }: ReportSectionProps) {
  return (
    <section>
      <h4 className="mb-2 text-sm font-semibold text-slate-950">{title}</h4>

      <ul className="space-y-2">
        {items.map((item) => (
          <li className="flex gap-2 text-sm leading-6 text-slate-600" key={item}>
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-950" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}