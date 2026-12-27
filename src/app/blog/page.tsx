import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { getPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "AI Automation Blog: Guides & Insights",
  description: "Practical guides on AI receptionists, chatbots, RAG and workflow automation for small and mid-sized businesses.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <>
      <PageHero
        title="AI automation guides and resources"
        description="Articles and guides on AI automation, knowledge retrieval and putting AI to work in a real business."
        breadcrumbs={[{ label: "Resources", href: "/blog" }]}
      />
      <Section labelledBy="blog-list-title">
        <h2 id="blog-list-title" className="sr-only">Articles</h2>
        <BlogExplorer posts={posts} />
      </Section>
    </>
  );
}
