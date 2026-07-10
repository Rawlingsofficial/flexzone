"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { saveFaq, deleteFaq, type FaqFormState } from "@/lib/actions/admin/faqs";
import { Modal } from "@/components/Modal";
import { TextField, TextAreaField, SelectField, CheckboxField } from "@/components/admin/fields";

export type Faq = {
  id: string;
  question: string;
  answer_md: string;
  category_id: string | null;
  sort_order: number;
  is_active: boolean;
  categories: { name: string } | null;
};

const initialState: FaqFormState = { status: "idle" };

function FaqForm({
  faq,
  categories,
  onSaved,
}: {
  faq?: Faq;
  categories: { id: string; name: string }[];
  onSaved: () => void;
}) {
  const action = saveFaq.bind(null, faq?.id ?? null);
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
      <TextField label="Question" name="question" required defaultValue={faq?.question} error={state.fieldErrors?.question} />
      <TextAreaField label="Answer (Markdown)" name="answer_md" defaultValue={faq?.answer_md} rows={5} error={state.fieldErrors?.answer_md} />
      <SelectField
        label="Category (blank = global FAQ page)"
        name="category_id"
        defaultValue={faq?.category_id ?? ""}
        options={[{ value: "", label: "Global" }, ...categories.map((c) => ({ value: c.id, label: c.name }))]}
      />
      <TextField label="Sort Order" name="sort_order" type="number" defaultValue={faq?.sort_order ?? 0} />
      <CheckboxField label="Active" name="is_active" defaultChecked={faq?.is_active ?? true} />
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

export function FaqsManager({
  faqs,
  categories,
}: {
  faqs: Faq[];
  categories: { id: string; name: string }[];
}) {
  const [editing, setEditing] = useState<Faq | "new" | null>(null);
  const router = useRouter();

  return (
    <div>
      <button
        type="button"
        onClick={() => setEditing("new")}
        className="rounded bg-brand px-4 py-2 font-heading text-sm font-bold uppercase tracking-wide text-ink hover:opacity-90"
      >
        New FAQ
      </button>

      <div className="mt-6 overflow-x-auto rounded-lg border border-smoke bg-white">
        <table className="w-full text-left">
          <thead className="border-b border-smoke bg-smoke/50">
            <tr className="font-heading text-xs uppercase tracking-wide text-charcoal">
              <th className="px-4 py-3">Question</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Active</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {faqs.map((f) => (
              <tr key={f.id} className="border-b border-smoke last:border-b-0">
                <td className="px-4 py-3 font-body text-sm text-ink">{f.question}</td>
                <td className="px-4 py-3 font-body text-sm text-charcoal">{f.categories?.name ?? "Global"}</td>
                <td className="px-4 py-3 font-body text-sm text-charcoal">{f.is_active ? "Yes" : "No"}</td>
                <td className="px-4 py-3 font-body text-xs">
                  <button type="button" onClick={() => setEditing(f)} className="text-ink underline">
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm("Delete this FAQ?")) deleteFaq(f.id).then(() => router.refresh());
                    }}
                    className="ml-3 text-red-700 underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {faqs.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center font-body text-sm text-charcoal">
                  No FAQs yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <Modal title={editing === "new" ? "New FAQ" : "Edit FAQ"} onClose={() => setEditing(null)}>
          <FaqForm faq={editing === "new" ? undefined : editing} categories={categories} onSaved={() => setEditing(null)} />
        </Modal>
      )}
    </div>
  );
}
