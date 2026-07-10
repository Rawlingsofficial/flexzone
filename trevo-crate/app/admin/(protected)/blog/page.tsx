import Link from "next/link";
import { listAdminBlogPosts } from "@/lib/data/admin/blog";

export default async function AdminBlogPage() {
  const posts = await listAdminBlogPosts();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">Blog</h1>
        <Link
          href="/admin/blog/new"
          className="rounded bg-brand px-4 py-2 font-heading text-sm font-bold uppercase tracking-wide text-ink hover:opacity-90"
        >
          New Post
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-smoke bg-white">
        <table className="w-full text-left">
          <thead className="border-b border-smoke bg-smoke/50">
            <tr className="font-heading text-xs uppercase tracking-wide text-charcoal">
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Published</th>
              <th className="px-4 py-3">Created</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id} className="border-b border-smoke last:border-b-0">
                <td className="px-4 py-3 font-body text-sm">
                  <Link href={`/admin/blog/${p.id}/edit`} className="font-medium text-ink hover:text-brand">
                    {p.title}
                  </Link>
                </td>
                <td className="px-4 py-3 font-body text-sm text-charcoal">{p.is_published ? "Yes" : "No"}</td>
                <td className="px-4 py-3 font-body text-sm text-charcoal">
                  {new Date(p.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center font-body text-sm text-charcoal">
                  No posts yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
