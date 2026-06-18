import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts } from "@/lib/admin/storage";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Blog",
  description: "GamePortal blog - news, updates, and articles about browser gaming.",
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: "Blog" }]} />
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Blog</h1>

      {posts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500">No posts yet.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 hover:text-primary-600 transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm text-gray-500">
                    {new Date(post.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <p className="mt-3 text-gray-600 line-clamp-2">
                    {post.excerpt || post.content.replace(/<[^>]*>/g, "").slice(0, 200)}
                  </p>
                  <span className="mt-4 inline-block text-sm font-medium text-primary-600 hover:text-primary-700">
                    Read More &rarr;
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
