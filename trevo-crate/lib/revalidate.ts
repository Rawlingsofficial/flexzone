import "server-only";
import { revalidatePath } from "next/cache";

// Called at the end of every admin mutation so public pages update
// instantly (CLAUDE.md rule #6 / DATABASE.md's "every mutation calls the
// revalidation route"). Server Actions already run server-side with full
// cache-API access, so a dedicated webhook route isn't needed here — this
// helper *is* that mechanism.
export function revalidateProduct(slug?: string, categorySlug?: string, categoryType?: "pallet" | "individual") {
  revalidatePath("/");
  revalidatePath("/pallets");
  revalidatePath("/products");
  if (slug) revalidatePath(`/p/${slug}`);
  if (categorySlug && categoryType) {
    revalidatePath(`/${categoryType === "pallet" ? "pallets" : "products"}/${categorySlug}`);
  }
}

export function revalidateCategory(slug?: string, type?: "pallet" | "individual") {
  revalidatePath("/");
  revalidatePath("/pallets");
  revalidatePath("/products");
  if (slug && type) {
    revalidatePath(`/${type === "pallet" ? "pallets" : "products"}/${slug}`);
  }
}

export function revalidateSiteSettings() {
  revalidatePath("/", "layout");
}

export function revalidateTestimonials() {
  revalidatePath("/");
}

export function revalidateBlog(slug?: string) {
  revalidatePath("/blog");
  if (slug) revalidatePath(`/blog/${slug}`);
}

export function revalidateFaqs(categorySlug?: string, type?: "pallet" | "individual") {
  revalidatePath("/faq");
  if (categorySlug && type) {
    revalidatePath(`/${type === "pallet" ? "pallets" : "products"}/${categorySlug}`);
  }
}
