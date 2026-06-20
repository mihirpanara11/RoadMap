import Link from "next/link";
import { ArrowLeft, FileText, ExternalLink } from "lucide-react";
import { getSubjectData, getSubject, getNotes } from "@/lib/data";
import { notFound } from "next/navigation";

export default function NotesPage({ params }: { params: { subject: string; grade: string } }) {
  const gradeNum = parseInt(params.grade);
  const data = getSubjectData(params.subject, gradeNum);
  const subject = getSubject(params.subject);
  const notesData = getNotes(params.subject, gradeNum);

  if (!data || !subject) notFound();

  const chapterMap = new Map(data.chapters.map((c) => [c.id, c.title]));

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <Link
        href={`/roadmap/${params.subject}/${params.grade}`}
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-primary-600 mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Roadmap
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 rounded-xl bg-accent-50 text-accent-600">
          <FileText className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Notes & Resources</h1>
          <p className="text-sm text-slate-500">Class {params.grade} {subject.name}</p>
        </div>
      </div>

      {notesData && notesData.notes.length > 0 ? (
        <div className="space-y-6">
          {notesData.notes.map((entry) => (
            <div key={entry.chapterId} className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
              <div className="bg-slate-50 px-5 py-3 border-b border-slate-100">
                <h3 className="font-bold text-slate-700 text-sm">
                  {chapterMap.get(entry.chapterId) || entry.chapterId}
                </h3>
              </div>
              <div className="p-5 space-y-4">
                {entry.notes.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Key Points</h4>
                    <ul className="space-y-1.5">
                      {entry.notes.map((n, i) => (
                        <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                          <span className="text-primary-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" />
                          {n}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {entry.links.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Useful Links</h4>
                    <div className="flex flex-wrap gap-2">
                      {entry.links.map((link, i) => (
                        <a
                          key={i}
                          href={link.url}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-primary-600 bg-primary-50 px-3 py-1.5 rounded-lg hover:bg-primary-100 transition"
                        >
                          <ExternalLink className="w-3 h-3" />
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-600 mb-2">No notes yet</h3>
          <p className="text-sm text-slate-400">Notes for this subject are being prepared.</p>
        </div>
      )}
    </div>
  );
}
