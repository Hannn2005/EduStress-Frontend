import { Link } from "react-router-dom";
import { Activity } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-deep text-soft">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md">
          <Link
            to="/"
            className="flex items-center gap-2 font-display text-xl font-bold text-white focus-visible:outline-white"
          >
            EduStress
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            EduStress memberi perkiraan awal, bukan diagnosis. Jika kamu merasa kewalahan, bicaralah
            dengan konselor kampus atau tenaga profesional.
          </p>
        </div>

        <nav aria-label="Tautan footer" className="flex flex-col gap-2 text-sm">
          <Link to={{ pathname: "/", hash: "#tentang" }} className="hover:text-white focus-visible:outline-white">
            Tentang aplikasi
          </Link>
          <Link to={{ pathname: "/", hash: "#parameter" }} className="hover:text-white focus-visible:outline-white">
            Parameter penilaian
          </Link>
          <Link to={{ pathname: "/", hash: "#privasi" }} className="hover:text-white focus-visible:outline-white">
            Privasi dan keamanan data
          </Link>
          <Link to="/assessment" className="font-semibold text-white focus-visible:outline-white">
            Mulai Tes
          </Link>
        </nav>
      </div>
      <p className="border-t border-white/15 py-5 text-center text-xs">
        &copy; {new Date().getFullYear()} EduStress
      </p>
    </footer>
  );
}
