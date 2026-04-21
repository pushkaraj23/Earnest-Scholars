import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({
  rating = 5,
  className,
  size = "sm",
}: {
  rating?: number;
  className?: string;
  size?: "sm" | "md";
}) {
  const n = Math.min(5, Math.max(0, Math.round(rating)));
  const icon = size === "md" ? "h-5 w-5" : "h-4 w-4";

  return (
    <div className={cn("flex gap-0.5", className)} aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            icon,
            i < n ? "fill-amber-400 text-amber-400" : "fill-navy-100 text-navy-200",
          )}
          aria-hidden
        />
      ))}
    </div>
  );
}
