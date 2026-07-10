import { listAdminFaqs } from "@/lib/data/admin/faqs";
import { listAllCategories } from "@/lib/data/admin/categories";
import { FaqsManager } from "@/components/admin/FaqsManager";

export default async function AdminFaqsPage() {
  const [faqs, categories] = await Promise.all([listAdminFaqs(), listAllCategories()]);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">FAQs</h1>
      <div className="mt-6">
        <FaqsManager faqs={faqs} categories={categories} />
      </div>
    </div>
  );
}
