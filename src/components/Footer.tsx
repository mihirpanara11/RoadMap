import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-lg mb-4">
              <BookOpen className="w-5 h-5 text-accent-400" />
              StudyPath
            </div>
            <p className="text-sm text-slate-400">Plan your study path, one topic at a time.</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Subjects</h3>
            <div className="space-y-2 text-sm">
              <Link href="/subject/mathematics" className="block hover:text-white transition">Mathematics</Link>
              <Link href="/subject/science" className="block hover:text-white transition">Science</Link>
              <Link href="/subject/social-studies" className="block hover:text-white transition">Social Studies</Link>
              <Link href="/subject/english" className="block hover:text-white transition">English</Link>
              <Link href="/subject/computer-science" className="block hover:text-white transition">Computer Science</Link>
            </div>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Grades</h3>
            <div className="space-y-2 text-sm">
              {[6, 7, 8, 9, 10, 11, 12].map((g) => (
                <Link key={g} href={`/subject/mathematics`} className="block hover:text-white transition">Grade {g}</Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">About</h3>
            <div className="space-y-2 text-sm">
              <Link href="#" className="block hover:text-white transition">About Us</Link>
              <Link href="#" className="block hover:text-white transition">Contact</Link>
              <Link href="#" className="block hover:text-white transition">Privacy Policy</Link>
              <Link href="#" className="block hover:text-white transition">Terms of Service</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} StudyPath. Built for students, by learners.
        </div>
      </div>
    </footer>
  );
}
