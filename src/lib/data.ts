import { SubjectData, SubjectsList, PracticeData, NotesData, Chapter, SubtopicDetail } from "./types";
import math10 from "../../data/mathematics-grade-10.json";
import sci10 from "../../data/science-grade-10.json";
import subjects from "../../data/subjects.json";
import practiceMath10 from "../../data/practice-questions-math-10.json";
import notesMath10 from "../../data/notes-math-10.json";

const dataMap: Record<string, SubjectData> = {
  "mathematics-10": math10 as SubjectData,
  "science-10": sci10 as SubjectData,
};

// Procedural generator to enrich chapters with detailed subtopics if they are missing
function enrichChapter(chapter: Chapter): Chapter {
  if (chapter.subtopicDetails && chapter.subtopicDetails.length > 0) {
    // Already has handcrafted details
    return chapter;
  }

  // Ensure default metadata
  const difficulty = chapter.difficulty || (chapter.order % 3 === 0 ? "Hard" : chapter.order % 2 === 0 ? "Medium" : "Easy");
  const estimatedTime = chapter.estimatedTime || `${chapter.order * 2 + 2} Hours`;
  const weightage = chapter.weightage || `${Math.floor(Math.random() * 4) + 4} Marks (${Math.floor(Math.random() * 5) + 5}%)`;

  // Generate subtopic details based on raw subtopics array
  const subtopicsList = chapter.subtopics.length > 0 ? chapter.subtopics : ["Introduction", "Core Concepts", "Advanced Application", "Exam Exercises"];
  const subtopicDetails: SubtopicDetail[] = [];

  // 1. Add introductory info card
  const introId = `${chapter.id}-intro`;
  subtopicDetails.push({
    id: introId,
    title: `Introduction to ${chapter.title}`,
    type: "info",
    description: `A fundamental refresher and warm-up for ${chapter.title}. Learn why this topic matters and its real-world connections.`,
    notes: [
      `Understand the basic definitions and historical context of ${chapter.title}.`,
      "Recall key formulas and theorems from previous classes.",
      "Explore practical real-life applications in engineering, nature, and daily life."
    ],
    theoryLinks: [
      { "label": "NCERT Online Textbooks", "url": "https://ncert.nic.in/" },
      { "label": "Khan Academy India Class 10", "url": "https://www.khanacademy.org" }
    ]
  });

  // 2. Add topic cards for each raw subtopic
  let prevId = introId;
  subtopicsList.forEach((sub, idx) => {
    const topicId = `${chapter.id}-topic-${idx}`;
    subtopicDetails.push({
      id: topicId,
      title: sub,
      type: "topic",
      description: `Detailed exploration of ${sub}. Master formulas, graphical interpretations, and solve standard numericals.`,
      notes: [
        `Learn the core concept of ${sub} with detailed diagrams.`,
        `Derive key equations and practice step-by-step solutions for CBSE textbook examples.`,
        "Avoid common pitfalls and conceptual errors often made in examinations."
      ],
      theoryLinks: [
        { "label": `Learn ${sub} on GeeksforGeeks`, "url": "https://www.geeksforgeeks.org" },
        { "label": `${sub} Tutorial & Solutions`, "url": "#" }
      ],
      prerequisites: [prevId]
    });
    prevId = topicId;
  });

  // 3. Add a final exam checkpoint card
  subtopicDetails.push({
    id: `${chapter.id}-checkpoint`,
    title: `${chapter.title} Practice Checkpoint`,
    type: "checkpoint",
    description: `Evaluate your knowledge of ${chapter.title} using board exam papers, mock quizzes, and standard problems.`,
    notes: [
      `Attempt all NCERT Exercise problems for ${chapter.title}.`,
      "Solve the past 5 years' board questions on this specific topic.",
      "Self-Evaluate: Are you able to complete these questions within the standard exam time limits?"
    ],
    theoryLinks: [
      { "label": "Mock Practice Questions", "url": "#" }
    ],
    prerequisites: [prevId]
  });

  return {
    ...chapter,
    difficulty,
    estimatedTime,
    weightage,
    subtopicDetails
  };
}

export function getSubjectData(subject: string, grade: number): SubjectData | null {
  const key = `${subject}-${grade}`;
  const rawData = dataMap[key];
  if (!rawData) return null;

  // Clone and enrich each chapter
  const enrichedChapters = rawData.chapters.map(enrichChapter);
  return {
    ...rawData,
    chapters: enrichedChapters
  };
}

export function getSubjectsList(): SubjectsList {
  return subjects as SubjectsList;
}

export function getSubject(subjectId: string) {
  return (subjects as SubjectsList).subjects.find((s) => s.id === subjectId) || null;
}

export function getAvailableGrades(subjectId: string): number[] {
  const subj = getSubject(subjectId);
  return subj ? subj.grades : [];
}

export function getPracticeQuestions(subject: string, grade: number): PracticeData | null {
  if (subject === "mathematics" && grade === 10) return practiceMath10 as PracticeData;
  return null;
}

export function getNotes(subject: string, grade: number): NotesData | null {
  if (subject === "mathematics" && grade === 10) return notesMath10 as NotesData;
  return null;
}
