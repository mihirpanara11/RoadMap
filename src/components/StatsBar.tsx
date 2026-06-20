import { BookOpen, CheckCircle, Users } from "lucide-react";

const stats = [
  { icon: BookOpen, label: "Topics Covered", value: "240+" },
  { icon: CheckCircle, label: "Practice Questions", value: "1,200+" },
  { icon: Users, label: "Students Using This", value: "15,000+" },
];

export default function StatsBar() {
  return (
    <section className="bg-white border-y border-slate-100 py-10">
      <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center gap-4 justify-center sm:justify-start">
            <div className="p-2.5 rounded-xl bg-primary-50 text-primary-600">
              <s.icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-800">{s.value}</div>
              <div className="text-sm text-slate-500">{s.label}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
