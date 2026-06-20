"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How long should I take to finish a subject?",
    a: "It depends on your pace and schedule. A typical chapter takes 1-2 weeks to master if you study consistently for 45 minutes daily. We recommend spending 8-12 weeks per subject per grade.",
  },
  {
    q: "What if I'm behind the syllabus?",
    a: "Don't worry! Use the roadmap to identify gaps in your understanding. Start with foundational chapters (those with no prerequisites) and work your way up. The progress tracker helps you see how far you've come.",
  },
  {
    q: "Is this aligned with NCERT / CBSE curriculum?",
    a: "Yes! Our roadmaps are designed based on the NCERT syllabus followed by CBSE and many state boards across India. We cover all topics as per the official curriculum.",
  },
  {
    q: "Can I use this for exam preparation?",
    a: "Absolutely. Each chapter includes practice questions, notes, and resources. Use the roadmap as a revision checklist — mark chapters as 'Done' only when you're confident with the topic.",
  },
  {
    q: "How is progress saved?",
    a: "Your progress is saved locally in your browser using localStorage. It stays even if you close the tab or refresh. Clearing browser data will reset it.",
  },
  {
    q: "Are there practice questions for every chapter?",
    a: "We're continuously adding practice questions. Currently, Mathematics has the most comprehensive question bank. Other subjects are being updated regularly.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="max-w-3xl mx-auto">
      {faqs.map((faq, i) => (
        <div key={i} className="border-b border-slate-200 last:border-0">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex items-center justify-between py-4 text-left text-sm font-medium text-slate-700 hover:text-primary-600 transition"
          >
            {faq.q}
            <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`} />
          </button>
          {openIndex === i && (
            <div className="pb-4 text-sm text-slate-500 leading-relaxed">{faq.a}</div>
          )}
        </div>
      ))}
    </div>
  );
}
