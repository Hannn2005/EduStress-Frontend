import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { AlertCircle, Loader2, Send } from "lucide-react";
import { PARAMETERS } from "../data/parameters";

const API_URL = import.meta.env.VITE_API_URL

export default function Assessment() {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const total = PARAMETERS.length;
  const answered = PARAMETERS.filter((p) => answers[p.key]).length;
  const complete = answered === total;

  const choose = (key, value) => setAnswers((prev) => ({ ...prev, [key]: value }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (!complete || loading) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      if (!res.ok) throw new Error(`status-${res.status}`);
      const result = await res.json();
      navigate("/result", { state: { result, answers } });
    } catch (err) {
      setError(
        String(err.message).startsWith("status-")
          ? `Server menolak permintaan (kode ${err.message.replace("status-", "")}). Periksa kembali jawabanmu, lalu coba lagi.`
          : `Server prediksi tidak dapat dihubungi di ${API_URL}. Pastikan backend sudah berjalan, lalu coba lagi.`,
      );
      setLoading(false);
    }
  }

  return (
    <section className="bg-light py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-5">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Tes Stres Akademik</h1>
        <p className="mt-3 text-lg">Pilih satu jawaban untuk setiap pertanyaan.</p>

        <div className="sticky top-16 z-10 -mx-5 mt-6 bg-light/95 px-5 py-3 backdrop-blur">
          <div className="flex items-center justify-between text-sm font-medium text-deep">
            <span>
              {answered} dari {total} terjawab
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-soft">
            <motion.div
              className="h-full rounded-full bg-primary"
              animate={{ width: `${(answered / total) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-5">
          {PARAMETERS.map(({ key, title, icon: Icon, question, options }) => (
            <fieldset key={key} className="rounded-3xl border border-soft bg-white p-6">
              <legend className="sr-only">{title}</legend>
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-soft text-deep">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-primary">{title}</p>
                  <p className="text-lg font-semibold text-deep">{question}</p>
                </div>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {options.map((o) => (
                  <label key={o.value} className="cursor-pointer">
                    <input
                      type="radio"
                      name={key}
                      value={o.value}
                      checked={answers[key] === o.value}
                      onChange={() => choose(key, o.value)}
                      className="peer sr-only"
                    />
                    <motion.span
                      whileTap={{ scale: 0.97 }}
                      className="block rounded-xl border-2 border-soft bg-light px-4 py-3 text-center transition-colors hover:border-primary peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-deep"
                    >
                      <span className="block font-semibold">{o.value}</span>
                      {o.hint && <span className="block text-xs opacity-80">{o.hint}</span>}
                    </motion.span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}

          {error && (
            <div
              role="alert"
              className="flex gap-3 rounded-2xl border border-deep/30 bg-white p-4 text-deep"
            >
              <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <p>{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={!complete || loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-lg font-semibold text-white transition-colors hover:bg-deep disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
          >
            {loading ? (
              <>
                <Loader2 className="size-5 animate-spin" aria-hidden="true" />
                Menghitung hasil
              </>
            ) : (
              <>
                <Send className="size-5" aria-hidden="true" />
                Lihat Hasil
              </>
            )}
          </button>
          {!complete && (
            <p className="text-center text-sm text-slate-600">
              Jawab semua pertanyaan untuk melihat hasil.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
