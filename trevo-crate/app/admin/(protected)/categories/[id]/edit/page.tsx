import { notFound } from "next/navigation";
import { getAdminCategory } from "@/lib/data/admin/categories";
import { CategoryForm } from "@/components/admin/CategoryForm";

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const category = await getAdminCategory(id);
  if (!category) notFound();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">
        Edit Category
      </h1>
      <div className="mt-6 max-w-3xl">
        <CategoryForm category={category} />
      </div>
    </div>
  );
}
