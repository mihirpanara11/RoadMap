"use client";

interface Props {
  selected: number;
  onChange: (grade: number) => void;
}

const grades = [6, 7, 8, 9, 10, 11, 12];

export default function GradeSelector({ selected, onChange }: Props) {
  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
      {grades.map((g) => (
        <button
          key={g}
          onClick={() => onChange(g)}
          className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
            selected === g
              ? "bg-primary-600 text-white shadow-lg shadow-primary-200 scale-105"
              : "bg-white text-slate-600 border border-slate-200 hover:border-primary-300 hover:text-primary-600"
          }`}
        >
          Grade {g}
        </button>
      ))}
    </div>
  );
}
