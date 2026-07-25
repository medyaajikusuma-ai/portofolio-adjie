import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-hairline px-6 py-8">
      <p className="mx-auto max-w-5xl font-mono text-[11px] text-steel/60">
        © {new Date().getFullYear()} {profile.name}. Dibangun dengan React &amp; Tailwind.
      </p>
    </footer>
  )
}
