import { Loader2 } from "lucide-react";
export const Loader = ({ label = "Loading…" }: { label?: string }) => (
  <div className="flex flex-col items-center justify-center py-16 gap-3 text-muted-foreground">
    <Loader2 className="h-7 w-7 animate-spin text-primary" />
    <span className="text-sm">{label}</span>
  </div>
);
