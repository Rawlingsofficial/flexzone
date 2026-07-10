import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getPostBySlug, getAllPublishedSlugs, getPublishedPosts } from "@/lib/data/blog";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Markdown } from "@/components/Markdown";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getAllPublishedSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.seo_title ?? post.title,
    description: post.seo_description ?? post.excerpt ?? undefined,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([getPostBySlug(slug), getPublishedPosts()]);
  if (!post) notFound();

  const morePosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />

      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title }]} />

      <article className="mx-auto max-w-3xl px-6 py-10">
        {post.published_at && (
          <p className="font-body text-xs uppercase tracking-wide text-charcoal/60">
            {new Date(post.published_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        )}
        <h1 className="mt-2 font-heading text-3xl font-bold uppercase leading-tight tracking-tight text-ink sm:text-4xl">
          {post.title}
        </h1>

        {post.cover_image_url && (
          <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-lg bg-smoke">
            <Image
              src={post.cover_image_url}
              alt={post.title}
              fill
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        <div className="mt-8">
          <Markdown>{post.content_md}</Markdown>
        </div>
      </article>

      {morePosts.length > 0 && (
        <section className="border-t border-smoke bg-smoke/30">
          <div className="mx-auto max-w-5xl px-6 py-12">
            <h2 className="font-heading text-xl font-bold uppercase tracking-tight text-ink">
              More from the blog
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {morePosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group overflow-hidden rounded-lg border border-smoke bg-white transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {p.cover_image_url && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-smoke">
                      <Image
                        src={p.cover_image_url}
                        alt={p.title}
                        fill
                        sizes="33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-heading text-sm font-bold uppercase leading-tight text-ink">
                      {p.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
