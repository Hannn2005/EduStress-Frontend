import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Activity, ClipboardList, Menu, X } from "lucide-react";

const NAV = [
  { label: "Tentang", hash: "#tentang" },
  { label: "Parameter", hash: "#parameter" },
  { label: "Privasi", hash: "#privasi" },
];

const linkClass =
  "rounded-lg px-3 py-2 text-sm font-medium text-white/90 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-white";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-primary text-white shadow-sm">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"
      >
        <Link
          to="/"
          onClick={close}
          className="flex items-center gap-2 font-display text-xl font-bold tracking-tight focus-visible:outline-white"
        >
         
          EduStress
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link key={n.hash} to={{ pathname: "/", hash: n.hash }} className={linkClass}>
              {n.label}
            </Link>
          ))}
          <Link
            to="/assessment"
            className="ml-3 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-soft focus-visible:outline-white"
          >
            <ClipboardList className="size-4" aria-hidden="true" />
            Mulai Tes
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          className="grid size-10 place-items-center rounded-lg hover:bg-white/15 md:hidden focus-visible:outline-white"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/20 md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV.map((n) => (
                <Link
                  key={n.hash}
                  to={{ pathname: "/", hash: n.hash }}
                  onClick={close}
                  className={linkClass + " py-3 text-base"}
                >
                  {n.label}
                </Link>
              ))}
              <Link
                to="/assessment"
                onClick={close}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 font-semibold text-primary focus-visible:outline-white"
              >
                <ClipboardList className="size-5" aria-hidden="true" />
                Mulai Tes
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
