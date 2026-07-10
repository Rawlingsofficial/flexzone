import type { Faq } from "@/lib/data/faqs";
import { Markdown } from "@/components/Markdown";

export function CategoryFaqs({ faqs }: { faqs: Faq[] }) {
  if (faqs.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="font-heading text-xl font-bold uppercase tracking-wide text-ink">
        Frequently Asked Questions
      </h2>
      <div className="mt-4 divide-y divide-smoke border-t border-smoke">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-4">
            <summary className="cursor-pointer list-none font-heading text-sm font-bold text-ink marker:content-none">
              <span className="flex items-center justify-between">
                {faq.question}
                <span className="ml-4 shrink-0 text-charcoal group-open:rotate-45">+</span>
              </span>
            </summary>
            <div className="mt-3">
              <Markdown>{faq.answer_md}</Markdown>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
