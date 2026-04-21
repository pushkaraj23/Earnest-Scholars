import { cn } from "@/lib/utils";
import { SECTION_Y } from "@/lib/design-system";

type Props = React.ComponentProps<"section"> & {
  /** Stable id for in-page anchors / analytics */
  id?: string;
};

/**
 * Default vertical rhythm for marketing sections — keeps spacing consistent site-wide.
 */
export function SectionShell({ className, id, ...props }: Props) {
  return (
    <section id={id} className={cn("relative", SECTION_Y, className)} {...props} />
  );
}
