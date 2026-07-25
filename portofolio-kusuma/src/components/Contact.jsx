import { profile } from '../data/content'
import SectionLabel from './SectionLabel'

export default function Contact() {
  return (
    <section id="kontak" className="mx-auto max-w-5xl px-6 py-16">
      <SectionLabel number="05" title="Kontak" />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-sm text-steel">
          Terbuka untuk diskusi kolaborasi, riset, atau peluang kerja di bidang teknologi pendidikan
          dan AI.
        </p>
        <div className="flex gap-4 font-mono text-xs uppercase tracking-widest">
          <a href={`mailto:${profile.email}`} className="text-ink hover:text-spark">
            Email
          </a>
          <a href={profile.linkedin} className="text-ink hover:text-spark" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.github} className="text-ink hover:text-spark" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
