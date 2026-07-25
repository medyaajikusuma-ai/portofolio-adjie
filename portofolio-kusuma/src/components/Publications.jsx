import { publications } from '../data/content'
import SectionLabel from './SectionLabel'

export default function Publications() {
  return (
    <section id="publikasi" className="mx-auto max-w-5xl px-6 py-16">
      <SectionLabel number="04" title="Publikasi" />
      <ul className="space-y-3">
        {publications.map((pub) => (
          <li
            key={pub.title}
            className="flex flex-col gap-1 border border-hairline p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-sm font-medium text-ink">{pub.title}</p>
              <p className="mt-1 font-mono text-xs text-steel/70">
                {pub.venue} · {pub.year}
              </p>
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-arc">{pub.status}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
