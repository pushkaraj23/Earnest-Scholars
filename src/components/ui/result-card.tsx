import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";

export type ResultCardProps = {
  title: string;
  description: string;
  metric?: string;
  tag?: string;
  className?: string;
};

export function ResultCard({ title, description, metric, tag, className }: ResultCardProps) {
  return (
    <Card className={cn("flex h-full flex-col p-8", className)}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-xl tracking-tight text-navy-950">{title}</h3>
        {tag ? <Tag variant="accent">{tag}</Tag> : null}
      </div>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{description}</p>
      {metric ? (
        <p className="mt-6 font-display text-2xl tracking-tight text-royal-700">{metric}</p>
      ) : (
        <div className="mt-6 h-2 rounded-full bg-navy-100 ring-1 ring-navy-950/10">
          <div className="h-full w-[70%] rounded-full bg-gradient-to-r from-royal-600 to-accent-500" />
        </div>
      )}
    </Card>
  );
}
