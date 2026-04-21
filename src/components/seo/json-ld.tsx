/**
 * Renders one `application/ld+json` script. Pass pre-built objects from `@/lib/seo/schema/*`.
 */
export function JsonLd({ id, data }: { id?: string; data: unknown }) {
  return (
    <script
      type="application/ld+json"
      {...(id ? { id } : {})}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
