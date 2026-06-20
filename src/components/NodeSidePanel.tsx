"use client";

import { X, CheckSquare, ExternalLink, Play, FileText, BookmarkCheck } from "lucide-react";
import type { SubtopicDetail, ChapterStatus } from "@/lib/types";

interface Props {
  subtopic: SubtopicDetail;
  status: ChapterStatus;
  onStatusChange: (status: ChapterStatus) => void;
  onClose: () => void;
}

export default function NodeSidePanel({ subtopic, status, onStatusChange, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex justify-start">
      {/* Dark overlay */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
      />
      
      {/* Left drawer panel */}
      <div className="relative w-full max-w-md bg-white h-full overflow-y-auto shadow-2xl flex flex-col border-r border-slate-200 animate-slide-right">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-5 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg ${
              subtopic.type === "checkpoint" 
                ? "bg-slate-900 text-white" 
                : subtopic.type === "info" 
                ? "bg-slate-100 text-slate-700" 
                : "bg-yellow-100 text-yellow-800"
            }`}>
              <BookmarkCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {subtopic.type === "checkpoint" 
                  ? "Practice Checkpoint" 
                  : subtopic.type === "info" 
                  ? "Reference Info" 
                  : "Key Topic to Learn"
                }
              </span>
              <h2 className="text-lg font-bold text-slate-800 line-clamp-1">{subtopic.title}</h2>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-1.5 hover:bg-slate-100 rounded-lg transition text-slate-400 hover:text-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 flex-1">
          {/* Status Tracker */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Personal Progress Tracker
            </h3>
            <div className="flex gap-2">
              {(["not-started", "learning", "done"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => onStatusChange(s)}
                  className={`flex-1 text-xs font-semibold py-2 rounded-xl border-2 transition-all ${
                    status === s
                      ? s === "not-started"
                        ? "border-slate-400 bg-slate-200 text-slate-800 font-bold scale-102"
                        : s === "learning"
                        ? "border-yellow-500 bg-yellow-100 text-yellow-800 font-bold scale-102"
                        : "border-accent-500 bg-accent-100 text-accent-800 font-bold scale-102"
                      : "border-slate-200 bg-white text-slate-400 hover:border-slate-300"
                  }`}
                >
                  {s === "not-started" ? "Not Started" : s === "learning" ? "Learning" : "Done"}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Description</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">{subtopic.description}</p>
          </div>

          {/* Theory Study Notes */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Theory & Study Notes</h3>
            <div className="space-y-2">
              {subtopic.notes.map((note, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-slate-50/50 p-3.5 rounded-xl border border-slate-100">
                  <CheckSquare className="w-4 h-4 text-accent-500 mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-600 leading-relaxed">{note}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Theory Links & Resources */}
          {subtopic.theoryLinks && subtopic.theoryLinks.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Theory & Web Resources</h3>
              <div className="grid grid-cols-1 gap-2">
                {subtopic.theoryLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-sm text-primary-700 bg-primary-50 hover:bg-primary-100 px-4 py-3 rounded-xl transition border border-primary-100 hover:border-primary-200 group"
                  >
                    <div className="flex items-center gap-2.5">
                      {link.label.toLowerCase().includes("video") ? (
                        <Play className="w-4 h-4 text-primary-500 shrink-0" />
                      ) : link.label.toLowerCase().includes("pdf") ? (
                        <FileText className="w-4 h-4 text-primary-500 shrink-0" />
                      ) : (
                        <ExternalLink className="w-4 h-4 text-primary-500 shrink-0" />
                      )}
                      <span className="font-semibold">{link.label}</span>
                    </div>
                    <span className="text-xs text-primary-500 group-hover:translate-x-0.5 transition-transform">
                      Read Theory &rarr;
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
