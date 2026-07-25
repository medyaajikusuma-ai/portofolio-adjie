import { skills } from '../data/content'
import SectionLabel from './SectionLabel'

export default function Skills() {
  return (
    <section id="skill" className="mx-auto max-w-5xl px-6 py-16">
      <SectionLabel number="03" title="Skill Teknis" />
      <ul className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <li key={skill} className="border border-hairline px-3.5 py-2 font-mono text-xs text-steel">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}
