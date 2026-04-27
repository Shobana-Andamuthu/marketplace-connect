import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

export const EmptyState = ({
  icon: Icon = Inbox, title, description, action,
}: { icon?: any; title: string; description?: string; action?: ReactNode }) => (
  <div className="flex flex-col items-center justify-center py-14 px-4 text-center border border-dashed border-border rounded-lg bg-muted/30">
    <div className="w-14 h-14 rounded-full bg-muted grid place-items-center text-muted-foreground mb-3">
      <Icon className="h-6 w-6" />
    </div>
    <h3 className="font-semibold">{title}</h3>
    {description && <p className="text-sm text-muted-foreground mt-1 max-w-sm">{description}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);
