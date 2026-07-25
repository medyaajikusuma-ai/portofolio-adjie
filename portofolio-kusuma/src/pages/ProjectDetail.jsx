import { Link } from 'react-router-dom'

export default function ProjectDetail() {
  return (
    <div className="min-h-screen bg-paper font-body text-steel">
      <header className="border-b border-hairline px-6 py-4">
        <Link to="/" className="font-mono text-xs uppercase tracking-widest text-ink hover:text-spark">
          ← Kembali ke beranda
        </Link>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-16">
        <p className="font-mono text-xs uppercase tracking-widest text-arc">Studi Kasus — FIG. 02</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
          Welding Defect Detection (WDD)
        </h1>
        <p className="mt-6 text-base leading-relaxed text-steel">
          WDD adalah aplikasi Android yang menggunakan model YOLOv8s-Segmentation untuk mendeteksi
          empat jenis cacat las: retak, porositas, spatter, dan welding line. Dikembangkan sebagai
          media pembelajaran interaktif untuk siswa SMK Negeri 2 Wonosari jurusan Teknik
          Pengelasan dan Fabrikasi Logam, mengikuti model pengembangan ADDIE.
        </p>
        <div className="mt-10 space-y-6">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">Masalah</h2>
            <p className="mt-2 text-sm leading-relaxed text-steel">
              Ganti bagian ini dengan uraian masalah yang melatarbelakangi pengembangan aplikasi.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">Metode</h2>
            <p className="mt-2 text-sm leading-relaxed text-steel">
              Ganti bagian ini dengan uraian tahapan ADDIE dan proses pengembangan model AI.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">Hasil</h2>
            <p className="mt-2 text-sm leading-relaxed text-steel">
              Ganti bagian ini dengan hasil validasi ahli media, ahli materi, dan uji coba pengguna.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
