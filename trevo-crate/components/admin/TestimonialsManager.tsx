"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Star } from "lucide-react";
import {
  saveTestimonial,
  deleteTestimonial,
  type TestimonialFormState,
} from "@/lib/actions/admin/testimonials";
import { Modal } from "@/components/Modal";
import { TextField, TextAreaField, CheckboxField } from "@/components/admin/fields";

export type Testimonial = {
  id: string;
  author_name: string;
  author_company: string | null;
  quote: string;
  rating: number | null;
  sort_order: number;
  is_active: boolean;
};

const initialState: TestimonialFormState = { status: "idle" };

function TestimonialForm({
  testimonial,
  onSaved,
}: {
  testimonial?: Testimonial;
  onSaved: () => void;
}) {
  const action = saveTestimonial.bind(null, testimonial?.id ?? null);
  const [state, formAction, pending] = useActionState(action, initialState);
  const router = useRouter();

  useEffect(() => {
    if (state.status === "success") {
      onSaved();
      router.refresh();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <TextField label="Author Name" name="author_name" required defaultValue={testimonial?.author_name} error={state.fieldErrors?.author_name} />
      <TextField label="Company" name="author_company" defaultValue={testimonial?.author_company} />
      <TextAreaField label="Quote" name="quote" defaultValue={testimonial?.quote} error={state.fieldErrors?.quote} />
      <TextField label="Rating (1-5)" name="rating" type="number" defaultValue={testimonial?.rating ?? 5} />
      <TextField label="Sort Order" name="sort_order" type="number" defaultValue={testimonial?.sort_order ?? 0} />
      <CheckboxField label="Active" name="is_active" defaultChecked={testimonial?.is_active ?? true} />
      {state.status === "error" && <p className="font-body text-sm text-red-700">{state.message}</p>}
      <button
        type="submit"
        disabled={pending}
        className="rounded bg-brand px-5 py-2.5 font-heading text-sm font-bold uppercase tracking-wide text-ink hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save"}
      </button>
    </form>
  );
}

export function TestimonialsManager({ testimonials }: { testimonials: Testimonial[] }) {
  const [editing, setEditing] = useState<Testimonial | "new" | null>(null);
  const router = useRouter();

  return (
    <div>
      <button
        type="button"
        onClick={() => setEditing("new")}
        className="rounded bg-brand px-4 py-2 font-heading text-sm font-bold uppercase tracking-wide text-ink hover:opacity-90"
      >
        New Testimonial
      </button>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {testimonials.map((t) => (
          <div key={t.id} className="rounded-lg border border-smoke bg-white p-4">
            {t.rating != null && (
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < t.rating! ? "fill-brand text-brand" : "text-charcoal/20"}`} />
                ))}
              </div>
            )}
            <p className="mt-2 font-body text-sm text-charcoal">&ldquo;{t.quote}&rdquo;</p>
            <p className="mt-2 font-heading text-xs font-bold uppercase text-ink">
              {t.author_name}
              {t.author_company && <span className="font-normal normal-case text-charcoal"> — {t.author_company}</span>}
            </p>
            <p className="mt-1 font-body text-xs text-charcoal/60">{t.is_active ? "Active" : "Inactive"}</p>
            <div className="mt-3 flex gap-3">
              <button type="button" onClick={() => setEditing(t)} className="font-body text-xs text-ink underline">
                Edit
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm("Delete this testimonial?")) {
                    deleteTestimonial(t.id).then(() => router.refresh());
                  }
                }}
                className="font-body text-xs text-red-700 underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {testimonials.length === 0 && (
          <p className="font-body text-sm text-charcoal">No testimonials yet.</p>
        )}
      </div>

      {editing && (
        <Modal title={editing === "new" ? "New Testimonial" : "Edit Testimonial"} onClose={() => setEditing(null)}>
          <TestimonialForm
            testimonial={editing === "new" ? undefined : editing}
            onSaved={() => setEditing(null)}
          />
        </Modal>
      )}
    </div>
  );
}
