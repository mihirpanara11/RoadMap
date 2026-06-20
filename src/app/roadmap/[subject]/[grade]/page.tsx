import Link from "next/link";
import { ArrowLeft, BookOpen, FileQuestion, FileText } from "lucide-react";
import { getSubjectData, getSubject } from "@/lib/data";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import RoadmapClient from "./RoadmapClient";

export async function generateMetadata({ params }: { params: { subject: string; grade: string } }): Promise<Metadata> {
  const subject = getSubject(params.subject);
  const name = subject?.name || params.subject;
  return {
    title: `Class ${params.grade} ${name} Roadmap - StudyPath`,
    description: `Interactive study roadmap for Class ${params.grade} ${name}.`,
  };
}

export default function RoadmapPage({ params }: { params: { subject: string; grade: string } }) {
  const gradeNum = parseInt(params.grade);
  const data = getSubjectData(params.subject, gradeNum);
  const subject = getSubject(params.subject);

  if (!data || !subject) notFound();

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Link href={`/subject/${params.subject}`} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-primary-600 mb-6 transition">
        <ArrowLeft className="w-4 h-4" /> Back to {subject.name}
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            {subject.name}
          </div>
          <h1 className="text-3xl font-extrabold text-slate-800">
            Class {params.grade} {subject.name} Roadmap
          </h1>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/roadmap/${params.subject}/${params.grade}/practice`}
            className="inline-flex items-center gap-1.5 text-sm bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl hover:border-primary-300 hover:text-primary-600 transition"
          >
            <FileQuestion className="w-4 h-4" /> Practice
          </Link>
          <Link
            href={`/roadmap/${params.subject}/${params.grade}/notes`}
            className="inline-flex items-center gap-1.5 text-sm bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl hover:border-primary-300 hover:text-primary-600 transition"
          >
            <FileText className="w-4 h-4" /> Notes
          </Link>
        </div>
      </div>

      <RoadmapClient
        subject={params.subject}
        grade={gradeNum}
        chapters={data.chapters}
        subjectName={subject.name}
      />
    </div>
  );
}
