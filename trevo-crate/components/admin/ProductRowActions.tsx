"use client";

import { useTransition } from "react";
import { setProductStatus, duplicateProduct } from "@/lib/actions/admin/products";

export function ProductRowActions({
  id,
  slug,
  status,
}: {
  id: string;
  slug: string;
  status: string;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-3 font-body text-xs">
      <button
        type="button"
        disabled={isPending}
        onClick={() => startTransition(() => duplicateProduct(id))}
        className="text-charcoal hover:text-brand disabled:opacity-50"
      >
        Duplicate
      </button>
      {status !== "archived" ? (
        <button
          type="button"
          disabled={isPending}
          onClick={() => startTransition(() => setProductStatus(id, slug, "archived"))}
          className="text-charcoal hover:text-brand disabled:opacity-50"
        >
          Archive
        </button>
      ) : (
        <button
          type="button"
          disabled={isPending}
          onClick={() => startTransition(() => setProductStatus(id, slug, "available"))}
          className="text-charcoal hover:text-brand disabled:opacity-50"
        >
          Restore
        </button>
      )}
    </div>
  );
}
