import { profile } from '../data/content'
import SectionLabel from './SectionLabel'

export default function About() {
  return (
    <section id="tentang" className="mx-auto max-w-5xl px-6 py-16">
      <SectionLabel number="01" title="Tentang" />
      <p className="max-w-2xl text-base leading-relaxed text-steel">{profile.about}</p>
    </section>
  )
}
