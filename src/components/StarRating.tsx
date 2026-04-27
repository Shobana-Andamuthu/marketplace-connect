import { Star } from "lucide-react";

export const StarRating = ({ value, count, size = "sm" }: { value: number; count?: number; size?: "xs" | "sm" | "md" }) => {
  const s = size === "xs" ? "h-3 w-3" : size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";
  const text = size === "xs" ? "text-[10px]" : size === "md" ? "text-sm" : "text-xs";
  const full = Math.floor(value);
  return (
    <div className={`flex items-center gap-0.5 ${text}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={`${s} ${i < full ? "fill-warning text-warning" : "fill-muted text-muted"}`} />
      ))}
      <span className="font-semibold ml-1 text-foreground">{value.toFixed(1)}</span>
      {typeof count === "number" && <span className="text-muted-foreground">({count})</span>}
    </div>
  );
};
