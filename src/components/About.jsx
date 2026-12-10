import { Cpu, Lightbulb, Target } from "lucide-react";

const POINTS = [
  {
    icon: Target,
    title: "Tujuan aplikasi",
    text: "Membantu mahasiswa mengenali sejak dini seberapa besar risiko stres akademik yang sedang dihadapi, berdasarkan kebiasaan sehari-hari.",
  },
  {
    icon: Lightbulb,
    title: "Manfaat prediksi",
    text: "Kamu mendapat gambaran tingkat stres (rendah, sedang, atau tinggi) beserta peluang tiap tingkat. Dari situ kamu bisa melihat faktor mana yang perlu dibenahi dan kapan sebaiknya bercerita ke orang lain.",
  },
  {
    icon: Cpu,
    title: "Machine learning di balik hasilnya",
    text: "Aplikasi memakai model Random Forest yang mempelajari pola dari kombinasi lima faktor. Model membandingkan jawabanmu dengan pola tersebut, lalu memberi perkiraan.",
  },
];

export default function About() {
  return (
    <section id="tentang" aria-labelledby="judul-tentang" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 ">
        <div className="lg:top-28 lg:self-start h-full flex justify-center items-center">

          <div>
            <h2 id="judul-tentang" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Stres kuliah sering baru terasa saat sudah menumpuk
            </h2>
            <p className="mt-5 text-lg leading-relaxed">
              EduStress membantumu melihat risikonya lebih awal, lewat lima kebiasaan yang mudah
              dijawab.
            </p>
            <p className="mt-6 rounded-2xl bg-soft p-4 text-sm leading-relaxed text-deep">
              Hasilnya perkiraan awal, bukan diagnosis medis atau psikologis.
            </p>
          </div>

        </div>

        <ul className="divide-y divide-soft border-y border-soft">
          {POINTS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-5 py-7">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-light text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
