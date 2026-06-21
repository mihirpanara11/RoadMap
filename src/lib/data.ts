import { SubjectData, SubjectsList, PracticeData, NotesData, Chapter, SubtopicDetail } from "./types";
import math10Data from "../../data/mathematics-grade-10.json";
import sci10Data from "../../data/science-grade-10.json";
import subjects from "../../data/subjects.json";
import practiceMath10 from "../../data/practice-questions-math-10.json";
import notesMath10 from "../../data/notes-math-10.json";

const dataMap: Record<string, SubjectData> = {
  "mathematics-10": math10Data as SubjectData,
  "science-10": sci10Data as SubjectData,
};

// Deterministic chapter data for each subject across grades
const curriculumChapters: Record<string, Record<number, string[]>> = {
  mathematics: {
    6: ["Knowing Our Numbers", "Whole Numbers", "Playing with Numbers", "Basic Geometrical Ideas", "Understanding Elementary Shapes", "Integers", "Fractions", "Decimals", "Data Handling", "Mensuration", "Algebra", "Ratio and Proportion", "Symmetry", "Practical Geometry"],
    7: ["Integers", "Fractions and Decimals", "Data Handling", "Simple Equations", "Lines and Angles", "Triangles and Its Properties", "Congruence of Triangles", "Comparing Quantities", "Rational Numbers", "Perimeter and Area", "Algebraic Expressions", "Exponents and Powers", "Symmetry", "Visualising Solid Shapes"],
    8: ["Rational Numbers", "Linear Equations in One Variable", "Understanding Quadrilaterals", "Data Handling", "Squares and Square Roots", "Cubes and Cube Roots", "Comparing Quantities", "Algebraic Expressions and Identities", "Mensuration", "Exponents and Powers", "Direct and Inverse Proportions", "Factorisation", "Introduction to Graphs", "Playing with Numbers"],
    9: ["Number Systems", "Polynomials", "Coordinate Geometry", "Linear Equations in Two Variables", "Introduction to Euclid's Geometry", "Lines and Angles", "Triangles", "Quadrilaterals", "Circles", "Heron's Formula", "Surface Areas and Volumes", "Statistics", "Probability"],
    10: [],
    11: ["Sets", "Relations and Functions", "Trigonometric Functions", "Principle of Mathematical Induction", "Complex Numbers", "Linear Inequalities", "Permutations and Combinations", "Binomial Theorem", "Sequences and Series", "Straight Lines", "Conic Sections", "Introduction to 3D Geometry", "Limits and Derivatives", "Statistics", "Probability"],
    12: ["Relations and Functions", "Inverse Trigonometric Functions", "Matrices", "Determinants", "Continuity and Differentiability", "Applications of Derivatives", "Integrals", "Applications of Integrals", "Differential Equations", "Vector Algebra", "3D Geometry", "Linear Programming", "Probability"],
  },
  science: {
    6: ["Food: Where Does It Come From?", "Components of Food", "Fibre to Fabric", "Sorting Materials into Groups", "Separation of Substances", "Changes Around Us", "Getting to Know Plants", "Body Movements", "Living Organisms and Their Surroundings", "Motion and Measurement of Distances", "Light, Shadows and Reflections", "Electricity and Circuits", "Fun with Magnets", "Water", "Air Around Us", "Garbage In, Garbage Out"],
    7: ["Nutrition in Plants", "Nutrition in Animals", "Fibre to Fabric", "Heat", "Acids, Bases and Salts", "Physical and Chemical Changes", "Weather, Climate and Adaptations", "Winds, Storms and Cyclones", "Soil", "Respiration in Organisms", "Transportation in Animals and Plants", "Reproduction in Plants", "Motion and Time", "Electric Current and Its Effects", "Light"],
    8: ["Crop Production and Management", "Microorganisms: Friend and Foe", "Synthetic Fibres and Plastics", "Materials: Metals and Non-Metals", "Coal and Petroleum", "Combustion and Flame", "Conservation of Plants and Animals", "Cell: Structure and Functions", "Reproduction in Animals", "Reaching the Age of Adolescence", "Force and Pressure", "Friction", "Sound", "Chemical Effects of Electric Current", "Some Natural Phenomena", "Light"],
    9: ["Matter in Our Surroundings", "Is Matter Around Us Pure?", "Atoms and Molecules", "Structure of the Atom", "The Fundamental Unit of Life", "Tissues", "Motion", "Force and Laws of Motion", "Gravitation", "Work and Energy", "Sound", "Improvement in Food Resources"],
    10: [],
    11: ["Physical World", "Units and Measurements", "Motion in a Straight Line", "Motion in a Plane", "Laws of Motion", "Work, Energy and Power", "System of Particles", "Gravitation", "Mechanical Properties of Solids", "Mechanical Properties of Fluids", "Thermal Properties of Matter", "Thermodynamics", "Kinetic Theory", "Oscillations", "Waves"],
    12: ["Electric Charges and Fields", "Electrostatic Potential", "Current Electricity", "Moving Charges and Magnetism", "Magnetism and Matter", "Electromagnetic Induction", "Alternating Current", "Electromagnetic Waves", "Ray Optics", "Wave Optics", "Dual Nature of Radiation", "Atoms", "Nuclei", "Semiconductor Electronics"],
  },
  "social-studies": {
    6: ["What, Where, How and When?", "From Hunting to Growing Food", "In the Earliest Cities", "What Books and Burials Tell Us", "Kingdoms, Kings and Early Republic", "New Questions and Ideas", "Ashoka: The Emperor", "Vital Villages, Thriving Towns", "Traders, Kings and Pilgrims", "New Empires and Kingdoms", "Buildings, Paintings and Books", "The Earth in the Solar System", "Globe: Latitudes and Longitudes", "Motions of the Earth", "Maps", "Major Landforms", "Our Country: India"],
    7: ["Tracing Changes Through a Thousand Years", "New Kings and Kingdoms", "The Delhi Sultans", "The Mughal Empire", "Rulers and Buildings", "Towns, Traders and Craftspersons", "Tribes, Nomads and Settled Communities", "Devotional Paths", "The Making of Regional Cultures", "Eighteenth-Century Political Formations", "Environment", "Inside Our Earth", "Our Changing Earth", "Air", "Water", "Human Environment Interactions"],
    8: ["How, When and Where", "From Trade to Territory", "Ruling the Countryside", "Tribals, Dikus and the Vision", "When People Rebel", "Colonialism and the City", "Weavers, Iron Smelters and Factory Owners", "Civilising the Native", "Women, Caste and Reform", "The Changing World of Visual Arts", "The Making of the National Movement", "India After Independence", "Resources", "Land, Soil, Water", "Agriculture", "Industries", "Human Resources"],
    9: ["The French Revolution", "Socialism in Europe", "Nazism and the Rise of Hitler", "Forest Society and Colonialism", "Pastoralists in the Modern World", "India: Size and Location", "Physical Features of India", "Drainage", "Climate", "Natural Vegetation and Wildlife", "Population", "What is Democracy?", "Constitutional Design", "Electoral Politics", "Working of Institutions", "Democratic Rights"],
    10: ["The Rise of Nationalism in Europe", "Nationalism in India", "The Making of a Global World", "The Age of Industrialisation", "Print Culture and the Modern World", "Resources and Development", "Forest and Wildlife Resources", "Water Resources", "Agriculture", "Minerals and Energy Resources", "Manufacturing Industries", "Life Lines of National Economy", "Power Sharing", "Federalism", "Gender, Religion and Caste", "Political Parties", "Outcomes of Democracy", "Challenges to Democracy"],
  },
  english: {
    6: ["Nouns and Pronouns", "Verbs and Tenses", "Adjectives and Adverbs", "Prepositions and Conjunctions", "Sentence Structure", "Paragraph Writing", "Story Writing", "Reading Comprehension", "Poetry Appreciation", "Letter Writing"],
    7: ["Parts of Speech", "Tenses: Present, Past, Future", "Active and Passive Voice", "Direct and Indirect Speech", "Phrases and Clauses", "Essay Writing", "Diary Entry", "Notice Writing", "Comprehension Skills", "Poetic Devices"],
    8: ["Sentence Reordering", "Reported Speech", "Modals and Conditionals", "Subject-Verb Agreement", "Determiners and Articles", "Formal and Informal Letters", "Debate Writing", "Article Writing", "Reading for Inference", "Figures of Speech"],
    9: ["Tenses and Their Uses", "Voice and Narration", "Clauses and Complex Sentences", "Sentence Transformation", "Precis Writing", "Descriptive Writing", "Dialogue Writing", "Note Making", "Unseen Passages", "Literary Appreciation"],
    10: ["Grammar Revision", "Writing: Letters and Articles", "Writing: Stories and Reports", "Comprehension and Analysis", "Literature: Prose", "Literature: Poetry", "Literature: Drama", "Speaking and Listening Skills"],
  },
  "computer-science": {
    6: ["Introduction to Computers", "Parts of a Computer", "Operating Systems", "Word Processing", "Presentations", "Introduction to the Internet", "Email and Communication", "Scratch Programming", "Computer Ethics", "File Management"],
    7: ["Computer Hardware", "Software Types", "Advanced Word Processing", "Spreadsheets", "HTML Basics", "Internet Safety", "Collaborative Tools", "Logo Programming", "Data Representation", "Cyber Security"],
    8: ["Computer Networks", "Network Protocols", "Advanced Spreadsheets", "Database Concepts", "HTML and CSS", "JavaScript Basics", "App Development Intro", "Artificial Intelligence", "Cloud Computing", "Digital Citizenship"],
    9: ["Python Programming Basics", "Data Types and Variables", "Control Structures", "Functions and Modules", "Lists and Dictionaries", "File Handling", "Object-Oriented Programming", "Database Management", "Web Development Basics", "Networking Concepts"],
    10: ["Advanced Python", "Data Structures", "Exception Handling", "File I/O Operations", "Computer Networks", "HTML and CSS", "JavaScript", "SQL Queries", "Cyber Ethics", "Project Development"],
  },
};

function generateSubjectData(subject: string, grade: number): SubjectData {
  const subjectName = (subjects as SubjectsList).subjects.find((s) => s.id === subject)?.name || subject;
  const chapterTitles = curriculumChapters[subject]?.[grade] || generateGenericChapters(subject, grade);

  // Drop grade 10 from curriculum since we have JSON for that
  if (grade === 10) {
    // use empty and dataMap will handle it
    // This shouldn't be called for grade 10 since we have JSON
  }

  const chapters: Chapter[] = chapterTitles.map((title, i) => ({
    id: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    title,
    description: `Master the concepts of ${title} as per the Class ${grade} ${subjectName} curriculum. This chapter covers key topics, formulas, and applications.`,
    order: i + 1,
    prerequisites: i > 0 ? [chapterTitles[i - 1].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")] : [],
    subtopics: generateDefaultSubtopics(title),
    resources: [
      { label: "NCERT Textbook", url: "https://ncert.nic.in/" },
      { label: "Reference Video", url: "#" },
      { label: "Practice Questions", url: "#" },
    ],
  }));

  return {
    subject: subjectName,
    grade,
    chapters,
  };
}

function generateGenericChapters(subject: string, grade: number): string[] {
  const prefix = `Grade ${grade}`;
  const genericTopics = [
    "Fundamentals",
    "Core Concepts",
    "Topics and Theories",
    "Applications and Examples",
    "Advanced Problems",
    "Revision and Practice",
  ];
  return genericTopics.map((t) => `${prefix} ${t}`);
}

function generateDefaultSubtopics(chapterTitle: string): string[] {
  return [
    `Introduction to ${chapterTitle}`,
    `Key Concepts of ${chapterTitle}`,
    `Problem Solving in ${chapterTitle}`,
    `Advanced Applications`,
  ];
}

function enrichChapter(chapter: Chapter): Chapter {
  if (chapter.subtopicDetails && chapter.subtopicDetails.length > 0) {
    return chapter;
  }

  const difficulty: "Easy" | "Medium" | "Hard" = chapter.order % 3 === 0 ? "Hard" : chapter.order % 2 === 0 ? "Medium" : "Easy";
  const estimatedTime = `${chapter.order * 2 + 2} Hours`;
  const weightage = `${(chapter.order % 6) + 4} Marks (${(chapter.order % 5) + 5}%)`;

  const subtopicsList = chapter.subtopics.length > 0 ? chapter.subtopics : ["Introduction", "Core Concepts", "Advanced Application", "Exam Exercises"];
  const subtopicDetails: SubtopicDetail[] = [];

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
      { label: "NCERT Online Textbooks", url: "https://ncert.nic.in/" },
      { label: "Khan Academy India", url: "https://www.khanacademy.org" }
    ]
  });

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
        { label: `Learn ${sub} on GeeksforGeeks`, url: "https://www.geeksforgeeks.org" },
        { label: `${sub} Tutorial & Solutions`, url: "#" }
      ],
      prerequisites: [prevId]
    });
    prevId = topicId;
  });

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
      { label: "Mock Practice Questions", url: "#" }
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
  
  const data: SubjectData = rawData || generateSubjectData(subject, grade);

  const enrichedChapters = data.chapters.map(enrichChapter);
  return {
    ...data,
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
