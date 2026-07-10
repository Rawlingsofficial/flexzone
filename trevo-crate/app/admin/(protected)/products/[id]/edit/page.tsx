import { notFound } from "next/navigation";
import { getAdminProduct } from "@/lib/data/admin/products";
import { listAllCategories } from "@/lib/data/admin/categories";
import { ProductForm } from "@/components/admin/ProductForm";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, categories] = await Promise.all([getAdminProduct(id), listAllCategories()]);
  if (!product) notFound();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">
        Edit Product
      </h1>
      <div className="mt-6 max-w-3xl">
        <ProductForm product={product} categories={categories} />
      </div>
    </div>
  );
}
