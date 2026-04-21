/**
 * Single JSON-LD document with one @context and multiple top-level entities in @graph.
 * https://schema.org/docs/documents.html
 */
export function jsonLdDocument(graph: readonly unknown[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [...graph],
  };
}
