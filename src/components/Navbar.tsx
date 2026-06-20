"use client";

import Link from "next/link";
import { BookOpen, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-primary-700 font-bold text-xl">
            <BookOpen className="w-6 h-6 text-accent-500" />
            StudyPath
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link href="/subject/mathematics" className="hover:text-primary-600 transition">Math</Link>
            <Link href="/subject/science" className="hover:text-primary-600 transition">Science</Link>
            <Link href="/subject/social-studies" className="hover:text-primary-600 transition">Social Studies</Link>
            <Link href="/subject/english" className="hover:text-primary-600 transition">English</Link>
            <Link href="/subject/computer-science" className="hover:text-primary-600 transition">CS</Link>
          </div>
          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 text-sm font-medium text-slate-600">
          <Link href="/subject/mathematics" className="block hover:text-primary-600">Mathematics</Link>
          <Link href="/subject/science" className="block hover:text-primary-600">Science</Link>
          <Link href="/subject/social-studies" className="block hover:text-primary-600">Social Studies</Link>
          <Link href="/subject/english" className="block hover:text-primary-600">English</Link>
          <Link href="/subject/computer-science" className="block hover:text-primary-600">Computer Science</Link>
        </div>
      )}
    </nav>
  );
}
