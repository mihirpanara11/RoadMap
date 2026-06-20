import { GraduationCap, ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50 py-20 sm:py-28">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary-300 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-300 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <GraduationCap className="w-4 h-4" />
          For Grades 6–12
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-4">
          Plan your study path,<br />
          <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">one topic at a time</span>
        </h1>
        <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto mb-8">
          Interactive subject-wise roadmaps for school students. Follow structured paths,
          track your progress, and master every chapter with confidence.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#subjects"
            className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-700 transition shadow-lg shadow-primary-200"
          >
            Explore Subjects
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#grades"
            className="inline-flex items-center gap-2 bg-white text-slate-700 px-6 py-3 rounded-xl font-semibold border border-slate-200 hover:border-primary-300 hover:text-primary-600 transition"
          >
            Pick Your Grade
          </a>
        </div>
      </div>
    </section>
  );
}
