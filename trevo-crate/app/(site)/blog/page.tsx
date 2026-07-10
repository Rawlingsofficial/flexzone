import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getPublishedPosts } from "@/lib/data/blog";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides on buying liquidation pallets — profit calculations, condition grading, freight shipping, and manifest reading.",
  alternates: { canonical: "/blog" },
};

export default async function BlogIndexPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Blog" }]} />

      <div className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="font-heading text-3xl font-bold uppercase tracking-tight text-ink">
          Blog
        </h1>
        <p className="mt-2 max-w-2xl font-body text-sm text-charcoal">
          Guides on buying liquidation pallets — profit math, condition grading, freight, and
          manifests.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group overflow-hidden rounded-lg border border-smoke bg-white transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {post.cover_image_url && (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-smoke">
                  <Image
                    src={post.cover_image_url}
                    alt={post.title}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-5">
                {post.published_at && (
                  <p className="font-body text-xs text-charcoal/60">
                    {new Date(post.published_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                )}
                <h2 className="mt-1 font-heading text-lg font-bold uppercase leading-tight text-ink">
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p className="mt-2 font-body text-sm text-charcoal">{post.excerpt}</p>
                )}
              </div>
            </Link>
          ))}
          {posts.length === 0 && (
            <p className="font-body text-sm text-charcoal">No posts published yet.</p>
          )}
        </div>
      </div>
    </>
  );
}
