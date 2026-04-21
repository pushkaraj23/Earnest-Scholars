import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/assessment", label: "Free assessment" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
] as const;

export function NotFoundBody() {
  return (
    <div className="mesh-gradient flex min-h-[60vh] items-center py-20">
      <Container className="max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">404</p>
        <h1 className="mt-4 font-display text-4xl tracking-tight text-navy-950">Page not found</h1>
        <p className="mt-4 text-muted">
          The page you&apos;re looking for doesn&apos;t exist or was moved. Try one of these destinations
          instead.
        </p>
        <nav aria-label="Popular pages" className="mt-10">
          <ul className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex rounded-full border border-navy-950/10 bg-white/80 px-4 py-2 text-sm font-semibold text-royal-800 shadow-sm ring-1 ring-white/60 backdrop-blur transition hover:border-royal-500/25 hover:text-navy-950"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Button href="/" className="mt-10 justify-center">
          Back to home
        </Button>
      </Container>
    </div>
  );
}
