import { profile } from '../data/content'

export default function Hero() {
  return (
    <section className="relative mx-auto max-w-5xl px-6 pt-20 pb-24 sm:pt-28">
      <div className="relative inline-block">
        <p className="font-mono text-xs uppercase tracking-widest text-arc">Portofolio — Rev. 2026</p>
        <h1 className="mt-3 font-display text-5xl font-semibold leading-[1.05] text-ink sm:text-6xl">
          Halo, saya
          <br />
          {profile.name}
        </h1>
        <div className="absolute -right-4 -top-4 hidden rotate-6 border-2 border-spark px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-spark sm:block">
          QC Passed
        </div>
      </div>
      <p className="mt-6 max-w-xl text-base text-steel">{profile.role}</p>
      <p className="mt-2 max-w-xl text-sm text-steel/80">{profile.tagline}</p>
      <div className="mt-8 flex gap-3">
        <a
          href="#proyek"
          className="border-2 border-ink bg-ink px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:border-spark hover:bg-spark"
        >
          Lihat Proyek
        </a>
        <a
          href="#kontak"
          className="border-2 border-ink px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:border-spark hover:text-spark"
        >
          Kontak Saya
        </a>
      </div>
    </section>
  )
}
