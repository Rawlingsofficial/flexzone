import { listAdminTestimonials } from "@/lib/data/admin/testimonials";
import { TestimonialsManager } from "@/components/admin/TestimonialsManager";

export default async function AdminTestimonialsPage() {
  const testimonials = await listAdminTestimonials();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">
        Testimonials
      </h1>
      <div className="mt-6">
        <TestimonialsManager testimonials={testimonials} />
      </div>
    </div>
  );
}
