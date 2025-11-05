import { ComplexityCardProps } from "../types";

export function ComplexityCard({ title, items }: ComplexityCardProps) {
  return (
    <div className="rounded-xl border border-black/10 bg-white p-3 shadow-sm">
      <div className="text-sm font-semibold mb-2">{title}</div>
      <ul className="text-xs space-y-1">
        {items.map(({ k, v }) => (
          <li key={k} className="flex justify-between">
            <span className="text-black/70">{k}</span>
            <span className="font-mono">{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
