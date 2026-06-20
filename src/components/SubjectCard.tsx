import Link from "next/link";
import { Calculator, FlaskConical, Globe, BookOpen, Monitor } from "lucide-react";
import type { Subject } from "@/lib/types";

const iconMap: Record<string, React.ReactNode> = {
  Calculator: <Calculator className="w-8 h-8" />,
  FlaskConical: <FlaskConical className="w-8 h-8" />,
  Globe: <Globe className="w-8 h-8" />,
  BookOpen: <BookOpen className="w-8 h-8" />,
  Monitor: <Monitor className="w-8 h-8" />,
};

const colorMap: Record<string, string> = {
  mathematics: "from-blue-500 to-blue-600",
  science: "from-emerald-500 to-emerald-600",
  "social-studies": "from-orange-500 to-orange-600",
  english: "from-purple-500 to-purple-600",
  "computer-science": "from-cyan-500 to-cyan-600",
};

interface Props {
  subject: Subject;
}

export default function SubjectCard({ subject }: Props) {
  const minGrade = Math.min(...subject.grades);
  const maxGrade = Math.max(...subject.grades);

  return (
    <Link
      href={`/subject/${subject.id}`}
      className="group bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-xl hover:border-slate-200 transition-all duration-300"
    >
      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${colorMap[subject.id] || "from-blue-500 to-blue-600"} text-white mb-4`}>
        {iconMap[subject.icon] || <BookOpen className="w-8 h-8" />}
      </div>
      <h3 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-primary-600 transition-colors">
        {subject.name}
      </h3>
      <p className="text-sm text-slate-500 mb-3">{subject.description}</p>
      <span className="text-xs font-medium text-primary-500 bg-primary-50 px-3 py-1 rounded-full">
        Grades {minGrade}–{maxGrade}
      </span>
    </Link>
  );
}
