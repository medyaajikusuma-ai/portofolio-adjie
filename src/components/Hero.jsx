import { profile } from '../data/content'
import { IconArrow, IconLinkedin, IconGithub, IconMail } from './Icons'

export default function Hero() {
  return (
    <section id="beranda" className="hero-gradient">
      {/* Lapisan video background + overlay */}
      <video
        className="hero-video"
        src="/background.mp4"
        poster="/background-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="hero-overlay" aria-hidden="true" />

      {/* Konten Hero (di atas video & overlay) */}
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-6 pt-16 pb-20 sm:pt-20 lg:grid-cols-[1.25fr_.75fr] lg:gap-8">
        {/* Left: intro */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-xs font-semibold text-brand shadow-sm">
            <span className="h-2 w-2 rounded-full bg-brand" /> Portofolio — Rev. 2026
          </span>
          <p className="mt-6 text-lg font-semibold text-ink [text-shadow:0_0_10px_rgba(255,255,255,0.95),0_0_20px_rgba(255,255,255,0.8)]">
            Halo <span className="align-middle">👋</span>, saya
          </p>
          <h1 className="mt-2 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-ink [text-shadow:0_0_12px_rgba(255,255,255,0.95),0_0_24px_rgba(255,255,255,0.8)] sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-lg font-bold text-brand [text-shadow:0_0_10px_rgba(255,255,255,0.95),0_0_20px_rgba(255,255,255,0.85)]">
            {profile.role}
          </p>
          <p className="mt-4 text-[15px] font-semibold leading-relaxed text-ink [text-shadow:0_0_10px_rgba(255,255,255,0.95),0_0_20px_rgba(255,255,255,0.8)] lg:whitespace-nowrap">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#proyek"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-brandDark"
            >
              Lihat Proyek <IconArrow />
            </a>
            <a
              href="#kontak"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              Kontak Saya
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-slate2 transition-colors hover:border-brand hover:text-brand"
            >
              <IconLinkedin />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-slate2 transition-colors hover:border-brand hover:text-brand"
            >
              <IconGithub />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-slate2 transition-colors hover:border-brand hover:text-brand"
            >
              <IconMail />
            </a>
          </div>
        </div>

        {/* Right: portrait panel */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -right-3 -top-3 h-full w-full rounded-xl2 bg-brandSoft" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-xl2 bg-gradient-to-br from-brand to-[#6E8BFF] shadow-soft">
            {/* decorative blobs */}
            <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-md" aria-hidden="true" />
            <div className="pointer-events-none absolute bottom-6 right-6 h-24 w-24 rounded-full bg-white/10" aria-hidden="true" />
            {/* Foto profil */}
            <img
              src="/foto-medya.jpg"
              alt="Medya Aji Kusuma"
              className="relative h-[26rem] w-full object-cover object-top"
            />
          </div>

          <div className="absolute -bottom-5 left-6 flex animate-float items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-card">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brandSoft font-display text-sm font-bold text-brand">S1</span>
            <div className="text-left">
              <p className="text-sm font-semibold text-ink">Pendidikan</p>
              <p className="text-xs text-slate2">Teknik Mesin</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}