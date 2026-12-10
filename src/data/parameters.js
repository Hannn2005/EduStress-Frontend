import { Moon, BookOpenCheck, Smartphone, Brain, Users } from "lucide-react";

// Urutan tingkat hasil prediksi.
export const LEVELS = ["Rendah", "Sedang", "Tinggi"];

// Nilai "value" harus sama persis dengan Literal di main.py (backend).
export const PARAMETERS = [
  {
    key: "durasi_tidur",
    title: "Durasi Tidur",
    icon: Moon,
    summary: "Rata-rata lama tidurmu setiap malam.",
    question: "Berapa lama kamu biasanya tidur setiap malam?",
    options: [
      { value: "Kurang", hint: "< 6 jam" },
      { value: "Cukup", hint: "6–7 jam" },
      { value: "Optimal", hint: "> 7 jam" },
    ],
  },
  {
    key: "beban_tugas",
    title: "Beban Tugas",
    icon: BookOpenCheck,
    summary: "Jumlah tugas kuliah yang kamu kerjakan dalam seminggu.",
    question: "Berapa banyak tugas yang kamu kerjakan setiap minggu?",
    options: [
      { value: "Ringan", hint: "1–2 tugas/minggu" },
      { value: "Sedang", hint: "3–5 tugas/minggu" },
      { value: "Berat", hint: "> 5 tugas/minggu" },
    ],
  },
  {
    key: "penggunaan_gawai",
    title: "Penggunaan Gawai",
    icon: Smartphone,
    summary: "Total waktumu memakai ponsel atau gawai lain dalam sehari.",
    question: "Berapa lama kamu memakai gawai setiap hari?",
    options: [
      { value: "Sebentar", hint: "< 4 jam/hari" },
      { value: "Sedang", hint: "4–8 jam/hari" },
      { value: "Lama", hint: "> 8 jam/hari" },
    ],
  },
  {
    key: "kecemasan_akademik",
    title: "Kecemasan Akademik",
    icon: Brain,
    summary: "Seberapa besar rasa cemas kamu terhadap urusan kuliah, seperti nilai dan tenggat.",
    question: "Seberapa besar kecemasanmu terhadap urusan kuliah?",
    options: [{ value: "Rendah" }, { value: "Sedang" }, { value: "Tinggi" }],
  },
  {
    key: "dukungan_sosial",
    title: "Dukungan Sosial",
    icon: Users,
    summary: "Seberapa kuat dukungan dari keluarga, teman, atau lingkungan kampus.",
    question: "Seberapa kuat dukungan sosial yang kamu rasakan?",
    options: [{ value: "Kurang" }, { value: "Cukup" }, { value: "Kuat" }],
  },
];
