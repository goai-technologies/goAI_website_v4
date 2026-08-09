import { ArrowRight } from "lucide-react";
import { PodBody, PodCard, PodCardTitle, PodSection, PodSectionHeader } from "../../components/pod/PodLayout";
import { FadeIn } from "../../components/pod/PodMotion";
import { BLOG_CATEGORIES } from "../../data/content";
import { POD } from "../../lib/podTheme";

export function PodBlogs() {
  return (
    <PodSection id="blogs" tone="panel">
      <PodSectionHeader
        eyebrow="Blogs"
        title="Thought leadership"
        body="Insights on APDM, AI, enterprise transformation, and the future of software delivery."
        align="center"
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {BLOG_CATEGORIES.map((post, i) => (
          <FadeIn key={post.title} delay={i * 0.06} y={26}>
            <PodCard className="group flex h-full flex-col gap-4 p-7">
              <span
                className="w-fit rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  color: POD.sky,
                  background: "rgba(125, 196, 240, 0.1)",
                  border: "1px solid rgba(125, 196, 240, 0.25)",
                }}
              >
                {post.category}
              </span>
              <PodCardTitle>{post.title}</PodCardTitle>
              <PodBody className="flex-1">{post.excerpt}</PodBody>
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: POD.fg, opacity: 0.4 }}>
                  {post.date}
                </span>
                <span
                  className="inline-flex items-center gap-1 text-sm font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  style={{ color: POD.sky }}
                >
                  Read more <ArrowRight size={14} />
                </span>
              </div>
            </PodCard>
          </FadeIn>
        ))}
      </div>
    </PodSection>
  );
}
