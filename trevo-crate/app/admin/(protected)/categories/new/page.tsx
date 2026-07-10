import { CategoryForm } from "@/components/admin/CategoryForm";

export default function NewCategoryPage() {
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">
        New Category
      </h1>
      <div className="mt-6 max-w-3xl">
        <CategoryForm />
      </div>
    </div>
  );
}
