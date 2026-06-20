import Link from "next/link";
import { ArrowLeft, FileQuestion } from "lucide-react";
import { getSubjectData, getSubject, getPracticeQuestions } from "@/lib/data";
import { notFound } from "next/navigation";
import PracticeList from "./PracticeList";

export default function PracticePage({ params }: { params: { subject: string; grade: string } }) {
  const gradeNum = parseInt(params.grade);
  const data = getSubjectData(params.subject, gradeNum);
  const subject = getSubject(params.subject);
  const practice = getPracticeQuestions(params.subject, gradeNum);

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
        <div className="p-2.5 rounded-xl bg-primary-50 text-primary-600">
          <FileQuestion className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Practice Questions</h1>
          <p className="text-sm text-slate-500">Class {params.grade} {subject.name}</p>
        </div>
      </div>

      {practice && practice.questions.length > 0 ? (
        <PracticeList questions={practice.questions} chapterMap={chapterMap} />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
          <FileQuestion className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-600 mb-2">No questions yet</h3>
          <p className="text-sm text-slate-400">Practice questions for this subject are being prepared.</p>
        </div>
      )}
    </div>
  );
}
