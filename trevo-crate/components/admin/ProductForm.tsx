"use client";

import { useActionState, useState } from "react";
import { saveProduct, deleteProduct, type ProductFormState } from "@/lib/actions/admin/products";
import { PRODUCT_TYPES, PRODUCT_STATUSES, PRODUCT_CONDITIONS } from "@/lib/validation/admin-product";
import { TextField, TextAreaField, SelectField, CheckboxField, FormSection } from "@/components/admin/fields";
import { ImageManager } from "@/components/admin/ImageManager";
import { conditionLabel } from "@/lib/product-condition";

const initialState: ProductFormState = { status: "idle" };

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function ProductForm({
  product,
  categories,
}: {
  product?: {
    id: string;
    slug: string;
    title: string;
    sku: string;
    type: string;
    category_id: string;
    description_md: string | null;
    condition: string;
    brand: string | null;
    status: string;
    retail_value: number | null;
    price: number;
    estimated_profit: number | null;
    estimated_item_count: number | null;
    weight_lbs: number | null;
    length_in: number | null;
    width_in: number | null;
    height_in: number | null;
    shipping_notes: string | null;
    pickup_available: boolean;
    quantity_available: number | null;
    is_featured: boolean;
    video_url: string | null;
    publish_at: string | null;
    manifest_url: string | null;
    seo_title: string | null;
    seo_description: string | null;
    images: { id: string; url: string; alt: string; is_primary: boolean }[];
  };
  categories: { id: string; name: string; type: string }[];
}) {
  const action = saveProduct.bind(null, product?.id ?? null);
  const [state, formAction, pending] = useActionState(action, initialState);
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!product);
  const [type, setType] = useState(product?.type ?? "pallet");

  const filteredCategories = categories.filter((c) => c.type === type);

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <FormSection title="Basics">
        <label className="block">
          <span className="font-body text-sm font-medium text-ink">
            Title<span className="text-brand"> *</span>
          </span>
          <input
            type="text"
            name="title"
            required
            defaultValue={product?.title}
            onChange={(e) => {
              if (!slugTouched) setSlug(slugify(e.target.value));
            }}
            className="mt-1 w-full rounded border border-charcoal/20 px-3 py-2 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          />
          {state.fieldErrors?.title && (
            <span className="mt-1 block font-body text-xs text-red-700">{state.fieldErrors.title}</span>
          )}
        </label>
        <TextField label="SKU" name="sku" required defaultValue={product?.sku} error={state.fieldErrors?.sku} />
        <div className="sm:col-span-2">
          <label className="block">
            <span className="font-body text-sm font-medium text-ink">
              Slug<span className="text-brand"> *</span>
            </span>
            <input
              type="text"
              name="slug"
              required
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setSlugTouched(true);
              }}
              className="mt-1 w-full rounded border border-charcoal/20 px-3 py-2 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            />
            {state.fieldErrors?.slug && (
              <span className="mt-1 block font-body text-xs text-red-700">{state.fieldErrors.slug}</span>
            )}
          </label>
          <p className="mt-1 font-body text-xs text-charcoal/60">/p/{slug || "your-product-slug"}</p>
        </div>
        <label className="block">
          <span className="font-body text-sm font-medium text-ink">
            Type<span className="text-brand"> *</span>
          </span>
          <select
            name="type"
            required
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="mt-1 w-full rounded border border-charcoal/20 bg-white px-3 py-2 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {PRODUCT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t === "pallet" ? "Pallet" : "Individual"}
              </option>
            ))}
          </select>
        </label>
        <SelectField
          label="Category"
          name="category_id"
          required
          defaultValue={product?.category_id}
          options={filteredCategories.map((c) => ({ value: c.id, label: c.name }))}
          error={state.fieldErrors?.category_id}
        />
        <SelectField
          label="Condition"
          name="condition"
          required
          defaultValue={product?.condition ?? "customer_returns"}
          options={PRODUCT_CONDITIONS.map((c) => ({ value: c, label: conditionLabel(c) }))}
        />
        <TextField label="Brand" name="brand" defaultValue={product?.brand} />
        <SelectField
          label="Status"
          name="status"
          required
          defaultValue={product?.status ?? "draft"}
          options={PRODUCT_STATUSES.map((s) => ({ value: s, label: s[0].toUpperCase() + s.slice(1) }))}
        />
        <TextField
          label="Publish At (optional, schedules publishing)"
          name="publish_at"
          type="datetime-local"
          defaultValue={product?.publish_at?.slice(0, 16)}
        />
        <div className="sm:col-span-2">
          <CheckboxField label="Featured" name="is_featured" defaultChecked={product?.is_featured} />
        </div>
      </FormSection>

      <FormSection title="Pricing">
        <TextField label="Price ($)" name="price" type="number" step="0.01" required defaultValue={product?.price} error={state.fieldErrors?.price} />
        <TextField label="Retail Value ($)" name="retail_value" type="number" step="0.01" defaultValue={product?.retail_value} />
        <TextField label="Estimated Profit ($)" name="estimated_profit" type="number" step="0.01" defaultValue={product?.estimated_profit} />
      </FormSection>

      <FormSection title="Pallet Details (leave blank for individual items)">
        <TextField label="Estimated Item Count" name="estimated_item_count" type="number" defaultValue={product?.estimated_item_count} />
        <TextField label="Weight (lbs)" name="weight_lbs" type="number" step="0.01" defaultValue={product?.weight_lbs} />
        <TextField label="Length (in)" name="length_in" type="number" step="0.01" defaultValue={product?.length_in} />
        <TextField label="Width (in)" name="width_in" type="number" step="0.01" defaultValue={product?.width_in} />
        <TextField label="Height (in)" name="height_in" type="number" step="0.01" defaultValue={product?.height_in} />
        <div className="flex items-end pb-2">
          <CheckboxField label="Pickup Available" name="pickup_available" defaultChecked={product?.pickup_available} />
        </div>
        <div className="sm:col-span-2">
          <TextAreaField label="Shipping Notes" name="shipping_notes" defaultValue={product?.shipping_notes} rows={2} />
        </div>
      </FormSection>

      <FormSection title="Individual Item Details">
        <TextField label="Quantity Available" name="quantity_available" type="number" defaultValue={product?.quantity_available} />
        <TextField label="Video URL" name="video_url" defaultValue={product?.video_url} />
      </FormSection>

      <FormSection title="Description & SEO">
        <div className="sm:col-span-2">
          <TextAreaField label="Description (Markdown)" name="description_md" defaultValue={product?.description_md} rows={6} />
        </div>
        <TextField label="SEO Title Override" name="seo_title" defaultValue={product?.seo_title} />
        <TextField label="SEO Description Override" name="seo_description" defaultValue={product?.seo_description} />
      </FormSection>

      <FormSection title="Photos">
        <div className="sm:col-span-2">
          <ImageManager initialImages={product?.images ?? []} productTitle={product?.title ?? "Product"} />
        </div>
      </FormSection>

      <FormSection title="Manifest (pallets)">
        <div className="sm:col-span-2">
          {product?.manifest_url && (
            <p className="mb-2 font-body text-xs text-charcoal">
              Current:{" "}
              <a href={product.manifest_url} target="_blank" rel="noopener noreferrer" className="underline">
                view manifest
              </a>
            </p>
          )}
          <input
            type="file"
            name="manifest_file"
            accept="application/pdf"
            className="font-body text-sm"
          />
        </div>
      </FormSection>

      {state.status === "error" && state.message && (
        <p className="font-body text-sm text-red-700">{state.message}</p>
      )}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-brand px-6 py-3 font-heading text-sm font-bold uppercase tracking-wide text-ink transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {pending ? "Saving..." : "Save Product"}
        </button>
        {product && (
          <button
            type="button"
            onClick={() => {
              if (confirm(`Delete "${product.title}"? This cannot be undone.`)) {
                deleteProduct(product.id, product.slug);
              }
            }}
            className="rounded border border-red-700 px-5 py-3 font-heading text-sm font-bold uppercase tracking-wide text-red-700 hover:bg-red-700 hover:text-white"
          >
            Delete
          </button>
        )}
      </div>

    </form>
  );
}
