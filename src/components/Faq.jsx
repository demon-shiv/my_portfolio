// src/components/Faq.jsx
// FAQ section with matching FAQPage structured data (rendered into the static HTML at build time).
import { faqs } from "../data/faq";

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(item => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
};

export default function Faq() {
    return (
        <section id="faq" aria-labelledby="faq-heading" className="px-5 py-24 md:px-10 lg:px-20">
            <div className="mx-auto max-w-4xl">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[4px] text-red-500">FAQ</p>
                <h2 id="faq-heading" className="text-4xl font-bold md:text-5xl">
                    Frequently Asked <span className="text-red-500">Questions</span>
                </h2>

                <div className="mt-10 divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
                    {faqs.map(item => (
                        <details key={item.question} className="group">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-semibold transition-colors hover:text-red-500 [&::-webkit-details-marker]:hidden">
                                <h3 className="text-base md:text-lg">{item.question}</h3>
                                <span aria-hidden="true" className="text-xl text-red-500 transition-transform group-open:rotate-45">+</span>
                            </summary>
                            <p className="px-6 pb-6 text-sm leading-7 text-[var(--muted)] md:text-base">{item.answer}</p>
                        </details>
                    ))}
                </div>
            </div>

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
            />
        </section>
    );
}
