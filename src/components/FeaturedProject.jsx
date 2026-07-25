import { Link } from 'react-router-dom'
import { featuredProject } from '../data/content'
import SectionLabel from './SectionLabel'
import { IconArrow } from './Icons'

export default function FeaturedProject() {
  return (
    <section id="proyek" className="bg-mist">
      <div className="mx-auto max-w-6xl px-6 pt-10 pb-16">
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
          {/* Left heading column */}
          <div className="lg:sticky lg:top-24">
            <SectionLabel number="02" title="Proyek" />
            <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Proyek
              <br />
              <span className="text-gradient">Unggulan</span>
            </h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-slate2">
              Studi kasus penerapan computer vision sebagai media pembelajaran interaktif untuk
              pendidikan vokasi.
            </p>
            <Link
              to={featuredProject.detailPath}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-brandDark"
            >
              Selengkapnya <IconArrow />
            </Link>
          </div>

          {/* Right project card */}
          <div className="group overflow-hidden rounded-xl2 border border-line bg-white shadow-card">
            <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-brand to-[#6E8BFF]">
              <span className="font-display text-sm font-semibold uppercase tracking-wider text-white/80">
                Tangkapan layar aplikasi
              </span>
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/15" aria-hidden="true" />
            </div>
            <div className="p-7">
              <span className="inline-block rounded-full bg-brandSoft px-3 py-1 text-xs font-semibold text-brand">
                2026 · Skripsi
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-ink">{featuredProject.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate2">{featuredProject.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {featuredProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line bg-mist px-3 py-1 text-xs font-medium text-slate2"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                to={featuredProject.detailPath}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brandDark"
              >
                Lihat studi kasus <IconArrow />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}