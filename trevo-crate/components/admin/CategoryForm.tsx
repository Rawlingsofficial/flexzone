"use client";

import { useActionState, useState } from "react";
import { saveCategory, deleteCategory, type CategoryFormState } from "@/lib/actions/admin/categories";
import { TextField, TextAreaField, SelectField, CheckboxField, FormSection } from "@/components/admin/fields";

const initialState: CategoryFormState = { status: "idle" };

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function CategoryForm({
  category,
}: {
  category?: {
    id: string;
    slug: string;
    name: string;
    type: string;
    seo_title: string | null;
    seo_description: string | null;
    intro_md: string | null;
    buying_guide_md: string | null;
    hero_image_url: string | null;
    sort_order: number;
    is_active: boolean;
  };
}) {
  const action = saveCategory.bind(null, category?.id ?? null);
  const [state, formAction, pending] = useActionState(action, initialState);
  const [slug, setSlug] = useState(category?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!category);

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <FormSection title="Basics">
        <label className="block">
          <span className="font-body text-sm font-medium text-ink">
            Name<span className="text-brand"> *</span>
          </span>
          <input
            type="text"
            name="name"
            required
            defaultValue={category?.name}
            onChange={(e) => {
              if (!slugTouched) setSlug(slugify(e.target.value));
            }}
            className="mt-1 w-full rounded border border-charcoal/20 px-3 py-2 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          />
          {state.fieldErrors?.name && (
            <span className="mt-1 block font-body text-xs text-red-700">{state.fieldErrors.name}</span>
          )}
        </label>
        <SelectField
          label="Type"
          name="type"
          required
          defaultValue={category?.type ?? "pallet"}
          options={[
            { value: "pallet", label: "Pallet" },
            { value: "individual", label: "Individual" },
          ]}
        />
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
        </div>
        <TextField label="Sort Order" name="sort_order" type="number" defaultValue={category?.sort_order ?? 0} />
        <div className="flex items-end pb-2">
          <CheckboxField label="Active (visible publicly)" name="is_active" defaultChecked={category?.is_active ?? true} />
        </div>
      </FormSection>

      <FormSection title="SEO Landing Page Content">
        <div className="sm:col-span-2">
          <TextAreaField label="Intro (Markdown, 300-500 words)" name="intro_md" defaultValue={category?.intro_md} rows={6} />
        </div>
        <div className="sm:col-span-2">
          <TextAreaField label="Buying Guide (Markdown)" name="buying_guide_md" defaultValue={category?.buying_guide_md} rows={6} />
        </div>
        <TextField label="SEO Title Override" name="seo_title" defaultValue={category?.seo_title} />
        <TextField label="SEO Description Override" name="seo_description" defaultValue={category?.seo_description} />
      </FormSection>

      <FormSection title="Hero Image">
        <div className="sm:col-span-2">
          {category?.hero_image_url && (
            <p className="mb-2 font-body text-xs text-charcoal">
              Current:{" "}
              <a href={category.hero_image_url} target="_blank" rel="noopener noreferrer" className="underline">
                view image
              </a>
            </p>
          )}
          <input type="file" name="hero_image" accept="image/*" className="font-body text-sm" />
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
          {pending ? "Saving..." : "Save Category"}
        </button>
        {category && (
          <button
            type="button"
            onClick={() => {
              if (confirm(`Delete "${category.name}"? Products in this category will be affected.`)) {
                deleteCategory(category.id);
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
