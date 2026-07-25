import { Link } from 'react-router-dom'
import { IconArrow } from '../components/Icons'

const sections = [
  {
    title: 'Masalah',
    body: 'Ganti bagian ini dengan uraian masalah yang melatarbelakangi pengembangan aplikasi.',
  },
  {
    title: 'Metode',
    body: 'Ganti bagian ini dengan uraian tahapan ADDIE dan proses pengembangan model AI.',
  },
  {
    title: 'Hasil',
    body: 'Ganti bagian ini dengan hasil validasi ahli media, ahli materi, dan uji coba pengguna.',
  },
]

export default function ProjectDetail() {
  return (
    <div className="min-h-screen bg-paper font-body text-slate2">
      <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur">
        <div className="mx-auto max-w-3xl px-6 py-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brandDark"
          >
            <span aria-hidden="true">←</span> Kembali ke beranda
          </Link>
        </div>
      </header>

      <section className="hero-gradient">
        <div className="mx-auto max-w-3xl px-6 pt-14 pb-12">
          <span className="inline-block rounded-full bg-brandSoft px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand">
            Studi Kasus · Proyek 02
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
            Welding Defect Detection (WDD)
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate2">
            WDD adalah aplikasi Android yang menggunakan model YOLOv8s-Segmentation untuk mendeteksi
            empat jenis cacat las: retak, porositas, spatter, dan welding line. Dikembangkan sebagai
            media pembelajaran interaktif untuk siswa SMK Negeri 2 Wonosari jurusan Teknik
            Pengelasan dan Fabrikasi Logam, mengikuti model pengembangan ADDIE.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-3xl px-6 py-14">
        <div className="space-y-5">
          {sections.map((s) => (
            <div key={s.title} className="rounded-2xl border border-line bg-white p-7 shadow-card">
              <h2 className="flex items-center gap-3 font-display text-xl font-bold text-ink">
                <span className="h-6 w-1.5 rounded-full bg-brand" />
                {s.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate2">{s.body}</p>
            </div>
          ))}
        </div>

        <Link
          to="/#kontak"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-brandDark"
        >
          Diskusikan proyek ini <IconArrow />
        </Link>
      </main>
    </div>
  )
}
