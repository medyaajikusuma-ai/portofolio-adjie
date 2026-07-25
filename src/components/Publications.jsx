import { education } from '../data/content'
import SectionLabel from './SectionLabel'

export default function Publications() {
  return (
    <section id="pendidikan" className="bg-mist">
      <div className="mx-auto max-w-6xl px-6 pt-10 pb-16">
        <SectionLabel number="04" title="Pendidikan" />
        <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
          Riwayat <span className="text-gradient">Pendidikan</span>
        </h2>
        <ul className="mt-8 space-y-4">
          {education.map((edu) => (
            <li
              key={edu.school}
              className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-card sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4">
                <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brandSoft text-lg">
                  🎓
                </span>
                <div>
                  <p className="font-semibold leading-snug text-ink">{edu.degree}</p>
                  <p className="mt-1 text-sm text-slate2">{edu.school}</p>
                  {edu.note && <p className="mt-1 text-sm leading-relaxed text-slate2">{edu.note}</p>}
                </div>
              </div>
              <span className="w-fit shrink-0 rounded-full bg-brandSoft px-3.5 py-1.5 text-xs font-semibold text-brand">
                {edu.period}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}