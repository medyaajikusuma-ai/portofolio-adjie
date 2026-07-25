import { experience } from '../data/content'
import SectionLabel from './SectionLabel'

export default function Skills() {
  return (
    <section id="pengalaman" className="mx-auto max-w-6xl px-6 pt-10 pb-12">
      <SectionLabel number="03" title="Pengalaman" align="center" />
      <h2 className="text-center font-display text-2xl font-bold text-ink sm:text-3xl">
        Pengalaman <span className="text-gradient">Kerja</span>
      </h2>
      <p className="mx-auto mt-2 max-w-lg text-center text-sm text-slate2">
        Beragam pengalaman di bidang industri, ritel, dan wirausaha.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {experience.map((exp) => (
          <div
            key={exp.role + exp.place}
            className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4 shadow-card transition-transform hover:-translate-y-1"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brandSoft text-lg">
              💼
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-snug text-ink">{exp.role}</p>
              <p className="mt-0.5 text-xs text-slate2">{exp.place}</p>
              {exp.period && (
                <span className="mt-1.5 inline-block rounded-full bg-brandSoft px-2.5 py-1 text-xs font-semibold text-brand">
                  {exp.period}
                </span>
              )}
              {exp.note && <p className="mt-1.5 text-xs leading-relaxed text-slate2">{exp.note}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}