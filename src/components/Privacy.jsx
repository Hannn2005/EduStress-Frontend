import { Cpu, ShieldCheck, UserX, Database } from "lucide-react";

const ITEMS = [
  {
    icon: UserX,
    title: "Tidak meminta identitas",
    text: "Kamu tidak perlu membuat akun atau mengisi nama, email, NIM, maupun data pribadi lain. Yang diisi hanya lima pilihan.",
  },
  {
    icon: Cpu,
    title: "Dipakai hanya untuk prediksi",
    text: "Jawabanmu dikirim ke server prediksi, diproses oleh model, lalu hasilnya dikembalikan ke layar ini.",
  },
  {
    icon: Database,
    title: "Tidak disimpan ke basis data",
    text: "API prediksi tidak menyimpan jawabanmu ke basis data. Hasil hanya ditampilkan di browsermu dan tidak dikaitkan dengan akun apa pun.",
  },
];

export default function Privacy() {
  return (
    <section id="privasi" aria-labelledby="judul-privasi" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="flex items-center">
          <div>
            <h2 id="judul-privasi" className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
              Privasi dan keamanan datamu
            </h2>
            <p className="mt-5 text-lg leading-relaxed">
              Tes ini dirancang agar kamu bisa menjawab dengan jujur tanpa khawatir siapa yang
              melihat.
            </p>
          </div>
        </div>


        <ul className="divide-y divide-white rounded-3xl bg-soft px-6 md:px-8">
          {ITEMS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4 py-6">
              <Icon className="mt-1 size-6 shrink-0 text-deep" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-1.5 leading-relaxed">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
