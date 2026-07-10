"use client";

import { useActionState, useState } from "react";
import { saveBlogPost, deleteBlogPost, type BlogFormState } from "@/lib/actions/admin/blog";
import { TextField, FormSection, CheckboxField } from "@/components/admin/fields";
import { Markdown } from "@/components/Markdown";

const initialState: BlogFormState = { status: "idle" };

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function BlogPostForm({
  post,
}: {
  post?: {
    id: string;
    slug: string;
    title: string;
    excerpt: string | null;
    content_md: string;
    cover_image_url: string | null;
    seo_title: string | null;
    seo_description: string | null;
    is_published: boolean;
  };
}) {
  const action = saveBlogPost.bind(null, post?.id ?? null);
  const [state, formAction, pending] = useActionState(action, initialState);
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!post);
  const [content, setContent] = useState(post?.content_md ?? "");
  const [showPreview, setShowPreview] = useState(false);

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <FormSection title="Basics">
        <div className="sm:col-span-2">
          <label className="block">
            <span className="font-body text-sm font-medium text-ink">
              Title<span className="text-brand"> *</span>
            </span>
            <input
              type="text"
              name="title"
              required
              defaultValue={post?.title}
              onChange={(e) => {
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              className="mt-1 w-full rounded border border-charcoal/20 px-3 py-2 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            />
            {state.fieldErrors?.title && (
              <span className="mt-1 block font-body text-xs text-red-700">{state.fieldErrors.title}</span>
            )}
          </label>
        </div>
        <div className="sm:col-span-2">
          <label className="block">
            <span className="font-body text-sm font-medium text-ink">
              Slug<span className="text-brand"> *</span>
            </span>
            <input
              type="text"
              name="slug"
              required
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setSlugTouched(true);
              }}
              className="mt-1 w-full rounded border border-charcoal/20 px-3 py-2 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            />
            {state.fieldErrors?.slug && (
              <span className="mt-1 block font-body text-xs text-red-700">{state.fieldErrors.slug}</span>
            )}
          </label>
          <p className="mt-1 font-body text-xs text-charcoal/60">/blog/{slug || "your-post-slug"}</p>
        </div>
        <div className="sm:col-span-2">
          <TextField label="Excerpt" name="excerpt" defaultValue={post?.excerpt} />
        </div>
        <CheckboxField label="Published" name="is_published" defaultChecked={post?.is_published} />
      </FormSection>

      <FormSection title="Content">
        <div className="sm:col-span-2">
          <div className="flex items-center justify-between">
            <span className="font-body text-sm font-medium text-ink">
              Content (Markdown)<span className="text-brand"> *</span>
            </span>
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              className="font-body text-xs text-charcoal underline"
            >
              {showPreview ? "Edit" : "Preview"}
            </button>
          </div>
          {showPreview ? (
            <div className="mt-2 rounded border border-charcoal/20 p-4">
              <Markdown>{content || "*Nothing to preview yet.*"}</Markdown>
            </div>
          ) : (
            <textarea
              name="content_md"
              required
              rows={16}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="mt-2 w-full rounded border border-charcoal/20 px-3 py-2 font-mono text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            />
          )}
          {state.fieldErrors?.content_md && (
            <span className="mt-1 block font-body text-xs text-red-700">{state.fieldErrors.content_md}</span>
          )}
        </div>
      </FormSection>

      <FormSection title="Cover Image & SEO">
        <div className="sm:col-span-2">
          {post?.cover_image_url && (
            <p className="mb-2 font-body text-xs text-charcoal">
              Current:{" "}
              <a href={post.cover_image_url} target="_blank" rel="noopener noreferrer" className="underline">
                view image
              </a>
            </p>
          )}
          <input type="file" name="cover_image" accept="image/*" className="font-body text-sm" />
        </div>
        <TextField label="SEO Title Override" name="seo_title" defaultValue={post?.seo_title} />
        <TextField label="SEO Description Override" name="seo_description" defaultValue={post?.seo_description} />
      </FormSection>

      {state.status === "error" && state.message && (
        <p className="font-body text-sm text-red-700">{state.message}</p>
      )}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-brand px-6 py-3 font-heading text-sm font-bold uppercase tracking-wide text-ink transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {pending ? "Saving..." : "Save Post"}
        </button>
        {post && (
          <button
            type="button"
            onClick={() => {
              if (confirm(`Delete "${post.title}"?`)) deleteBlogPost(post.id);
            }}
            className="rounded border border-red-700 px-5 py-3 font-heading text-sm font-bold uppercase tracking-wide text-red-700 hover:bg-red-700 hover:text-white"
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
}
