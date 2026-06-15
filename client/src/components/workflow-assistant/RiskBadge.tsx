import type { RiskLevel, RiskBadgeProps } from "../../types";

const classNameByRisk: Record<RiskLevel, string> = {
  low: "bg-emerald-50 text-emerald-700",
  medium: "bg-amber-50 text-amber-700",
  high: "bg-red-50 text-red-700",
};

export function RiskBadge({ riskLevel }: RiskBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${classNameByRisk[riskLevel]}`}>
        {riskLevel} risk
    </span>
  );
}