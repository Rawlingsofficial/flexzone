import { BlogPostForm } from "@/components/admin/BlogPostForm";

export default function NewBlogPostPage() {
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">
        New Blog Post
      </h1>
      <div className="mt-6 max-w-3xl">
        <BlogPostForm />
      </div>
    </div>
  );
}
