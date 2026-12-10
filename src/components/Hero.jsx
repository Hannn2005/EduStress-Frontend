import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ClipboardList, Clock, ShieldCheck } from "lucide-react";
import StressGauge from "./StressGauge";
import { PARAMETERS } from "../data/parameters";

// Contoh ilustrasi saja, bukan hasil prediksi model.
const SCENARIOS = [
  { name: "Pola sehat", level: "Rendah", values: ["Optimal", "Ringan", "Sebentar", "Rendah", "Kuat"] },
  { name: "Mulai menumpuk", level: "Sedang", values: ["Cukup", "Sedang", "Sedang", "Sedang", "Cukup"] },
  { name: "Sangat padat", level: "Tinggi", values: ["Kurang", "Berat", "Lama", "Tinggi", "Kurang"] },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Hero() {
  const [index, setIndex] = useState(1);
  const scenario = SCENARIOS[index];

  return (
    <section className="bg-light">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-24">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.h1
            variants={item}
            className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl"
          >
            Kenali Tingkat Stres Akademikmu
          </motion.h1>
          <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed">
            Jawab lima pertanyaan singkat tentang tidur, tugas, gawai, kecemasan, dan dukungan
            sosial. Model machine learning akan memperkirakan tingkat stresmu: rendah, sedang,
            atau tinggi.
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              to="/assessment"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-lg font-semibold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-deep"
            >
              <ClipboardList className="size-5" aria-hidden="true" />
              Mulai Tes
            </Link>
            <ul className="flex flex-col gap-1.5 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <Clock className="size-4 text-primary" aria-hidden="true" />
                Sekitar 1 menit
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
                Tanpa akun dan tanpa identitas pribadi
              </li>
            </ul>
          </motion.div>
        </motion.div>

        <div className="rounded-3xl border border-soft bg-white p-6 shadow-xl shadow-primary/10 sm:p-8">
          <p className="text-sm text-slate-500">
            Ilustrasi contoh, bukan hasil prediksi. Pilih pola untuk melihat bedanya.
          </p>

          <div className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-light p-1">
            {SCENARIOS.map((s, i) => (
              <button
                key={s.name}
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={`rounded-lg px-2 py-2 text-sm font-medium transition-colors ${
                  i === index ? "bg-primary text-white" : "text-deep hover:bg-soft"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>

          <StressGauge level={scenario.level} className="mx-auto mt-6 w-full max-w-xs" />
          <p aria-live="polite" className="text-center font-display text-2xl font-bold text-deep">
            Stres {scenario.level}
          </p>

          <dl className="mt-6 divide-y divide-soft text-sm">
            {PARAMETERS.map((p, i) => (
              <div key={p.key} className="flex items-center justify-between py-2">
                <dt className="text-slate-600">{p.title}</dt>
                <dd className="font-semibold text-deep">{scenario.values[i]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
