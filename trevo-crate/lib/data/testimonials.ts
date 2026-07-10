import { createPublicClient } from "@/lib/supabase/public";

export type Testimonial = {
  author_name: string;
  author_company: string | null;
  quote: string;
  rating: number | null;
};

export async function getActiveTestimonials(limit = 6): Promise<Testimonial[]> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("testimonials")
    .select("author_name, author_company, quote, rating")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .limit(limit);

  return data ?? [];
}
