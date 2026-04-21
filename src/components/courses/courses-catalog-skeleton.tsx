import { Container } from "@/components/ui/container";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function CoursesCatalogSkeleton() {
  return (
    <section className={cn("bg-navy-50/50", SECTION_Y)}>
      <Container>
        <div className="mx-auto h-8 max-w-md animate-pulse rounded-lg bg-navy-950/10" />
        <div className="mx-auto mt-4 h-10 max-w-lg animate-pulse rounded-lg bg-navy-950/10" />
        <div className="mt-10 flex justify-center gap-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-10 w-24 animate-pulse rounded-full bg-navy-950/10" />
          ))}
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-80 animate-pulse rounded-[1.75rem] bg-navy-950/[0.06]" />
          ))}
        </div>
      </Container>
    </section>
  );
}
