import { profile } from '../data/content'
import SectionLabel from './SectionLabel'
import { IconArrow, IconLinkedin, IconGithub, IconMail } from './Icons'

export default function Contact() {
  return (
    <section id="kontak" className="mx-auto max-w-6xl px-6 pt-10 pb-16">
      <div className="relative overflow-hidden rounded-xl2 bg-gradient-to-br from-brand to-[#6E8BFF] px-8 py-14 text-center shadow-soft sm:px-12">
        <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/10" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-12 -right-8 h-56 w-56 rounded-full bg-white/10" aria-hidden="true" />
        <div className="relative">
          <SectionLabel number="05" title="Kontak" align="center" />
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">Mari berkolaborasi</h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/85">
            Terbuka untuk diskusi kolaborasi, riset, atau peluang kerja di bidang teknologi
            pendidikan dan AI.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand transition-transform hover:-translate-y-0.5"
            >
              <IconMail /> Kirim Email <IconArrow />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-12 w-12 place-items-center rounded-full border border-white/40 text-white transition-colors hover:bg-white/15"
            >
              <IconLinkedin />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid h-12 w-12 place-items-center rounded-full border border-white/40 text-white transition-colors hover:bg-white/15"
            >
              <IconGithub />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}