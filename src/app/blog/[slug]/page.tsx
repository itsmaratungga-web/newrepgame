import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAdsConfig } from "@/lib/admin/storage";
import Breadcrumb from "@/components/Breadcrumb";
import AdInjector from "@/components/AdInjector";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt || post.content.slice(0, 160),
  };
}

async function renderContentWithAds(content: string) {
  const ads = await getAdsConfig();
  const placement = ads.placements.afterParagraph;
  if (!placement.enabled || !placement.code) {
    return <div className="mt-8 prose prose-gray max-w-none" dangerouslySetInnerHTML={{ __html: content }} />;
  }

  const raw = placement.paragraphTargets || "3";
  let targets: number[] = [];
  if (raw.toLowerCase() === "random") {
    const paragraphs = content.match(/<p[^>]*>[\s\S]*?<\/p>/g) || [];
    if (paragraphs.length === 0) {
return <div className="mt-8 prose prose-gray max-w-none text-justify" dangerouslySetInnerHTML={{ __html: content }} />;
    }
    targets = [Math.floor(Math.random() * paragraphs.length) + 1];
  } else {
    targets = raw.split(",").map((s: string) => parseInt(s.trim())).filter((n: number) => !isNaN(n));
  }

  const parts = content.split(/(<p[^>]*>[\s\S]*?<\/p>)/g);
  let paragraphCount = 0;
  const elements: React.ReactNode[] = [];

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (/^<p[^>]*>/.test(part)) {
      paragraphCount++;
      elements.push(
        <span key={`p-${i}`} dangerouslySetInnerHTML={{ __html: part }} />
      );
      if (targets.includes(paragraphCount)) {
        elements.push(
          <div key={`ad-${paragraphCount}`} className="my-6" dangerouslySetInnerHTML={{ __html: placement.code }} />
        );
      }
    } else if (part.trim()) {
      elements.push(
        <span key={`text-${i}`} dangerouslySetInnerHTML={{ __html: part }} />
      );
    }
  }

  return (
    <div className="mt-8 prose prose-gray max-w-none text-justify">
      {elements}
    </div>
  );
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />

      <AdInjector position="beforeContent" />

      <article className="flex gap-8">
        <div className="flex-1 min-w-0">
          {post.image && (
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-64 object-cover rounded-xl mb-8"
            />
          )}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            {post.title}
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          {renderContentWithAds(post.content)}
        </div>
        <aside className="hidden lg:block w-80 shrink-0">
          <div className="sticky top-24">
            <AdInjector position="sidebar" />
          </div>
        </aside>
      </article>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link
          href="/blog"
          className="text-primary-600 hover:text-primary-700 font-medium"
        >
          &larr; Back to Blog
        </Link>
      </div>
    </div>
  );
}
