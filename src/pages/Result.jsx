import { Link, Navigate, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { Home as HomeIcon, RotateCcw } from "lucide-react";
import StressGauge from "../components/StressGauge";
import { LEVELS, PARAMETERS } from "../data/parameters";

const CONTENT = {
  Rendah: {
    message: "Kondisimu tergolong baik saat ini. Kebiasaanmu belum menunjukkan tekanan akademik yang besar.",
    tips: [
      "Pertahankan pola tidur dan jadwal belajarmu.",
      "Tetap sisakan waktu untuk istirahat dan bertemu teman.",
      "Ulangi tes saat minggu ujian atau saat tugas mulai menumpuk.",
    ],
  },
  Sedang: {
    message: "Ada tanda tekanan akademik yang mulai terasa. Ini saat yang baik untuk membenahi kebiasaan sebelum menumpuk.",
    tips: [
      "Lihat jawabanmu, pilih satu faktor yang paling berat, dan perbaiki itu dulu, misalnya jam tidur.",
      "Pecah tugas besar menjadi bagian kecil dengan tenggatmu sendiri.",
      "Ceritakan bebanmu ke teman atau dosen pembimbing sebelum terasa menumpuk.",
    ],
  },
  Tinggi: {
    message: "Kebiasaanmu menunjukkan risiko stres akademik yang tinggi. Kamu tidak harus menghadapinya sendirian.",
    tips: [
      "Kurangi satu beban yang bisa ditunda atau dibagi minggu ini.",
      "Utamakan tidur, karena kurang tidur memperberat kecemasan.",
      "Bicaralah dengan konselor kampus atau tenaga profesional, terutama jika perasaan ini sudah mengganggu keseharianmu.",
    ],
  },
};

export default function Result() {
  const { state } = useLocation();
  if (!state?.result) return <Navigate to="/assessment" replace />;

  const { result, answers } = state;
  const level = result.tingkat_stres;
  const content = CONTENT[level] ?? CONTENT.Sedang;

  return (
    <section className="bg-light py-12 lg:py-16">
      <div className="mx-auto max-w-5xl px-5">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Hasil Tesmu</h1>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-soft bg-white p-6 text-center sm:p-8">
            <StressGauge level={level} className="mx-auto w-full max-w-xs" />
            <p className="mt-2 text-sm text-slate-600">Tingkat stres akademik</p>
            <p className="font-display text-4xl font-bold text-deep">{level}</p>
          </div>

          <div className="rounded-3xl border border-soft bg-white p-6 sm:p-8">
            <p className="text-lg leading-relaxed">{content.message}</p>

            <h2 className="mt-6 text-xl font-bold">Peluang tiap tingkat</h2>
            <ul className="mt-3 space-y-3">
              {LEVELS.map((l) => {
                const pct = Math.round((result.probabilitas?.[l] ?? 0) * 100);
                return (
                  <li key={l}>
                    <div className="flex justify-between text-sm font-medium text-deep">
                      <span>{l}</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="mt-1 h-3 overflow-hidden rounded-full bg-soft">
                      <motion.div
                        className="h-full rounded-full bg-primary"
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-soft p-6 sm:p-8">
            <h2 className="text-xl font-bold">Yang bisa kamu lakukan</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
              {content.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-soft bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold">Jawabanmu</h2>
            <dl className="mt-3 divide-y divide-soft text-sm">
              {PARAMETERS.map((p) => (
                <div key={p.key} className="flex justify-between py-2">
                  <dt className="text-slate-600">{p.title}</dt>
                  <dd className="font-semibold text-deep">{answers?.[p.key]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-slate-600">
          Hasil ini perkiraan dari model machine learning dan bukan diagnosis medis atau psikologis.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/assessment"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-deep"
          >
            <RotateCcw className="size-5" aria-hidden="true" />
            Ulangi Tes
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-primary px-6 py-3 font-semibold text-primary transition-colors hover:bg-soft"
          >
            <HomeIcon className="size-5" aria-hidden="true" />
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </section>
  );
}
