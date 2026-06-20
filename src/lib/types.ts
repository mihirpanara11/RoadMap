export interface Chapter {
  id: string;
  title: string;
  description: string;
  order: number;
  prerequisites: string[];
  subtopics: string[];
  resources: Resource[];
  // Enhanced metadata for roadmap.sh style chapter roadmaps
  difficulty?: "Easy" | "Medium" | "Hard";
  estimatedTime?: string;
  weightage?: string;
  subtopicDetails?: SubtopicDetail[];
}

export interface SubtopicDetail {
  id: string;
  title: string;
  type: "topic" | "checkpoint" | "info"; // yellow, black/dark, or info card
  description: string;
  notes: string[]; // Detailed theory bullets/notes
  theoryLinks: Resource[];
  prerequisites?: string[]; // Intra-chapter dependencies
}

export interface Resource {
  label: string;
  url: string;
}

export interface SubjectData {
  subject: string;
  grade: number;
  chapters: Chapter[];
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: string;
  grades: number[];
}

export interface SubjectsList {
  subjects: Subject[];
}

export interface Question {
  id: string;
  chapterId: string;
  question: string;
  answer: string;
}

export interface PracticeData {
  subject: string;
  grade: number;
  questions: Question[];
}

export interface NoteEntry {
  chapterId: string;
  notes: string[];
  links: Resource[];
}

export interface NotesData {
  subject: string;
  grade: number;
  notes: NoteEntry[];
}

export type ChapterStatus = "not-started" | "learning" | "done";

export interface Progress {
  [chapterId: string]: ChapterStatus;
}

export interface SubtopicProgress {
  [subtopicId: string]: ChapterStatus;
}
