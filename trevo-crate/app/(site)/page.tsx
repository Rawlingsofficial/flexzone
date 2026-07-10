import { Hero } from "@/components/home/Hero";
import { StatsBar } from "@/components/home/StatsBar";
import { SearchInventory } from "@/components/home/SearchInventory";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ProductSection } from "@/components/home/ProductSection";
import { WhyBuy } from "@/components/home/WhyBuy";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBand } from "@/components/home/CtaBand";
import { getSiteSettings } from "@/lib/data/site-settings";
import { getCategoriesWithCounts } from "@/lib/data/categories";
import { getFeaturedProducts, getRecentProducts } from "@/lib/data/products";
import { getActiveTestimonials } from "@/lib/data/testimonials";

export default async function Home() {
  const [settings, categories, featuredPallets, featuredIndividuals, recentProducts, testimonials] =
    await Promise.all([
      getSiteSettings(),
      getCategoriesWithCounts(),
      getFeaturedProducts("pallet", 8),
      getFeaturedProducts("individual", 8),
      getRecentProducts(8),
      getActiveTestimonials(),
    ]);

  return (
    <>
      <Hero />
      <StatsBar settings={settings} />
      <SearchInventory />
      <CategoryGrid categories={categories} />
      <ProductSection
        title="Featured Pallets"
        viewAllHref="/pallets"
        products={featuredPallets}
      />
      <ProductSection
        title="Featured Individual Deals"
        viewAllHref="/products"
        products={featuredIndividuals}
        tone="dark"
      />
      <WhyBuy />
      <HowItWorks />
      <Testimonials testimonials={testimonials} />
      <ProductSection
        title="Recently Added Inventory"
        viewAllHref="/pallets"
        products={recentProducts}
      />
      <CtaBand />
    </>
  );
}
