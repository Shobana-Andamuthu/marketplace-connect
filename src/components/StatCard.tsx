import type { LucideIcon } from "lucide-react";

export const StatCard = ({
  icon: Icon, label, value, trend, accent,
}: { icon: LucideIcon; label: string; value: string | number; trend?: string; accent?: boolean }) => (
  <div className="bg-card border border-border rounded-lg p-5 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className={`w-9 h-9 rounded-md grid place-items-center ${accent ? "gradient-accent text-accent-foreground" : "bg-primary/10 text-primary"}`}>
        <Icon className="h-4 w-4" />
      </div>
    </div>
    <div className="text-2xl font-bold">{value}</div>
    {trend && <div className="text-xs text-success mt-1">{trend}</div>}
  </div>
);
