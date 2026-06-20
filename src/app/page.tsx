"use client";

import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import GradeSelector from "@/components/GradeSelector";
import SubjectCard from "@/components/SubjectCard";
import RecentlyUpdated from "@/components/RecentlyUpdated";
import { getSubjectsList } from "@/lib/data";

export default function HomePage() {
  const { subjects } = getSubjectsList();

  return (
    <>
      <HeroSection />
      <StatsBar />

      <section id="grades" className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Choose Your Grade</h2>
          <p className="text-slate-500 mb-6">Select your class to get started with the right study plan</p>
          <div className="max-w-lg mx-auto">
            <GradeSelector
              selected={10}
              onChange={() => {
                const el = document.getElementById("subjects");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            />
          </div>
        </div>
      </section>

      <section id="subjects" className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Subject Roadmaps</h2>
          <p className="text-slate-500 mb-8">Pick a subject and start your learning journey</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((s) => (
              <SubjectCard key={s.id} subject={s} />
            ))}
          </div>
        </div>
      </section>

      <RecentlyUpdated />
    </>
  );
}
