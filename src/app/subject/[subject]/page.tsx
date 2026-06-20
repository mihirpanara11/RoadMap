import Link from "next/link";
import { ArrowLeft, BookOpen, GraduationCap } from "lucide-react";
import { getSubject, getAvailableGrades } from "@/lib/data";
import { notFound } from "next/navigation";
import { Calculator, FlaskConical, Globe, Monitor } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Calculator: <Calculator className="w-12 h-12" />,
  FlaskConical: <FlaskConical className="w-12 h-12" />,
  Globe: <Globe className="w-12 h-12" />,
  BookOpen: <BookOpen className="w-12 h-12" />,
  Monitor: <Monitor className="w-12 h-12" />,
};

const colorMap: Record<string, string> = {
  mathematics: "from-blue-500 to-blue-600",
  science: "from-emerald-500 to-emerald-600",
  "social-studies": "from-orange-500 to-orange-600",
  english: "from-purple-500 to-purple-600",
  "computer-science": "from-cyan-500 to-cyan-600",
};

export default function SubjectPage({ params }: { params: { subject: string } }) {
  const subject = getSubject(params.subject);
  if (!subject) notFound();

  const grades = getAvailableGrades(params.subject);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-primary-600 mb-8 transition">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>

      <div className="flex items-center gap-5 mb-10">
        <div className={`p-4 rounded-2xl bg-gradient-to-br ${colorMap[params.subject] || "from-blue-500 to-blue-600"} text-white`}>
          {iconMap[subject.icon] || <BookOpen className="w-12 h-12" />}
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800">{subject.name}</h1>
          <p className="text-slate-500 mt-1">{subject.description}</p>
        </div>
      </div>

      <h2 className="text-xl font-bold text-slate-700 mb-5 flex items-center gap-2">
        <GraduationCap className="w-5 h-5 text-primary-500" />
        Available Grades
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {grades.map((g) => (
          <Link
            key={g}
            href={`/roadmap/${params.subject}/${g}`}
            className="group bg-white rounded-2xl border border-slate-100 p-6 text-center hover:shadow-lg hover:border-primary-200 transition-all"
          >
            <div className="text-3xl font-extrabold text-primary-600 group-hover:scale-110 transition-transform">
              {g}
            </div>
            <div className="text-sm text-slate-500 mt-1">Grade {g}</div>
            <div className="text-xs text-primary-500 mt-2 opacity-0 group-hover:opacity-100 transition-opacity font-medium">
              View Roadmap &rarr;
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
