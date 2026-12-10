import { Link } from "react-router-dom";
import { ClipboardList } from "lucide-react";
import { PARAMETERS } from "../data/parameters";

export default function InputInfo() {
  return (
    <section id="parameter" aria-labelledby="judul-parameter" className="bg-light py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="judul-parameter" className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          Lima hal yang akan kamu isi
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          Setiap parameter punya tiga pilihan. Pilih yang paling menggambarkan kondisimu belakangan
          ini.
        </p>

        <div className="mt-10 divide-y divide-soft overflow-hidden rounded-3xl border border-soft bg-white">
          {PARAMETERS.map(({ key, title, icon: Icon, summary, options }) => (
            <div key={key} className="grid gap-5 p-6 md:grid-cols-[1fr_1.4fr] md:items-center md:p-8">
              <div className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-soft text-deep">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{summary}</p>
                </div>
              </div>

              <ul className="grid grid-cols-3 gap-2">
                {options.map((o) => (
                  <li key={o.value} className="rounded-xl bg-light px-3 py-3 text-center">
                    <p className="font-semibold text-deep">{o.value}</p>
                    {o.hint && <p className="mt-0.5 text-xs text-slate-600">({o.hint})</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
