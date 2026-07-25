import { profile } from '../data/content'
import SectionLabel from './SectionLabel'

const cards = [
  {
    icon: '🤖',
    title: 'AI & App Development',
    subtitle: 'Computer Vision & Python',
    description:
      'Mengembangkan perangkat lunak dan aplikasi berbasis computer vision (seperti arsitektur YOLO). Berfokus pada pemanfaatan Python untuk menciptakan solusi inspeksi visual dan teknologi cerdas yang dapat diterapkan langsung di lapangan.',
  },
  {
    icon: '🛠️',
    title: 'Mechanical & CAD',
    subtitle: 'Bersertifikat BNSP & NDT',
    description:
      'Memadukan keahlian desain struktural dengan standar industri. Tersertifikasi BNSP untuk perancangan CAD, serta memiliki pemahaman mendalam tentang proses pemesinan, teknologi pengelasan, dan standar inspeksi kualitas (NDT, ASME, AWS).',
  },
  {
    icon: '🎓',
    title: 'Vocational Ed-Tech',
    subtitle: 'Inovasi Media Pembelajaran',
    description:
      'Berpengalaman langsung mengajar dan mendampingi siswa di lingkungan SMK. Berdedikasi untuk menjembatani kesenjangan fasilitas pendidikan vokasi dengan merancang media pembelajaran interaktif yang relevan dengan kebutuhan industri masa depan.',
  },
]

export default function About() {
  return (
    <section id="tentang" className="mx-auto max-w-6xl px-6 pt-10 pb-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
        <div>
          <SectionLabel number="01" title="Tentang" />
          <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            Menghubungkan <span className="text-gradient">pendidikan vokasi</span> dengan AI terapan.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate2">{profile.about}</p>
        </div>

        <div className="grid gap-3">
          {cards.map((c) => (
            <div
              key={c.title}
              className="flex gap-3 rounded-2xl border border-line bg-white p-4 shadow-card transition-transform hover:-translate-y-1"
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brandSoft text-xl">
                {c.icon}
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-ink">{c.title}</h3>
                <p className="mt-0.5 text-xs font-semibold text-brand">{c.subtitle}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate2">{c.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}