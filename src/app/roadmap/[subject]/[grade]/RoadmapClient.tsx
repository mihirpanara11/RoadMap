"use client";

import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import FAQAccordion from "@/components/FAQAccordion";
import type { Chapter, ChapterStatus } from "@/lib/types";
import { 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  Compass, 
  Sparkles,
  Award,
  Clock,
  Flame
} from "lucide-react";

const RoadmapDiagram = dynamic(() => import("@/components/RoadmapDiagram"), {
  ssr: false,
  loading: () => (
    <div className="bg-slate-50 rounded-xl p-10 text-center text-sm text-slate-400 border border-dashed border-slate-200">
      Loading interactive roadmap diagram...
    </div>
  ),
});

interface Props {
  subject: string;
  grade: number;
  chapters: Chapter[];
  subjectName: string;
}

export default function RoadmapClient({ subject, grade, chapters, subjectName }: Props) {
  const [activeChapterId, setActiveChapterId] = useState<string>(chapters[0]?.id || "");
  const [chapterStatuses, setChapterStatuses] = useState<Record<string, ChapterStatus>>({});

  const statusStorageKey = `studypath-chapter-status-${subject}-${grade}`;

  // Load chapter progress statuses from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(statusStorageKey);
      if (saved) {
        setChapterStatuses(JSON.parse(saved));
      }
    } catch {}
  }, [statusStorageKey]);

  // Update a single chapter's status
  const updateChapterStatus = (chapterId: string, status: ChapterStatus) => {
    const next = { ...chapterStatuses, [chapterId]: status };
    setChapterStatuses(next);
    localStorage.setItem(statusStorageKey, JSON.stringify(next));
  };

  const activeChapter = useMemo(
    () => chapters.find((c) => c.id === activeChapterId) || chapters[0],
    [chapters, activeChapterId]
  );

  // Check if a chapter's prerequisites are completed
  const getPrerequisiteWarning = (chapter: Chapter) => {
    if (!chapter.prerequisites || chapter.prerequisites.length === 0) return null;
    
    const uncompleted = chapter.prerequisites.filter(
      (preqId) => chapterStatuses[preqId] !== "done"
    );

    if (uncompleted.length === 0) return null;

    const uncompletedTitles = uncompleted.map(
      (id) => chapters.find((c) => c.id === id)?.title || id
    );

    return uncompletedTitles;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Chapter-wise Sidebar List (lg:col-span-4) */}
      <div className="lg:col-span-4 space-y-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <h2 className="text-base font-extrabold text-slate-800 mb-1 flex items-center gap-2">
            <Compass className="w-5 h-5 text-primary-500" />
            Chapter-wise List
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Select a chapter below to view its custom topic learning roadmap.
          </p>

          <div className="space-y-2.5 max-h-[750px] overflow-y-auto pr-1">
            {chapters.map((ch) => {
              const isActive = ch.id === activeChapterId;
              const status = chapterStatuses[ch.id] || "not-started";
              const prereqUnmet = getPrerequisiteWarning(ch);

              return (
                <button
                  key={ch.id}
                  onClick={() => setActiveChapterId(ch.id)}
                  className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex flex-col gap-1.5 group ${
                    isActive
                      ? "border-primary-500 bg-primary-50/50 shadow-sm"
                      : "border-slate-100 bg-white hover:border-slate-200"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 w-full">
                    <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                      isActive 
                        ? "bg-primary-500 text-white" 
                        : "bg-slate-100 text-slate-500"
                    }`}>
                      Chapter {ch.order < 10 ? `0${ch.order}` : ch.order}
                    </span>
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 mt-1.5 ${
                      status === "done"
                        ? "bg-accent-500 ring-4 ring-accent-50"
                        : status === "learning"
                        ? "bg-yellow-400 ring-4 ring-yellow-50"
                        : "bg-slate-300"
                    }`} />
                  </div>

                  <h3 className={`text-sm font-bold leading-snug group-hover:text-primary-600 transition-colors ${
                    isActive ? "text-primary-800" : "text-slate-800"
                  }`}>
                    {ch.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                      ch.difficulty === "Easy"
                        ? "bg-emerald-50 text-emerald-700"
                        : ch.difficulty === "Medium"
                        ? "bg-yellow-50 text-yellow-800"
                        : "bg-red-50 text-red-700"
                    }`}>
                      {ch.difficulty || "Medium"}
                    </span>
                    {ch.weightage && (
                      <span className="text-[10px] font-bold bg-slate-50 text-slate-600 px-2 py-0.5 rounded-md border border-slate-100">
                        {ch.weightage}
                      </span>
                    )}
                  </div>

                  {prereqUnmet && (
                    <div className="mt-2 flex items-center gap-1 text-[10px] text-amber-600 font-bold bg-amber-50 px-2 py-1 rounded-md border border-amber-100 w-fit">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      Prereq: {prereqUnmet[0]}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Roadmap Area (lg:col-span-8) */}
      <div className="lg:col-span-8 space-y-6">
        {activeChapter ? (
          <>
            {/* Active Chapter Header & Metadata */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-primary-600 bg-primary-50 px-2.5 py-1 rounded-lg">
                      Chapter {activeChapter.order}
                    </span>
                    {chapterStatuses[activeChapter.id] === "done" && (
                      <span className="inline-flex items-center gap-1 text-xs text-accent-700 font-bold bg-accent-50 px-2.5 py-1 rounded-lg border border-accent-100">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Completed
                      </span>
                    )}
                  </div>
                  <h1 className="text-2xl font-extrabold text-slate-900 leading-tight">
                    {activeChapter.title}
                  </h1>
                </div>

                {/* Badges bar */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-600 bg-slate-50 border border-slate-150 px-3 py-2 rounded-xl">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span>{activeChapter.estimatedTime || "6 Hours"}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-600 bg-slate-50 border border-slate-150 px-3 py-2 rounded-xl">
                    <Award className="w-4 h-4 text-slate-500" />
                    <span>{activeChapter.weightage || "5 Marks"}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-500 leading-relaxed font-medium">
                {activeChapter.description}
              </p>

              {/* Prerequisites warning alert banner */}
              {getPrerequisiteWarning(activeChapter) && (
                <div className="flex items-start gap-3 bg-amber-50/70 border border-amber-200 p-4 rounded-xl">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-xs font-extrabold text-amber-800 uppercase tracking-wider">
                      ⚠️ Prerequisite Alert!
                    </h4>
                    <p className="text-xs text-amber-700 leading-relaxed">
                      Before starting <strong>{activeChapter.title}</strong>, it is highly recommended to complete:{" "}
                      <span className="font-extrabold text-amber-900">
                        {getPrerequisiteWarning(activeChapter)?.join(", ")}
                      </span>. Having these basics down will make learning much smoother!
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Interactive ReactFlow Subtopics Roadmap Diagram */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
              <h2 className="text-base font-extrabold text-slate-800 mb-1 flex items-center gap-2">
                <Flame className="w-5 h-5 text-yellow-500" />
                Subtopics Roadmap
              </h2>
              <p className="text-xs text-slate-400 mb-6">
                Tapping any box below opens a <strong>Left Slider</strong> containing theory notes, checklist tasks, and official syllabus reference links.
              </p>

              <RoadmapDiagram
                subject={subject}
                grade={grade}
                chapter={activeChapter}
                onChapterProgressChange={updateChapterStatus}
              />
            </div>

            {/* Chapter Explainer Section */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
              <h2 className="text-lg font-extrabold text-slate-800 mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary-500" />
                What will I learn in Class {grade} {subjectName}?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                This study path covers all topics in the NCERT syllabus of <strong>{subjectName}</strong> for Class {grade}.
                Each chapter builds on top of the other, forming a coherent sequence of logic.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                By choosing a chapter from the sidebar list, you load its visual micro-roadmap. It acts as a guide to master the chapter:
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-600 pl-2 mb-4 font-medium">
                <li>Study the <strong>Yellow Topics</strong> in order.</li>
                <li>Verify your knowledge in the <strong>Dark Checkpoints</strong> with tests.</li>
                <li>Mark your progress and review detailed web guides to clear up doubts.</li>
              </ul>
              <p className="text-sm text-slate-600 leading-relaxed">
                As you mark subtopics complete, the progress bar moves automatically. Ready to master {subjectName}? Pick a chapter and begin!
              </p>
            </div>

            {/* FAQ section */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
              <h2 className="text-lg font-extrabold text-slate-800 mb-1 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary-500" />
                Frequently Asked Questions
              </h2>
              <p className="text-xs text-slate-400 mb-6">Common tips on preparing for CBSE and State board syllabi.</p>
              <FAQAccordion />
            </div>
          </>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
            No chapter selected. Please pick a chapter from the sidebar list.
          </div>
        )}
      </div>
    </div>
  );
}
