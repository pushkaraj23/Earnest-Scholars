import { cn } from "@/lib/utils";
import { uiTokens } from "@/components/ui/tokens";

type CardProps = React.ComponentProps<"div"> & {
  /** Disable hover lift (e.g. static layout shells) */
  staticSurface?: boolean;
};

export function Card({ className, staticSurface, ...props }: CardProps) {
  return (
    <div
      className={cn(
        uiTokens.card,
        uiTokens.transition,
        !staticSurface && uiTokens.cardInteractive,
        className,
      )}
      {...props}
    />
  );
}
