import { Link } from 'react-router-dom'
import { featuredProject } from '../data/content'
import SectionLabel from './SectionLabel'

export default function FeaturedProject() {
  return (
    <section id="proyek" className="mx-auto max-w-5xl px-6 py-16">
      <SectionLabel number="02" title="Proyek Unggulan" />
      <div className="group grid overflow-hidden border border-hairline sm:grid-cols-2">
        <div className="relative flex h-56 items-center justify-center overflow-hidden bg-ink sm:h-auto">
          <span className="font-mono text-xs uppercase tracking-widest text-paper/40">
            Tangkapan layar aplikasi
          </span>
          <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-spark transition-transform duration-700 group-hover:scale-x-100" />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-8">
          <h3 className="font-display text-2xl font-semibold text-ink">{featuredProject.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-steel">{featuredProject.summary}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {featuredProject.tags.map((tag) => (
              <span
                key={tag}
                className="border border-arc/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-arc"
              >
                {tag}
              </span>
            ))}
          </div>
          <Link
            to={featuredProject.detailPath}
            className="mt-6 inline-flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:text-spark"
          >
            Lihat studi kasus <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
