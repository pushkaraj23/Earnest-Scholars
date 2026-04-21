import { BlogHero } from "@/components/blog/blog-hero";
import { BlogIndexClient } from "@/components/blog/blog-index-client";
import { InternalDiscoveryStrip } from "@/components/seo/internal-discovery-strip";
import { JsonLd } from "@/components/seo/json-ld";
import { blogIndexDiscoveryLinks } from "@/lib/internal-linking";
import { blogPostsByDateDesc } from "@/lib/blog-placeholder";
import { marketingMetadataFor } from "@/lib/seo/page-metadata-registry";
import { blogListingJsonLdDocument } from "@/lib/seo/schema/blog-listing";

export const metadata = marketingMetadataFor("/blog");

export default function BlogIndexPage() {
  const posts = blogPostsByDateDesc();

  return (
    <>
      <JsonLd data={blogListingJsonLdDocument(posts)} />
      <BlogHero />
      <InternalDiscoveryStrip
        variant="compact"
        title="Plan the next step"
        intro="Use the blog for depth—then route curiosity into programmes, proof, and a conversation at the centre."
        links={blogIndexDiscoveryLinks()}
      />
      <BlogIndexClient posts={posts} />
    </>
  );
}
