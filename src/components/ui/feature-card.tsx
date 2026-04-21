import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export type FeatureCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
};

export function FeatureCard({ icon, title, description, className }: FeatureCardProps) {
  return (
    <Card className={cn("h-full p-7", className)}>
      <div className="text-royal-600">{icon}</div>
      <h3 className="mt-5 font-display text-xl tracking-tight text-navy-950">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
    </Card>
  );
}
