import { Clock, FileText } from "lucide-react";

const updates = [
  { subject: "Mathematics", grade: 10, chapter: "Real Numbers", action: "Added practice questions", date: "2 days ago" },
  { subject: "Science", grade: 10, chapter: "Chemical Reactions", action: "Updated video links", date: "5 days ago" },
  { subject: "Mathematics", grade: 9, chapter: "Polynomials", action: "New notes added", date: "1 week ago" },
  { subject: "Science", grade: 10, chapter: "Life Processes", action: "Added MCQ bank", date: "1 week ago" },
  { subject: "English", grade: 10, chapter: "Grammar", action: "Roadmap published", date: "2 weeks ago" },
];

export default function RecentlyUpdated() {
  return (
    <section className="py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary-500" />
          Recently Updated
        </h2>
        <div className="space-y-2">
          {updates.map((u, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-100 px-5 py-3.5 flex items-center justify-between gap-4 hover:border-primary-100 transition">
              <div className="flex items-center gap-3 min-w-0">
                <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="text-sm text-slate-700 truncate">
                  <span className="font-semibold">{u.subject}</span> (Grade {u.grade}) — {u.chapter}
                </span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs text-primary-600 bg-primary-50 px-2.5 py-1 rounded-full">{u.action}</span>
                <span className="text-xs text-slate-400">{u.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
