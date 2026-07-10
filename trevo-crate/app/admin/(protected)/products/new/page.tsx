import { listAllCategories } from "@/lib/data/admin/categories";
import { ProductForm } from "@/components/admin/ProductForm";

export default async function NewProductPage() {
  const categories = await listAllCategories();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">
        New Product
      </h1>
      <div className="mt-6 max-w-3xl">
        <ProductForm categories={categories} />
      </div>
    </div>
  );
}
