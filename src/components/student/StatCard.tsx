import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type StatCardProps = {
  icon: LucideIcon;
  label: string;
  value: ReactNode;
  iconColor?: string;
};

export default function StatCard({ icon: Icon, label, value, iconColor }: StatCardProps) {
  return (
    <div className="student-card student-stat">
      <Icon color={iconColor} />
      <div>
        {label}
        <strong>{value}</strong>
      </div>
    </div>
  );
}
