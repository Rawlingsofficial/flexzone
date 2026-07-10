"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CategoryWithCount } from "@/lib/data/categories";
import { categoryHref } from "@/lib/data/categories";

function fallbackImage(name: string) {
  return `https://placehold.co/600x600/0D0D0D/F5B000.webp?text=${encodeURIComponent(name)}`;
}

const AUTO_SCROLL_PX_PER_SEC = 28;

export function CategoryGrid({ categories }: { categories: CategoryWithCount[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  // Render the list twice back-to-back and wrap the scroll position at the
  // halfway point — gives a seamless infinite loop instead of a jump-cut
  // back to the start.
  const loopCategories = categories.length > 1 ? [...categories, ...categories] : categories;

  useEffect(() => {
    if (categories.length <= 1) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;

    let raf: number;
    let lastTime: number | null = null;
    // Track position as a float independent of the DOM — scrollLeft rounds
    // to an integer on read, and at ~0.5px/frame the fractional remainder
    // would be discarded every frame if we read-modified-wrote through the
    // DOM directly, permanently stalling the scroll.
    let position = scroller.scrollLeft;

    function step(time: number) {
      if (lastTime === null) lastTime = time;
      const dt = (time - lastTime) / 1000;
      lastTime = time;

      if (!paused && scroller) {
        position += AUTO_SCROLL_PX_PER_SEC * dt;
        const halfWidth = scroller.scrollWidth / 2;
        if (position >= halfWidth) {
          position -= halfWidth;
        }
        scroller.scrollLeft = position;
      }
      raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [paused, categories.length]);

  function scrollByCard(direction: 1 | -1) {
    scrollerRef.current?.scrollBy({ left: direction * 190, behavior: "smooth" });
  }

  if (categories.length === 0) return null;

  return (
    <section
      className="mx-auto max-w-7xl px-6 py-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-ink">
          Shop by Category
        </h2>
        <div className="hidden gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Scroll categories left"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/20 text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Scroll categories right"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/20 text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="[scrollbar-width:none] [-ms-overflow-style:none] mt-6 flex gap-4 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden"
      >
        {loopCategories.map((category, i) => (
          <Link
            key={`${category.slug}-${i}`}
            href={categoryHref(category)}
            aria-hidden={i >= categories.length}
            tabIndex={i >= categories.length ? -1 : 0}
            className="group relative aspect-square w-36 shrink-0 overflow-hidden rounded-lg sm:w-44 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Image
              src={category.heroImageUrl ?? fallbackImage(category.name)}
              alt={category.name}
              fill
              sizes="176px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-3">
              <p className="font-heading text-xs font-bold uppercase leading-tight text-white sm:text-sm">
                {category.name}
              </p>
              <p className="font-body text-xs text-smoke">
                {category.productCount} {category.productCount === 1 ? "item" : "items"}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
