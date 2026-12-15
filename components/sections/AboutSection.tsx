import { Sprout, Sun, Wheat } from "lucide-react";
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { CharacterPortrait } from "@/components/ui/CharacterPortrait";
import { AboutIllustration } from "./AboutIllustration";
import styles from "./AboutSection.module.css";

const values = [
  {
    title: "Belajar dengan Santai",
    description:
      "Informasi pertanian dikemas dengan bahasa sederhana dan visual yang menyenangkan.",
    icon: Sprout,
    color: "bg-fresh-lime",
  },
  {
    title: "Cerita Dekat dengan Petani",
    description:
      "Mengangkat aktivitas, tantangan, dan hal menarik dari kehidupan pertanian.",
    icon: Wheat,
    color: "bg-harvest-orange",
  },
  {
    title: "Kreatif dan Menghibur",
    description:
      "Edukasi dipadukan dengan cerita pendek yang memancing rasa ingin tahu.",
    icon: Sun,
    color: "bg-forest-green text-warm-cream",
  },
];

export function AboutSection() {
  return (
    <ScrollReveal>
      <section
        id="tentang"
        aria-labelledby="about-title"
        tabIndex={-1}
        className={styles.about}
      >
        <div className={styles.intro}>
          <h2 id="about-title" className={styles.title} data-reveal="heading">
            Pertanian Punya <span>Banyak Cerita.</span>
          </h2>
          <p className={styles.description} data-reveal="copy">
            Dunia Kretif mengajak siapa saja melihat dunia pertanian dari sisi
            yang lebih dekat, seru, dan mudah dipahami. Dari proses menanam sampai
            kejutan saat panen, selalu ada hal menarik untuk dipelajari.
          </p>
        </div>
        <div className={styles.art}>
          <AboutIllustration />
          <div className={styles.mascot} aria-hidden="true" data-reveal="image">
            <CharacterPortrait
              outlineId="about-character-outline"
              alt=""
              sizes="(min-width: 48rem) 130px, 25vw"
            />
          </div>
        </div>
        <ul className={styles.values} aria-label="Nilai Dunia Kretif" role="list">
          {values.map(({ title, description, icon: Icon, color }) => (
            <li key={title} className={styles.value} data-reveal="card">
              <span aria-hidden="true" className={`${styles.icon} ${color}`}>
                <Icon size={21} strokeWidth={1.8} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </ScrollReveal>
  );
}
