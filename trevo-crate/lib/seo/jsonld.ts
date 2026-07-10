import type { ProductDetail } from "@/lib/data/products";
import type { CategoryDetail } from "@/lib/data/categories";
import type { ProductCardData } from "@/lib/data/products";
import type { Faq } from "@/lib/data/faqs";
import type { SiteSettings } from "@/lib/data/site-settings";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://trevocrate.com";

export function organizationJsonLd(settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Trevo Crate",
    url: siteUrl,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: settings.phone ?? undefined,
      email: settings.email ?? undefined,
      areaServed: "US",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Trevo Crate",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/products?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

const AVAILABILITY_MAP: Record<string, string> = {
  available: "https://schema.org/InStock",
  reserved: "https://schema.org/LimitedAvailability",
  sold: "https://schema.org/OutOfStock",
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function productJsonLd(product: ProductDetail) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    sku: product.sku,
    description: product.description_md ?? product.seo_description ?? undefined,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    image: product.images.map((img) => img.url),
    offers: {
      "@type": "Offer",
      url: `${siteUrl}/p/${product.slug}`,
      priceCurrency: "USD",
      price: product.price,
      availability: AVAILABILITY_MAP[product.status] ?? "https://schema.org/InStock",
    },
  };
}

export function collectionPageJsonLd(category: CategoryDetail, products: ProductCardData[]) {
  const basePath = category.type === "pallet" ? "/pallets" : "/products";
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.seo_title ?? category.name,
    url: `${siteUrl}${basePath}/${category.slug}`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${siteUrl}/p/${p.slug}`,
      })),
    },
  };
}

export function articleJsonLd(post: {
  slug: string;
  title: string;
  excerpt: string | null;
  cover_image_url: string | null;
  published_at: string | null;
  created_at: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt ?? undefined,
    image: post.cover_image_url ? [post.cover_image_url] : undefined,
    datePublished: post.published_at ?? post.created_at,
    author: { "@type": "Organization", name: "Trevo Crate" },
    publisher: { "@type": "Organization", name: "Trevo Crate" },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
  };
}

export function faqPageJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer_md,
      },
    })),
  };
}
