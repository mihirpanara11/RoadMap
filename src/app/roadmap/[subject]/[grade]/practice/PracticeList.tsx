"use client";

import { useState } from "react";
import { ChevronDown, Lightbulb } from "lucide-react";
import type { Question } from "@/lib/types";

interface Props {
  questions: Question[];
  chapterMap: Map<string, string>;
}

export default function PracticeList({ questions, chapterMap }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const grouped: Record<string, Question[]> = {};
  questions.forEach((q) => {
    if (!grouped[q.chapterId]) grouped[q.chapterId] = [];
    grouped[q.chapterId].push(q);
  });

  return (
    <div className="space-y-6">
      {Object.entries(grouped).map(([chapterId, qs]) => (
        <div key={chapterId} className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <div className="bg-slate-50 px-5 py-3 border-b border-slate-100">
            <h3 className="font-bold text-slate-700 text-sm">
              {chapterMap.get(chapterId) || chapterId}
            </h3>
          </div>
          <div className="divide-y divide-slate-50">
            {qs.map((q) => (
              <div key={q.id}>
                <button
                  onClick={() => setExpanded(expanded === q.id ? null : q.id)}
                  className="w-full flex items-start gap-3 px-5 py-4 text-left hover:bg-slate-50 transition"
                >
                  <Lightbulb className="w-4 h-4 text-yellow-500 mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-700 flex-1 leading-relaxed">{q.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 mt-0.5 shrink-0 transition-transform ${
                      expanded === q.id ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expanded === q.id && (
                  <div className="px-5 pb-4 pl-12">
                    <div className="bg-accent-50 border border-accent-200 rounded-xl p-4 text-sm text-accent-800 whitespace-pre-line leading-relaxed">
                      {q.answer}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
