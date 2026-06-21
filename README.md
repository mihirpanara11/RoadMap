# StudyPath 📚

**Interactive subject-wise study roadmaps for school students (Grades 6–12).**

Plan your study path, one topic at a time. Inspired by roadmap.sh, but for school subjects instead of developer careers.

## Features

- **Interactive Roadmap Diagrams** — ReactFlow-powered node trees for every chapter, with subtopics shown as connected nodes (yellow = topics, dark = checkpoints, dashed = reference info).
- **Chapter-Wise Sidebar** — Each subject/grade shows a sidebar with all chapters, difficulty badges, exam weightage, and prerequisite warnings.
- **Left Slider Drawer** — Click any node to open a drawer with detailed theory notes, study checklists, and curated web resource links (NCERT, GeeksforGeeks, Khan Academy, etc.).
- **Progress Tracking** — Mark subtopics as Not Started / Learning / Done. Progress is saved locally in `localStorage` per chapter. Chapter status auto-updates when all subtopics are completed.
- **Pre-Built Seed Data** — Grade 10 Mathematics and Science have hand-crafted, curriculum-aligned subtopic details. All other grades/subjects get dynamically generated realistic NCERT-style chapters.
- **Practice Questions & Resources** — Dedicated pages for practice questions (expandable answers) and notes/resources per chapter.
- **Responsive Design** — Bright, student-friendly palette with soft blues/greens, rounded cards, and full mobile support.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| ReactFlow | Interactive node diagrams |
| lucide-react | Icons |
| Local JSON files | Data source (v1) |

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit **http://localhost:3000** (or the port shown in terminal).

## Project Structure

```
study-path/
├── data/                          # JSON data files
│   ├── subjects.json              # 5 subjects with grade ranges
│   ├── mathematics-grade-10.json  # 14 chapters (NCERT-aligned)
│   └── science-grade-10.json      # 13 chapters (NCERT-aligned)
├── src/
│   ├── lib/
│   │   ├── types.ts               # TypeScript interfaces
│   │   └── data.ts                # Data loading + chapter enrichment
│   ├── components/
│   │   ├── RoadmapDiagram.tsx      # ReactFlow subtopic graph
│   │   ├── NodeSidePanel.tsx       # Left drawer with notes/links
│   │   ├── ProgressBar.tsx         # Animated progress bar
│   │   └── ...                     # Navbar, Footer, Hero, etc.
│   └── app/
│       ├── page.tsx                # Homepage
│       ├── subject/[subject]/      # Subject overview
│       └── roadmap/[subject]/[grade]/
│           ├── page.tsx            # Roadmap detail page
│           ├── RoadmapClient.tsx    # Chapter list + main panel
│           ├── practice/           # Practice questions
│           └── notes/              # Notes & resources
```

## Curriculum Coverage

| Subject | Grades |
|---------|--------|
| Mathematics | 6–12 |
| Science | 6–12 |
| Social Studies | 6–10 |
| English | 6–10 |
| Computer Science | 6–10 |

## License

Built for students, by learners.
